
import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api/teachers';

function Teachers() {
    const [teachers, setTeachers] = useState([]);

    const [form, setForm] = useState({
        firstName: '',
        lastName: '',
        email: '',
        subject: ''
    });

    const [editingId, setEditingId] = useState(null);

    // Common function to include JWT token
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

    // Fetch all teachers
    const fetchTeachers = async () => {
        try {
            const response = await authFetch(API_URL);

            if (!response.ok) {
                throw new Error(
                    response.status === 401
                        ? 'Session expired. Please log in again.'
                        : 'Failed to fetch teachers'
                );
            }

            const data = await response.json();
            setTeachers(data);

        } catch (error) {
            alert(error.message);
        }
    };

    useEffect(() => {
        fetchTeachers();
    }, []);

    // Handle input changes
    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    // Add or update teacher
    const handleSubmit = async (e) => {
        e.preventDefault();

        const url = editingId
            ? `${API_URL}/${editingId}`
            : API_URL;

        const method = editingId ? 'PUT' : 'POST';

        try {
            const response = await authFetch(url, {
                method,
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(form)
            });

            if (!response.ok) {
                throw new Error('Unable to save teacher');
            }

            alert(
                editingId
                    ? 'Teacher updated successfully!'
                    : 'Teacher added successfully!'
            );

            setForm({
                firstName: '',
                lastName: '',
                email: '',
                subject: ''
            });

            setEditingId(null);
            await fetchTeachers();

        } catch (error) {
            alert(error.message);
        }
    };

    // Edit teacher
    const handleEdit = (teacher) => {
        setForm({
            firstName: teacher.firstName,
            lastName: teacher.lastName,
            email: teacher.email,
            subject: teacher.subject
        });

        setEditingId(teacher.id);
    };

    // Delete teacher
    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this teacher?')) {
            return;
        }

        try {
            const response = await authFetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Unable to delete teacher');
            }

            alert('Teacher deleted successfully!');
            await fetchTeachers();

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="module-page">

            <div className="page-heading">
                <h2>Teacher Management</h2>
                <p>Add, view, update and delete teachers.</p>
            </div>

            <div className="panel">
                <h3>{editingId ? 'Update Teacher' : 'Add New Teacher'}</h3>

                <form onSubmit={handleSubmit} className="teacher-form">

                    <input
                        name="firstName"
                        placeholder="First Name"
                        value={form.firstName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="lastName"
                        placeholder="Last Name"
                        value={form.lastName}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="email"
                        type="email"
                        placeholder="Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="subject"
                        placeholder="Subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        {editingId ? 'Update Teacher' : 'Add Teacher'}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            onClick={() => {
                                setEditingId(null);
                                setForm({
                                    firstName: '',
                                    lastName: '',
                                    email: '',
                                    subject: ''
                                });
                            }}
                        >
                            Cancel
                        </button>
                    )}

                </form>
            </div>

            <div className="panel">
                <h3>All Teachers ({teachers.length})</h3>

                <div className="table-container">
                    <table>
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>First Name</th>
                            <th>Last Name</th>
                            <th>Email</th>
                            <th>Subject</th>
                            <th>Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {teachers.map((teacher) => (
                            <tr key={teacher.id}>
                                <td>{teacher.id}</td>
                                <td>{teacher.firstName}</td>
                                <td>{teacher.lastName}</td>
                                <td>{teacher.email}</td>
                                <td>{teacher.subject}</td>

                                <td>
                                    <button onClick={() => handleEdit(teacher)}>
                                        Edit
                                    </button>

                                    <button onClick={() => handleDelete(teacher.id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {teachers.length === 0 && (
                            <tr>
                                <td colSpan="6">No teachers found.</td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}

export default Teachers;
