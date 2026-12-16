
import { useEffect, useState } from 'react';
import './App.css';

import Login from './Login';
import Students from './Students';
import Attendance from './Attendance';
import Teachers from './Teachers';
import Classes from './Classes';
import Fees from './Fees';

function App() {
    const [currentPage, setCurrentPage] = useState('dashboard');

    // Restore logged-in user after page refresh
    const [user, setUser] = useState(() => {
        const savedUser = sessionStorage.getItem('user');

        try {
            return savedUser ? JSON.parse(savedUser) : null;
        } catch {
            sessionStorage.removeItem('user');
            sessionStorage.removeItem('token');
            return null;
        }
    });

    const [totalStudents, setTotalStudents] = useState(0);
    const [totalTeachers, setTotalTeachers] = useState(0);
    const [totalClasses, setTotalClasses] = useState(0);
    const [attendancePercentage, setAttendancePercentage] = useState(0);
    const [totalFeesCollected, setTotalFeesCollected] = useState(0);
    const [totalPendingFees, setTotalPendingFees] = useState(0);
    const [totalFeeRecords, setTotalFeeRecords] = useState(0);

    // Check user role
    const isAdmin = user?.role?.toUpperCase() === 'ADMIN';

    // Fetch dashboard data only after login
    useEffect(() => {
        if (!user) return;

        const authFetch = (url) => {
            const token = sessionStorage.getItem('token');

            return fetch(url, {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            });
        };

        // Fetch total students
        authFetch('http://localhost:8080/api/students/count')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch students');
                return res.json();
            })
            .then(data => setTotalStudents(data))
            .catch(err => console.error('Student count:', err));

        // Get today's date
        const today = new Date();

        const year = today.getFullYear();
        const month = String(today.getMonth() + 1).padStart(2, '0');
        const day = String(today.getDate()).padStart(2, '0');

        const todayDate = `${year}-${month}-${day}`;

        // Fetch attendance summary
        authFetch(
            `http://localhost:8080/api/attendance/summary?date=${todayDate}`
        )
            .then(res => {
                if (!res.ok) {
                    throw new Error('Failed to fetch attendance');
                }
                return res.json();
            })
            .then(data => {
                setAttendancePercentage(data.attendancePercentage);
            })
            .catch(err => console.error('Attendance:', err));

        // Fetch total classes
        authFetch('http://localhost:8080/api/classes/count')
            .then(res => {
                if (!res.ok) throw new Error('Failed to fetch classes');
                return res.json();
            })
            .then(data => setTotalClasses(data))
            .catch(err => console.error('Class count:', err));

        // Admin-only dashboard data
        if (user.role?.toUpperCase() === 'ADMIN') {

            // Fetch total teachers
            authFetch('http://localhost:8080/api/teachers/count')
                .then(res => {
                    if (!res.ok) throw new Error('Failed to fetch teachers');
                    return res.json();
                })
                .then(data => setTotalTeachers(data))
                .catch(err => console.error('Teacher count:', err));

            // Fetch total fees collected
            authFetch('http://localhost:8080/api/fees/total-collected')
                .then(res => {
                    if (!res.ok) throw new Error('Failed to fetch fees collected');
                    return res.json();
                })
                .then(data => setTotalFeesCollected(data))
                .catch(err => console.error('Fees collected:', err));

            // Fetch total pending fees
            authFetch('http://localhost:8080/api/fees/total-pending')
                .then(res => {
                    if (!res.ok) throw new Error('Failed to fetch pending fees');
                    return res.json();
                })
                .then(data => setTotalPendingFees(data))
                .catch(err => console.error('Pending fees:', err));

            // Fetch total fee records
            authFetch('http://localhost:8080/api/fees/count')
                .then(res => {
                    if (!res.ok) throw new Error('Failed to fetch fee records');
                    return res.json();
                })
                .then(data => setTotalFeeRecords(data))
                .catch(err => console.error('Fee records:', err));
        }

    }, [user]);

    const pages = {
        dashboard: 'Dashboard',
        students: 'Students',
        teachers: 'Teachers',
        classes: 'Classes',
        attendance: 'Attendance',
        fees: 'Fees'
    };

    // Show menu items according to user role
    const menuItems = [
        { id: 'dashboard', icon: '⌂', label: 'Dashboard' },
        { id: 'students', icon: '♙', label: 'Students' },

        ...(isAdmin
            ? [{ id: 'teachers', icon: '♧', label: 'Teachers' }]
            : []),

        { id: 'classes', icon: '▦', label: 'Classes' },
        { id: 'attendance', icon: '✓', label: 'Attendance' },

        ...(isAdmin
            ? [{ id: 'fees', icon: '₹', label: 'Fees' }]
            : [])
    ];

    // Show login page if user is not logged in
    if (!user) {
        return <Login onLogin={(data) => setUser(data)} />;
    }

    // Logout function
    const handleLogout = () => {
        sessionStorage.removeItem('token');
        sessionStorage.removeItem('user');

        setUser(null);
        setCurrentPage('dashboard');
    };

    return (
        <div className="app">

            <aside className="sidebar">

                <div className="brand">
                    <div className="brand-icon">S</div>

                    <div>
                        <h2>School MS</h2>
                        <span>Management Portal</span>
                    </div>
                </div>

                <p className="menu-heading">MAIN MENU</p>

                <nav>
                    {menuItems.map(item => (
                        <button
                            key={item.id}
                            className={`nav-link ${
                                currentPage === item.id ? 'active' : ''
                            }`}
                            onClick={() => setCurrentPage(item.id)}
                        >
                            <span className="nav-icon">{item.icon}</span>
                            {item.label}
                        </button>
                    ))}
                </nav>

                <div className="sidebar-footer">
                    <div className="admin-avatar">
                        {user.name?.charAt(0).toUpperCase()}
                    </div>

                    <div>
                        <strong>{user.name}</strong>
                        <span>{user.role}</span>
                    </div>
                </div>

            </aside>

            <main className="main-content">

                <header className="topbar">

                    <div>
                        <h1>{pages[currentPage]}</h1>
                        <p>Welcome to your school management portal</p>
                    </div>

                    <div className="topbar-right">
                        <span className="status-dot"></span>
                        <span>{user.name}</span>

                        <button onClick={handleLogout}>
                            Logout
                        </button>
                    </div>

                </header>

                <div className="page-content">

                    {/* Dashboard */}
                    {currentPage === 'dashboard' && (
                        <>
                            <div className="welcome-section">
                                <div>
                                    <h2>Welcome back, {user.name}!</h2>
                                    <p>
                                        Here's what's happening at your school.
                                    </p>
                                </div>

                                <span className="welcome-icon">🏫</span>
                            </div>

                            <div className="dashboard-cards">

                                {/* Total Students */}
                                <div className="stat-card blue">
                                    <div className="stat-top">
                                        <span>Total Students</span>
                                        <span className="stat-icon">♙</span>
                                    </div>
                                    <h2>{totalStudents}</h2>
                                    <p>Registered students</p>
                                </div>

                                {/* Total Teachers - Admin only */}
                                {isAdmin && (
                                    <div className="stat-card purple">
                                        <div className="stat-top">
                                            <span>Total Teachers</span>
                                            <span className="stat-icon">♧</span>
                                        </div>
                                        <h2>{totalTeachers}</h2>
                                        <p>Registered teachers</p>
                                    </div>
                                )}

                                {/* Total Classes */}
                                <div className="stat-card orange">
                                    <div className="stat-top">
                                        <span>Total Classes</span>
                                        <span className="stat-icon">▦</span>
                                    </div>
                                    <h2>{totalClasses}</h2>
                                    <p>Available classes</p>
                                </div>

                                {/* Attendance */}
                                <div className="stat-card green">
                                    <div className="stat-top">
                                        <span>Attendance Today</span>
                                        <span className="stat-icon">✓</span>
                                    </div>
                                    <h2>{attendancePercentage}%</h2>
                                    <p>Today's attendance percentage</p>
                                </div>

                                {/* Fee statistics - Admin only */}
                                {isAdmin && (
                                    <>
                                        <div className="dashboard-card">
                                            <h3>Total Fees Collected</h3>
                                            <h2>
                                                ₹{totalFeesCollected.toLocaleString('en-IN')}
                                            </h2>
                                        </div>

                                        <div className="dashboard-card">
                                            <h3>Pending Fees</h3>
                                            <h2>
                                                ₹{totalPendingFees.toLocaleString('en-IN')}
                                            </h2>
                                        </div>

                                        <div className="dashboard-card">
                                            <h3>Total Fee Records</h3>
                                            <h2>{totalFeeRecords}</h2>
                                        </div>
                                    </>
                                )}

                            </div>

                            <div className="dashboard-panel">

                                <div className="panel-heading">
                                    <div>
                                        <h2>Quick Actions</h2>
                                        <p>
                                            Quickly access important modules.
                                        </p>
                                    </div>
                                </div>

                                <div className="quick-actions">

                                    <button onClick={() => setCurrentPage('students')}>
                                        <span>♙</span>
                                        <strong>Manage Students</strong>
                                        <small>Add or update student records</small>
                                    </button>

                                    <button onClick={() => setCurrentPage('attendance')}>
                                        <span>✓</span>
                                        <strong>Mark Attendance</strong>
                                        <small>Record daily attendance</small>
                                    </button>

                                    {/* Admin-only actions */}
                                    {isAdmin && (
                                        <>
                                            <button onClick={() => setCurrentPage('teachers')}>
                                                <span>♧</span>
                                                <strong>Manage Teachers</strong>
                                                <small>View teacher section</small>
                                            </button>

                                            <button onClick={() => setCurrentPage('fees')}>
                                                <span>₹</span>
                                                <strong>Manage Fees</strong>
                                                <small>View fee section</small>
                                            </button>
                                        </>
                                    )}

                                </div>
                            </div>
                        </>
                    )}

                    {/* Students */}
                    {currentPage === 'students' && <Students />}

                    {/* Attendance */}
                    {currentPage === 'attendance' && <Attendance />}

                    {/* Teachers - Admin only */}
                    {currentPage === 'teachers' && isAdmin && <Teachers />}

                    {/* Classes */}
                    {currentPage === 'classes' && <Classes />}

                    {/* Fees - Admin only */}
                    {currentPage === 'fees' && isAdmin && <Fees />}

                </div>
            </main>
        </div>
    );
}

export default App;
