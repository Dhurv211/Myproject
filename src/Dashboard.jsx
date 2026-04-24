import React, { useState, useEffect } from 'react';

function Dashboard({ user, onLogout }) {
    const [admins, setAdmins] = useState([]);
    window.location.pathname="/admin"
    const [loading, setLoading] = useState(true);
    const [showAddForm, setShowAddForm] = useState(false);
    const [newAdmin, setNewAdmin] = useState({
        username: '',
        password: '',
        email: '',
        fullName: ''
    });

    const API_URL = 'https://localhost:44391/api'; // Change to your API URL

    // Load all admins
    const loadAdmins = async () => {
        setLoading(true);
        try {
            const response = await fetch(`${API_URL}/Admin/GetAllAdmins`);
            const data = await response.json();
            
            if (data.status) {
                setAdmins(data.data);
            }
        } catch (error) {
            console.error('Error loading admins:', error);
            alert('Failed to load admins');
        }
        setLoading(false);
    };

    useEffect(() => {
        loadAdmins();
    }, []);

    // Add new admin
    const handleAddAdmin = async (e) => {
        e.preventDefault();
        
        try {
            const response = await fetch(`${API_URL}/Admin/AddAdmin`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(newAdmin)
            });

            const data = await response.json();
            
            if (data.status) {
                alert('Admin added successfully!');
                setShowAddForm(false);
                setNewAdmin({ username: '', password: '', email: '', fullName: '' });
                loadAdmins(); // Refresh list
            } else {
                alert(data.message);
            }
        } catch (error) {
            alert('Failed to add admin');
        }
    };

    // Delete admin
    const handleDeleteAdmin = async (id) => {
        if (window.confirm('Are you sure you want to delete this admin?')) {
            try {
                const response = await fetch(`${API_URL}/Admin/DeleteAdmin/${id}`, {
                    method: 'DELETE'
                });

                const data = await response.json();
                
                if (data.status) {
                    alert('Admin deleted successfully!');
                    loadAdmins(); // Refresh list
                } else {
                    alert(data.message);
                }
            } catch (error) {
                alert('Failed to delete admin');
            }
        }
    };

    return (
        <div>
            {/* Navbar */}
            <div style={styles.navbar}>
                <h2>Admin Dashboard</h2>
                <div>
                    <span style={styles.userInfo}>
                        Welcome, {user && (user[0]?.fullName || user[0]?.username || 'Admin')}
                    </span>
                    <button onClick={onLogout} style={styles.logoutBtn}>
                        Logout
                    </button>
                </div>
            </div>

            <div style={styles.container}>
                {/* Stats Card */}
                <div style={styles.stats}>
                    <div style={styles.statCard}>
                        <h3>Total Admins</h3>
                        <div style={styles.statNumber}>{admins.length}</div>
                    </div>
                    <div style={styles.statCard}>
                        <h3>Active Session</h3>
                        <div style={styles.statNumber}>1</div>
                    </div>
                </div>

                {/* Admin List */}
                <div style={styles.card}>
                    <div style={styles.cardHeader}>
                        <h3>Admin Users List</h3>
                        <button onClick={() => setShowAddForm(true)} style={styles.addBtn}>
                            + Add New Admin
                        </button>
                    </div>
                    
                    {loading ? (
                        <div style={styles.loading}>Loading...</div>
                    ) : (
                        <table style={styles.table}>
                            <thead>
                                <tr style={styles.tableHeader}>
                                    <th>ID</th>
                                    <th>Username</th>
                                    <th>Full Name</th>
                                    <th>Email</th>
                                    <th>Created Date</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {admins.map((admin, index) => (
                                    <tr key={admin.id || index} style={styles.tableRow}>
                                        <td>{admin.id}</td>
                                        <td>{admin.username}</td>
                                        <td>{admin.fullName}</td>
                                        <td>{admin.email}</td>
                                        <td>{admin.createdDate ? new Date(admin.createdDate).toLocaleDateString() : '-'}</td>
                                        <td>
                                            <button 
                                                onClick={() => handleDeleteAdmin(admin.id)}
                                                style={styles.deleteBtn}
                                            >
                                                Delete
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    )}
                </div>

                {/* Add Admin Modal */}
                {showAddForm && (
                    <div style={styles.modalOverlay}>
                        <div style={styles.modal}>
                            <div style={styles.modalHeader}>
                                <h3>Add New Admin</h3>
                                <button onClick={() => setShowAddForm(false)} style={styles.closeBtn}>
                                    ×
                                </button>
                            </div>
                            <form onSubmit={handleAddAdmin} style={styles.modalBody}>
                                <div style={styles.inputGroup}>
                                    <label>Username *</label>
                                    <input
                                        type="text"
                                        value={newAdmin.username}
                                        onChange={(e) => setNewAdmin({...newAdmin, username: e.target.value})}
                                        required
                                        style={styles.modalInput}
                                    />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label>Password *</label>
                                    <input
                                        type="password"
                                        value={newAdmin.password}
                                        onChange={(e) => setNewAdmin({...newAdmin, password: e.target.value})}
                                        required
                                        style={styles.modalInput}
                                    />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label>Full Name</label>
                                    <input
                                        type="text"
                                        value={newAdmin.fullName}
                                        onChange={(e) => setNewAdmin({...newAdmin, fullName: e.target.value})}
                                        style={styles.modalInput}
                                    />
                                </div>
                                <div style={styles.inputGroup}>
                                    <label>Email</label>
                                    <input
                                        type="email"
                                        value={newAdmin.email}
                                        onChange={(e) => setNewAdmin({...newAdmin, email: e.target.value})}
                                        style={styles.modalInput}
                                    />
                                </div>
                                <button type="submit" style={styles.submitBtn}>
                                    Add Admin
                                </button>
                            </form>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

const styles = {
    navbar: {
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        padding: '15px 30px',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        fontFamily: 'Arial, sans-serif'
    },
    userInfo: {
        marginRight: '20px',
        fontSize: '14px'
    },
    logoutBtn: {
        padding: '8px 20px',
        background: 'rgba(255,255,255,0.2)',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '14px'
    },
    container: {
        maxWidth: '1200px',
        margin: '30px auto',
        padding: '0 20px',
        fontFamily: 'Arial, sans-serif'
    },
    stats: {
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
        gap: '20px',
        marginBottom: '30px',
    },
    statCard: {
        background: 'white',
        padding: '20px',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        textAlign: 'center',
    },
    statNumber: {
        fontSize: '32px',
        fontWeight: 'bold',
        color: '#667eea',
        marginTop: '10px',
    },
    card: {
        background: 'white',
        borderRadius: '10px',
        boxShadow: '0 2px 10px rgba(0,0,0,0.1)',
        overflow: 'hidden',
    },
    cardHeader: {
        padding: '20px',
        borderBottom: '1px solid #ddd',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    addBtn: {
        padding: '8px 20px',
        background: '#28a745',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '14px'
    },
    table: {
        width: '100%',
        borderCollapse: 'collapse',
    },
    tableHeader: {
        background: '#f8f9fa',
        borderBottom: '2px solid #ddd',
    },
    tableRow: {
        borderBottom: '1px solid #ddd',
    },
    deleteBtn: {
        padding: '5px 10px',
        background: '#dc3545',
        color: 'white',
        border: 'none',
        borderRadius: '3px',
        cursor: 'pointer',
        fontSize: '12px'
    },
    loading: {
        textAlign: 'center',
        padding: '50px',
        color: '#666',
    },
    modalOverlay: {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        background: 'rgba(0,0,0,0.5)',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        zIndex: 1000,
    },
    modal: {
        background: 'white',
        borderRadius: '10px',
        width: '500px',
        maxWidth: '90%',
        maxHeight: '90vh',
        overflow: 'auto',
    },
    modalHeader: {
        padding: '20px',
        borderBottom: '1px solid #ddd',
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    closeBtn: {
        background: 'none',
        border: 'none',
        fontSize: '24px',
        cursor: 'pointer',
        color: '#999',
    },
    modalBody: {
        padding: '20px',
    },
    inputGroup: {
        marginBottom: '15px',
    },
    modalInput: {
        width: '100%',
        padding: '10px',
        border: '1px solid #ddd',
        borderRadius: '5px',
        fontSize: '14px',
        marginTop: '5px',
        boxSizing: 'border-box'
    },
    submitBtn: {
        width: '100%',
        padding: '10px',
        background: '#667eea',
        color: 'white',
        border: 'none',
        borderRadius: '5px',
        cursor: 'pointer',
        fontSize: '16px',
        marginTop: '10px',
    },
};

export default Dashboard;