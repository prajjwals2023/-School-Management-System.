
import { useEffect, useState } from 'react';

const API_URL = 'http://localhost:8080/api/classes';

// Helper function to attach JWT token to API requests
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

function Classes() {
    const [classes, setClasses] = useState([]);

    const [form, setForm] = useState({
        className: '',
        section: '',
        roomNumber: ''
    });

    const [editingId, setEditingId] = useState(null);

    const fetchClasses = async () => {
        try {
            const response = await authFetch(API_URL);

            if (!response.ok) {
                throw new Error('Failed to fetch classes');
            }

            const data = await response.json();
            setClasses(data);
        } catch (error) {
            alert(error.message);
        }
    };

    useEffect(() => {
        fetchClasses();
    }, []);

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const resetForm = () => {
        setForm({
            className: '',
            section: '',
            roomNumber: ''
        });

        setEditingId(null);
    };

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
                throw new Error('Unable to save class');
            }

            alert(editingId
                ? 'Class updated successfully!'
                : 'Class added successfully!');

            resetForm();
            fetchClasses();

        } catch (error) {
            alert(error.message);
        }
    };

    const handleEdit = (classRoom) => {
        setForm({
            className: classRoom.className,
            section: classRoom.section,
            roomNumber: classRoom.roomNumber
        });

        setEditingId(classRoom.id);
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this class?')) {
            return;
        }

        try {
            const response = await authFetch(`${API_URL}/${id}`, {
                method: 'DELETE'
            });

            if (!response.ok) {
                throw new Error('Unable to delete class');
            }

            alert('Class deleted successfully!');
            fetchClasses();

        } catch (error) {
            alert(error.message);
        }
    };

    return (
        <div className="module-page">

            <div className="page-heading">
                <h2>Class Management</h2>
                <p>Create and manage school classes.</p>
            </div>

            <div className="panel">
                <h3>{editingId ? 'Update Class' : 'Add New Class'}</h3>

                <form onSubmit={handleSubmit} className="class-form">

                    <input
                        name="className"
                        placeholder="Class Name (e.g. Class 10)"
                        value={form.className}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="section"
                        placeholder="Section (e.g. A)"
                        value={form.section}
                        onChange={handleChange}
                        required
                    />

                    <input
                        name="roomNumber"
                        placeholder="Room Number"
                        value={form.roomNumber}
                        onChange={handleChange}
                        required
                    />

                    <button type="submit">
                        {editingId ? 'Update Class' : 'Add Class'}
                    </button>

                    {editingId && (
                        <button type="button" onClick={resetForm}>
                            Cancel
                        </button>
                    )}

                </form>
            </div>

            <div className="panel">
                <h3>All Classes ({classes.length})</h3>

                <div className="table-container">
                    <table>
                        <thead>
                        <tr>
                            <th>ID</th>
                            <th>Class Name</th>
                            <th>Section</th>
                            <th>Room Number</th>
                            <th>Actions</th>
                        </tr>
                        </thead>

                        <tbody>
                        {classes.map((classRoom) => (
                            <tr key={classRoom.id}>
                                <td>{classRoom.id}</td>
                                <td>{classRoom.className}</td>
                                <td>{classRoom.section}</td>
                                <td>{classRoom.roomNumber}</td>

                                <td>
                                    <button onClick={() => handleEdit(classRoom)}>
                                        Edit
                                    </button>

                                    <button onClick={() => handleDelete(classRoom.id)}>
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}

                        {classes.length === 0 && (
                            <tr>
                                <td colSpan="5">No classes found.</td>
                            </tr>
                        )}
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    );
}

export default Classes;
