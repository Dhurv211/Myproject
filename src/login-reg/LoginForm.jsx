import React, { useState } from 'react';
import axios from 'axios';
import '../Login.css';

const FirstPage = () => {
    const [step, setStep] = useState('email');
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [password, setPassword] = useState('');
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState({ type: '', text: '' });
    const [timer, setTimer] = useState(0);
    const [resendDisabled, setResendDisabled] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [rememberMe, setRememberMe] = useState(false);
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [forgotEmail, setForgotEmail] = useState("");

    const OTP_API_URL = 'http://localhost:8080';                    // OTP Service
    const MAIN_API_URL = 'https://localhost:44391/api/Registration'; // Your .NET API

    // ==================== CHECK EMAIL EXISTS + SEND OTP ====================
    const handleSendOTP = async (e) => {
        e.preventDefault();
        if (!email) {
            setMessage({ type: 'error', text: 'Email is required' });
            return;
        }

        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            // First check if email exists in Registration table
            const checkRes = await axios.post(`${MAIN_API_URL}/CheckEmailExists`, { 
                Email: email 
            });

            if (checkRes.data.statusCode !== 200) {
                setMessage({ 
                    type: 'error', 
                    text: 'Email not registered. Please register first.' 
                });
                return;
            }

            // If email exists, send OTP
            await axios.post(`${OTP_API_URL}/sendMail`, { email });
            setMessage({ type: 'success', text: 'OTP sent to your email!' });
            setStep('otp');
            startTimer();

        } catch (error) {
            const errorMsg = error.response?.data?.statusMessage || 
                           'Failed to process request. Please try again.';
            setMessage({ type: 'error', text: errorMsg });
        } finally {
            setLoading(false);
        }
    };

    // ==================== VERIFY OTP ====================
    const handleVerifyOTP = async (e) => {
        e.preventDefault();
        if (otp.length !== 6) {
            setMessage({ type: 'error', text: 'Enter valid 6-digit OTP' });
            return;
        }

        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            await axios.post(`${OTP_API_URL}/verifyOtp`, { email, Otp: otp });
            setMessage({ type: 'success', text: 'Email Verified Successfully!' });

            setTimeout(() => {
                setStep('login');
                setMessage({ type: '', text: '' });
            }, 1500);
        } catch (error) {
            setMessage({ type: 'error', text: 'Invalid OTP. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    // ==================== LOGIN ====================
    const handleLogin = async (e) => {
        e.preventDefault();
        if (!password) {
            setMessage({ type: 'error', text: 'Password is required' });
            return;
        }

        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const response = await axios.post(`${MAIN_API_URL}/Login`, {
                Email: email,
                Password: password
            });

            const result = response.data;

            if (result.statusCode === 200) {
                const userData = result.registration;

                localStorage.setItem("token", result.token);
                localStorage.setItem("sessionId", result.sessionId);
                localStorage.setItem("username", userData?.Name || userData?.name || email);
                localStorage.setItem("user", JSON.stringify(result.registration));

                setMessage({ 
                    type: 'success', 
                    text: `Welcome ${userData?.Name || email}!` 
                });

                setTimeout(() => {
                    window.location.href = "/Home";
                }, 1500);

            } else {
                setMessage({ 
                    type: 'error', 
                    text: result.statusMessage || 'Login Failed' 
                });
            }

        } catch (error) {
            console.error("Login Error:", error);
            setMessage({
                type: 'error',
                text: error.response?.data?.statusMessage || 'Something went wrong during login'
            });
        } finally {
            setLoading(false);
        }
    };

    // ==================== FORGOT PASSWORD ====================
    const handleForgotPassword = async (e) => {
        e.preventDefault();
        if (!forgotEmail) {
            setMessage({ type: 'error', text: 'Email is required' });
            return;
        }

        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const res = await axios.post(`${MAIN_API_URL}/forgot-password`, {
                email: forgotEmail
            });

            setMessage({ type: 'success', text: res.data.statusMessage });

            if (res.data.statusCode === 200) {
                setEmail(forgotEmail);
                setStep("reset");
            }
        } catch (err) {
            setMessage({ type: 'error', text: 'Error occurred. Please try again.' });
        } finally {
            setLoading(false);
        }
    };

    // ==================== RESET PASSWORD ====================
    const handleResetPassword = async (e) => {
        e.preventDefault();

        if (newPassword !== confirmPassword) {
            setMessage({ type: 'error', text: "Passwords do not match" });
            return;
        }

        setLoading(true);
        setMessage({ type: '', text: '' });

        try {
            const res = await axios.post(`${MAIN_API_URL}/reset-password`, {
                email: email,
                newPassword: newPassword
            });

            setMessage({ type: 'success', text: res.data.statusMessage });

            if (res.data.statusCode === 200) {
                setTimeout(() => {
                    setStep("login");
                    setNewPassword("");
                    setConfirmPassword("");
                }, 1500);
            }
        } catch (err) {
            setMessage({ type: 'error', text: "Error occurred while resetting password" });
        } finally {
            setLoading(false);
        }
    };

    // ==================== RESEND OTP ====================
    const handleResendOTP = async () => {
        if (resendDisabled) return;

        setLoading(true);
        try {
            await axios.post(`${OTP_API_URL}/sendMail`, { email });
            setMessage({ type: 'success', text: 'New OTP sent!' });
            startTimer();
        } catch (error) {
            setMessage({ type: 'error', text: 'Failed to resend OTP' });
        } finally {
            setLoading(false);
        }
    };

    const startTimer = () => {
        setTimer(60);
        setResendDisabled(true);
        const interval = setInterval(() => {
            setTimer(prev => {
                if (prev <= 1) {
                    clearInterval(interval);
                    setResendDisabled(false);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
    };

    const handleBackToEmail = () => {
        setStep('email');
        setOtp('');
        setMessage({ type: '', text: '' });
    };

    const handleBackToOTP = () => {
        setStep('otp');
        setPassword('');
        setMessage({ type: '', text: '' });
    };

    return (
        <div className="first-page-container">
            <div className="background-animation">
                <div className="circle circle-1"></div>
                <div className="circle circle-2"></div>
                <div className="circle circle-3"></div>
            </div>

            <div className="verification-card">

                {/* Brand */}
                <div className="brand-section">
                    <div className="logo">
                        <span className="logo-icon">🔐</span>
                        <h1 className="logo-text">SecureAuth</h1>
                    </div>
                    <p className="brand-tagline">Secure Login System</p>
                </div>

                {/* Progress Steps */}
                <div className="progress-steps">
                    <div className={`step ${step === 'email' ? 'active' : 'completed'}`}>
                        <div className="step-number">1</div>
                        <div className="step-label">Email</div>
                    </div>
                    <div className={`step-line ${step !== 'email' ? 'active' : ''}`}></div>

                    <div className={`step ${step === 'otp' ? 'active' : step === 'login' || step === 'forgot' || step === 'reset' ? 'completed' : ''}`}>
                        <div className="step-number">2</div>
                        <div className="step-label">Verify</div>
                    </div>
                    <div className={`step-line ${step === 'login' || step === 'forgot' || step === 'reset' ? 'active' : ''}`}></div>

                    <div className={`step ${step === 'login' ? 'active' : ''}`}>
                        <div className="step-number">3</div>
                        <div className="step-label">Login</div>
                    </div>
                </div>

                {/* Header */}
                <div className="header-section">
                    <h2 className="card-title">
                        {step === 'email' && 'Welcome Back'}
                        {step === 'otp' && 'Verify Your Email'}
                        {step === 'login' && 'Enter Your Password'}
                        {step === 'forgot' && 'Forgot Password'}
                        {step === 'reset' && 'Reset Password'}
                    </h2>
                </div>

                {/* Message */}
                {message.text && (
                    <div className={`message message-${message.type}`}>
                        <span className="message-icon">{message.type === 'success' ? '✅' : '❌'}</span>
                        <span className="message-text">{message.text}</span>
                    </div>
                )}

                {/* EMAIL STEP */}
                {step === 'email' && (
                    <form onSubmit={handleSendOTP} className="verification-form">
                        <div className="form-group">
                            <label className="form-label">Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="your@email.com"
                                className="form-input"
                                disabled={loading}
                                autoFocus
                            />
                        </div>
                        <button type="submit" disabled={loading} className="btn btn-primary">
                            {loading ? 'Checking...' : 'Send Verification Code'}
                        </button>

                    <div className='div-varify'>
                        <p className="form-label">I don't have Login <a href="/EventCandidate" className='register-login' >Register</a></p>
                        </div>
                    </form>

                    
                )}

                {/* OTP STEP */}
                {step === 'otp' && (
                    <form onSubmit={handleVerifyOTP} className="verification-form">
                        <div className="form-group">
                            <label className="form-label">Verification Code</label>
                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                placeholder="000000"
                                className="otp-input"
                                disabled={loading}
                                autoFocus
                            />
                        </div>

                        <button type="submit" disabled={loading} className="btn btn-primary">
                            {loading ? 'Verifying...' : 'Verify OTP'}
                        </button>

                        <div className="action-buttons">
                            <button 
                                type="button" 
                                onClick={handleResendOTP} 
                                disabled={resendDisabled || loading} 
                                className="btn btn-secondary"
                            >
                                {resendDisabled ? `Resend in ${timer}s` : 'Resend Code'}
                            </button>
                            <button 
                                type="button" 
                                onClick={handleBackToEmail} 
                                className="btn btn-secondary"
                            >
                                Change Email
                            </button>
                        </div>
                    </form>
                )}

                {/* LOGIN STEP */}
                {step === 'login' && (
                    <form onSubmit={handleLogin} className="verification-form">
                        <div className="form-group">
                            <label className="form-label">Password</label>
                            <div className="password-input-group">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter password"
                                    className="form-input"
                                    disabled={loading}
                                    autoFocus
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="password-toggle"
                                >
                                    {showPassword ? '🙈' : '👁️'}
                                </button>
                            </div>
                        </div>

                        <div className="checkbox-group">
                            <label>
                                <input
                                    type="checkbox"
                                    checked={rememberMe}
                                    onChange={(e) => setRememberMe(e.target.checked)}
                                />
                                Remember Me
                            </label>
                        </div>

                        <button type="submit" disabled={loading} className="btn btn-primary">
                            {loading ? 'Logging in...' : 'Login'}
                        </button>

                        <button
                            type="button"
                            onClick={() => setStep("forgot")}
                            className="btn btn-link"
                        >
                            Forgot Password?
                        </button>

                        <button type="button" onClick={handleBackToOTP} className="btn-link">
                            ← Back
                        </button>
                    </form>
                )}

                {/* FORGOT PASSWORD STEP */}
                {step === 'forgot' && (
                    <form onSubmit={handleForgotPassword} className="verification-form">
                        <div className="form-group">
                            <label className="form-label">Enter Your Email</label>
                            <input
                                type="email"
                                value={forgotEmail}
                                onChange={(e) => setForgotEmail(e.target.value)}
                                placeholder="your@email.com"
                                className="form-input"
                                disabled={loading}
                                autoFocus
                            />
                        </div>

                        <button type="submit" disabled={loading} className="btn btn-primary">
                            {loading ? 'Submitting...' : 'Send Reset Link'}
                        </button>

                        <button
                            type="button"
                            onClick={() => setStep("login")}
                            className="btn btn-link"
                        >
                            ← Back to Login
                        </button>
                    </form>
                )}

                {/* RESET PASSWORD STEP */}
                {step === 'reset' && (
                    <form onSubmit={handleResetPassword} className="verification-form">
                        <div className="form-group">
                            <label className="form-label">New Password</label>
                            <input
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                className="form-input"
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label className="form-label">Confirm New Password</label>
                            <input
                                type="password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                className="form-input"
                                required
                            />
                        </div>

                        <button type="submit" disabled={loading} className="btn btn-primary">
                            {loading ? 'Updating...' : 'Update Password'}
                        </button>

                        <button
                            type="button"
                            onClick={() => setStep("login")}
                            className="btn btn-link"
                        >
                            ← Back to Login
                        </button>
                    </form>
                )}

                <div className="footer-info">
                    <p className="footer-text">Secure Login System</p>
                </div>
            </div>
        </div>
    );
};

export default FirstPage;