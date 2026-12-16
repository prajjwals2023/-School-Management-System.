
import { useEffect, useState } from 'react';

const API_BASE = 'http://localhost:8080/api';

// Helper function to attach JWT token
const authFetch = (url, options = {}) => {
    const token = sessionStorage.getItem('token');

    return fetch(url, {
        ...options,
        headers: {
            ...options.headers,
            Authorization: `Bearer ${token}`
        }
    });
};

function Attendance() {
    const [students, setStudents] = useState([]);
    const [studentId, setStudentId] = useState('');

    const [attendanceDate, setAttendanceDate] = useState(
        new Date().toISOString().split('T')[0]
    );

    const [status, setStatus] = useState('Present');

    // State for attendance records
    const [records, setRecords] = useState([]);

    // State for searching attendance by date
    const [searchDate, setSearchDate] = useState(
        new Date().toISOString().split('T')[0]
    );

    // Fetch attendance records
    const fetchAttendance = async () => {
        try {
            const response = await authFetch(
                `${API_BASE}/attendance?date=${searchDate}`
            );

            if (!response.ok) {
                throw new Error('Failed to fetch attendance');
            }

            const data = await response.json();
            setRecords(data);

        } catch (error) {
            console.error('Attendance fetch error:', error);
        }
    };

    // Fetch students and today's attendance
    useEffect(() => {
        const fetchStudents = async () => {
            try {
                const response = await authFetch(`${API_BASE}/students`);

                if (!response.ok) {
                    throw new Error('Failed to load students');
                }

                const data = await response.json();
                setStudents(data);

            } catch (error) {
                console.error('Error loading students:', error);
            }
        };

        fetchStudents();
        fetchAttendance();
    }, []);

    // Mark attendance
    const markAttendance = async (e) => {
        e.preventDefault();

        if (!studentId) {
            alert('Please select a student');
            return;
        }

        try {
            const response = await authFetch(
                `${API_BASE}/attendance`,
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        studentId: Number(studentId),
                        attendanceDate,
                        status
                    })
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.message || 'Failed to mark attendance'
                );
            }

            alert('Attendance marked successfully!');

            setStudentId('');

            // Update search date and refresh records
            setSearchDate(attendanceDate);

            const refreshResponse = await authFetch(
                `${API_BASE}/attendance?date=${attendanceDate}`
            );

            if (refreshResponse.ok) {
                const updatedRecords = await refreshResponse.json();
                setRecords(updatedRecords);
            }

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div>
            <h2>Attendance Management</h2>

            {/* Attendance Form */}
            <form onSubmit={markAttendance}>
                <label>Select Student</label>

                <select
                    value={studentId}
                    onChange={e => setStudentId(e.target.value)}
                >
                    <option value="">Choose Student</option>

                    {students.map(student => (
                        <option key={student.id} value={student.id}>
                            {student.firstName} {student.lastName}
                        </option>
                    ))}
                </select>

                <label>Attendance Date</label>

                <input
                    type="date"
                    value={attendanceDate}
                    onChange={e => setAttendanceDate(e.target.value)}
                />

                <label>Status</label>

                <select
                    value={status}
                    onChange={e => setStatus(e.target.value)}
                >
                    <option value="Present">Present</option>
                    <option value="Absent">Absent</option>
                </select>

                <button type="submit">
                    Mark Attendance
                </button>
            </form>

            {/* Attendance Records */}
            <div className="attendance-records">
                <h2>Attendance Records</h2>

                <div>
                    <label>Search by Date: </label>

                    <input
                        type="date"
                        value={searchDate}
                        onChange={e => setSearchDate(e.target.value)}
                    />

                    <button
                        type="button"
                        onClick={fetchAttendance}
                    >
                        Search
                    </button>
                </div>

                <table>
                    <thead>
                    <tr>
                        <th>Student ID</th>
                        <th>Student Name</th>
                        <th>Attendance Date</th>
                        <th>Status</th>
                    </tr>
                    </thead>

                    <tbody>
                    {records.length > 0 ? (
                        records.map(record => (
                            <tr key={record.id}>
                                <td>{record.student.id}</td>

                                <td>
                                    {record.student.firstName}{' '}
                                    {record.student.lastName}
                                </td>

                                <td>{record.attendanceDate}</td>
                                <td>{record.status}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td colSpan="4">
                                No attendance records found.
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}

export default Attendance;
