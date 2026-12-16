
import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api/fees';
const STUDENTS_URL = 'http://localhost:8080/api/students';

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

function Fees() {
    const [fees, setFees] = useState([]);
    const [students, setStudents] = useState([]);

    const [studentId, setStudentId] = useState('');
    const [amount, setAmount] = useState('');
    const [dueDate, setDueDate] = useState('');
    const [status, setStatus] = useState('Pending');
    const [editingId, setEditingId] = useState(null);

    useEffect(() => {
        fetchStudents();
        fetchFees();
    }, []);

    const fetchStudents = async () => {
        try {
            const response = await authFetch(STUDENTS_URL);

            if (!response.ok) {
                throw new Error('Could not load students');
            }

            const data = await response.json();
            setStudents(data);

        } catch (error) {
            alert(error.message);
        }
    };

    const fetchFees = async () => {
        try {
            const response = await authFetch(API_URL);

            if (!response.ok) {
                throw new Error('Could not load fees');
            }

            const data = await response.json();
            setFees(data);

        } catch (error) {
            alert(error.message);
        }
    };

    const resetForm = () => {
        setStudentId('');
        setAmount('');
        setDueDate('');
        setStatus('Pending');
        setEditingId(null);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const feeData = {
            student: { id: Number(studentId) },
            amount: Number(amount),
            dueDate,
            status
        };

        try {
            const url = editingId
                ? `${API_URL}/${editingId}`
                : API_URL;

            const response = await authFetch(url, {
                method: editingId ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(feeData)
            });

            if (!response.ok) {
                throw new Error('Failed to save fee record');
            }

            alert(editingId
                ? 'Fee updated successfully!'
                : 'Fee added successfully!');

            resetForm();
            fetchFees();

        } catch (error) {
            alert(error.message);
        }
    };

    const handleEdit = (fee) => {
        setEditingId(fee.id);
        setStudentId(String(fee.student.id));
        setAmount(String(fee.amount));
        setDueDate(fee.dueDate);
        setStatus(fee.status);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this fee?')) {
            return;
        }

        try {
            const response = await authFetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Failed to delete fee');
            }

            alert('Fee deleted successfully!');
            fetchFees();

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="fees-container">
            <h2>Fee Management</h2>

            <form className="fee-form" onSubmit={handleSubmit}>
                <h3>{editingId ? 'Update Fee' : 'Add New Fee'}</h3>

                <select
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    required
                >
                    <option value="">Select Student</option>

                    {students.map((student) => (
                        <option key={student.id} value={student.id}>
                            {student.firstName} {student.lastName}
                            {' (ID: '}{student.id}{')'}
                        </option>
                    ))}
                </select>

                <input
                    type="number"
                    placeholder="Fee Amount"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    min="0.01"
                    step="0.01"
                    required
                />

                <label>Due Date</label>

                <input
                    type="date"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    required
                />

                <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value)}
                    required
                >
                    <option value="Pending">Pending</option>
                    <option value="Paid">Paid</option>
                    <option value="Partial">Partial</option>
                </select>

                <button type="submit">
                    {editingId ? 'Update Fee' : 'Add Fee'}
                </button>

                {editingId && (
                    <button type="button" onClick={resetForm}>
                        Cancel Edit
                    </button>
                )}
            </form>

            <h3>All Fee Records</h3>

            <table>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>Student</th>
                    <th>Amount</th>
                    <th>Due Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                </tr>
                </thead>

                <tbody>
                {fees.map((fee) => (
                    <tr key={fee.id}>
                        <td>{fee.id}</td>
                        <td>
                            {fee.student.firstName} {fee.student.lastName}
                        </td>
                        <td>₹{fee.amount}</td>
                        <td>{fee.dueDate}</td>
                        <td>{fee.status}</td>
                        <td>
                            <button onClick={() => handleEdit(fee)}>
                                Edit
                            </button>

                            <button onClick={() => handleDelete(fee.id)}>
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}

                {fees.length === 0 && (
                    <tr>
                        <td colSpan="6">No fee records found.</td>
                    </tr>
                )}
                </tbody>
            </table>
        </div>
    );
}

export default Fees;
