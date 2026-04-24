import axios from 'axios';
import React, { useState } from 'react';

function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleLogin = async (e) => {
        e.preventDefault();

        // Basic validation
        if (!username.trim() || !password.trim()) {
            setError("Please enter username and password");
            return;
        }

        setLoading(true);
        setError('');

        const loginData = {
            Username: username.trim(),
            Password: password
        };

        try {
            const response = await axios.post(
                'https://localhost:44391/api/Admin/Login1', 
                loginData
            );

            const dt = response.data;

            if (dt.statusCode === 200) {
                // Login successful
                const userData = dt.data && dt.data[0] ? dt.data[0] : null;

                if (userData) {
                    // Save user info in localStorage
                    localStorage.setItem("username", userData.Username || username);
                    localStorage.setItem("userId", userData.Id);
                    localStorage.setItem("fullName", userData.FullName || "");
                    localStorage.setItem("email", userData.Email || "");

                    alert("Login Successful! 🎉");

                    // Redirect based on role or simply to home/dashboard
                    window.location.pathname = "/dashboard1"; 
                    // If you have admin dashboard, use: window.location.pathname = "/dashboard1";
                }
            } 
            else {
                // Backend returned error (statusCode 100)
                setError(dt.statusMessage || "Invalid username or password");
            }
        } 
        catch (err) {
            console.error(err);
            setError("Server error. Please check your connection or try again later.");
        } 
        finally {
            setLoading(false);
        }
    };

    return (
        <div style={styles.container}>
            <div style={styles.loginBox}>
                <h2 style={styles.title}>Admin Login</h2>

                {error && <div style={styles.error}>{error}</div>}

                <form onSubmit={handleLogin}>
                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Username</label>
                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Enter your username"
                            required
                            style={styles.input}
                            disabled={loading}
                        />
                    </div>

                    <div style={styles.inputGroup}>
                        <label style={styles.label}>Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Enter your password"
                            required
                            style={styles.input}
                            disabled={loading}
                        />
                    </div>

                    <button 
                        type="submit" 
                        disabled={loading}
                        style={styles.button}
                    >
                        {loading ? 'Logging in...' : 'Login'}
                    </button>
                </form>

                <div style={styles.demoInfo}>
                    Contact admin if you forgot your password
                </div>
            </div>
        </div>
    );
}

// ====================== STYLES ======================
const styles = {
    container: {
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        fontFamily: "'Poppins', Arial, sans-serif",
    },
    loginBox: {
        background: 'white',
        padding: '50px 40px',
        borderRadius: '16px',
        boxShadow: '0 15px 50px rgba(0,0,0,0.25)',
        width: '420px',
        maxWidth: '90%',
    },
    title: {
        textAlign: 'center',
        marginBottom: '35px',
        color: '#333',
        fontSize: '28px',
        fontWeight: '600',
    },
    inputGroup: {
        marginBottom: '22px',
    },
    label: {
        display: 'block',
        marginBottom: '6px',
        fontWeight: '500',
        color: '#444',
    },
    input: {
        width: '100%',
        padding: '14px',
        border: '1px solid #ddd',
        borderRadius: '8px',
        fontSize: '16px',
        boxSizing: 'border-box',
        transition: 'border 0.3s',
    },
    button: {
        width: '100%',
        padding: '14px',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        color: 'white',
        border: 'none',
        borderRadius: '8px',
        fontSize: '17px',
        fontWeight: '600',
        cursor: 'pointer',
        marginTop: '10px',
        transition: 'all 0.3s',
    },
    error: {
        background: '#fee2e2',
        color: '#ef4444',
        padding: '12px',
        borderRadius: '8px',
        marginBottom: '20px',
        textAlign: 'center',
        fontSize: '14px',
        borderLeft: '4px solid #ef4444',
    },
    demoInfo: {
        marginTop: '25px',
        textAlign: 'center',
        fontSize: '13px',
        color: '#666',
    },
};

export default Login;