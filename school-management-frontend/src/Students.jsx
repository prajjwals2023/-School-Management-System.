
import { useEffect, useState } from 'react';

function Students() {

    const API_URL = 'http://localhost:8080/api/students';

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [showForm, setShowForm] = useState(false);
    const [editingId, setEditingId] = useState(null);

    const [student, setStudent] = useState({
        firstName: '',
        lastName: '',
        email: ''
    });

    // Common function to send JWT token with API requests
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

    // Get all students
    const fetchStudents = async () => {
        try {
            const response = await authFetch(API_URL);

            if (!response.ok) {
                throw new Error(
                    response.status === 401
                        ? 'Session expired. Please log in again.'
                        : 'Unable to fetch students'
                );
            }

            const data = await response.json();

            setStudents(data);
            setError('');

        } catch (err) {
            setError(err.message);

        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStudents();
    }, []);

    // Handle input changes
    const handleChange = (event) => {
        const { name, value } = event.target;

        setStudent({
            ...student,
            [name]: value
        });
    };

    // Open add form
    const handleAdd = () => {
        setStudent({
            firstName: '',
            lastName: '',
            email: ''
        });

        setEditingId(null);
        setShowForm(true);
    };

    // Open edit form
    const handleEdit = (selectedStudent) => {
        setStudent({
            firstName: selectedStudent.firstName,
            lastName: selectedStudent.lastName,
            email: selectedStudent.email
        });

        setEditingId(selectedStudent.id);
        setShowForm(true);
    };

    // Save or update student
    const handleSubmit = async (event) => {
        event.preventDefault();

        const isEditing = editingId !== null;

        const url = isEditing
            ? `${API_URL}/${editingId}`
            : API_URL;

        try {
            const response = await authFetch(url, {
                method: isEditing ? 'PUT' : 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(student)
            });

            if (!response.ok) {
                throw new Error('Unable to save student');
            }

            setStudent({
                firstName: '',
                lastName: '',
                email: ''
            });

            setEditingId(null);
            setShowForm(false);

            await fetchStudents();

        } catch (err) {
            setError(err.message);
        }
    };

    // Delete student
    const handleDelete = async (id) => {

        const confirmed = window.confirm(
            'Are you sure you want to delete this student?'
        );

        if (!confirmed) return;

        try {
            const response = await authFetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Unable to delete student');
            }

            await fetchStudents();

        } catch (err) {
            setError(err.message);
        }
    };

    if (loading) {
        return <p>Loading students...</p>;
    }

    return (
        <div className="students-page">

            <div className="students-header">
                <h2>Student Management</h2>

                <button onClick={handleAdd}>
                    + Add Student
                </button>
            </div>

            {error && (
                <p className="error-message">{error}</p>
            )}

            {showForm && (
                <form onSubmit={handleSubmit} className="student-form">

                    <h3>
                        {editingId !== null ? 'Edit Student' : 'Add New Student'}
                    </h3>

                    <input
                        type="text"
                        name="firstName"
                        placeholder="First Name"
                        value={student.firstName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="text"
                        name="lastName"
                        placeholder="Last Name"
                        value={student.lastName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Email"
                        value={student.email}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        {editingId !== null ? 'Update Student' : 'Save Student'}
                    </button>

                    <button
                        type="button"
                        onClick={() => {
                            setShowForm(false);
                            setEditingId(null);
                        }}
                    >
                        Cancel
                    </button>

                </form>
            )}

            <table>
                <thead>
                <tr>
                    <th>ID</th>
                    <th>First Name</th>
                    <th>Last Name</th>
                    <th>Email</th>
                    <th>Actions</th>
                </tr>
                </thead>

                <tbody>
                {students.map((item) => (
                    <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.firstName}</td>
                        <td>{item.lastName}</td>
                        <td>{item.email}</td>

                        <td>
                            <button onClick={() => handleEdit(item)}>
                                Edit
                            </button>

                            <button onClick={() => handleDelete(item.id)}>
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
                </tbody>
            </table>

            {students.length === 0 && (
                <p>No students found.</p>
            )}

        </div>
    );
}

export default Students;
