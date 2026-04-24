import React, { useState } from "react";
import "../Register.css";

function Register() {

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNo: '',
    password: '',
    cpassword: ''
  });

  const [error, setError] = useState("");
  const [formStatus, setFormStatus] = useState({
    submitting: false
  });

  // 🔹 Validation helpers
  const isValidEmail = (email) =>
    /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(email);

  const getPasswordSuggestions = (password) => {
    let s = [];
    if (password.length < 6) s.push("At least 6 characters");
    if (!/[A-Z]/.test(password)) s.push("One uppercase letter");
    if (!/[0-9]/.test(password)) s.push("One number");
    if (!/[!@#$%^&*]/.test(password)) s.push("One special character");
    return s;
  };

  // 🔥 STRICT HANDLE CHANGE
  const handleChange = (e) => {
    let { name, value } = e.target;

    // ❌ Name: only letters allowed
    if (name === "name") {
      value = value.replace(/[^A-Za-z\s]/g, "");
    }

    // 📱 Phone: only digits, max 10
    if (name === "phoneNo") {
      value = value.replace(/\D/g, "");
      if (value.length > 10) return;
    }

    setFormData({ ...formData, [name]: value });
  };

  // 🔹 Submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    let err = "";

    if (!formData.name) err = "Name required";
    else if (!formData.email) err = "Email required";
    else if (!isValidEmail(formData.email)) err = "Invalid email";
    else if (!formData.phoneNo || formData.phoneNo.length !== 10)
      err = "Phone must be 10 digits";
    else if (!formData.password) err = "Password required";
    else if (getPasswordSuggestions(formData.password).length > 0)
      err = "Weak password (check suggestions)";
    else if (formData.password !== formData.cpassword)
      err = "Passwords do not match";

    if (err) {
      setError(err);
      return;
    }

    try {
      setFormStatus({ submitting: true });

      const res = await fetch("https://localhost:44391/api/Registration/Registration", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (data.statusCode === 200) {
        alert("Registration Successful 🚀");

        setFormData({
          name: '',
          email: '',
          phoneNo: '',
          password: '',
          cpassword: ''
        });

        window.location.pathname = "/";
      } else if (data.statusCode === 409) {
        alert(data.statusMessage);
      } else {
        throw new Error("Error");
      }

    } catch (e) {
      setError("Server error ❌");
    } finally {
      setFormStatus({ submitting: false });
    }
  };

  const suggestions = getPasswordSuggestions(formData.password);

  return (
    <div className="main-container">
      <div className="register-wrapper">

        {/* Left */}
        <div className="register-image">
          <h1>Welcome 👋</h1>
          <p>Create your account and start your journey.</p>
        </div>

        {/* Right */}
        <div className="register-form">
          <h2>Create Account</h2>

          {error && <div className="error">{error}</div>}

          <form onSubmit={handleSubmit}>

            {/* Name */}
            <div className="input-group">
              <span>👤</span>
              <input
                type="text"
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                onKeyPress={(e) => {
                  if (!/[A-Za-z\s]/.test(e.key)) e.preventDefault();
                }}
              />
            </div>

            {/* Email */}
            <div className="input-group">
              <span>📧</span>
              <input
                type="email"
                name="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
              />
            </div>

            {/* Phone */}
            <div className="input-group">
              <span>📱</span>
              <input
                type="tel"
                name="phoneNo"
                placeholder="Phone (10 digits)"
                value={formData.phoneNo}
                onChange={handleChange}
                onKeyPress={(e) => {
                  if (!/[0-9]/.test(e.key)) e.preventDefault();
                }}
              />
            </div>

            {/* Password */}
            <div className="input-group">
              <span>🔒</span>
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />
            </div>

            {/* Suggestions */}
            {suggestions.length > 0 && (
              <div className="password-hints">
                <p>Password must contain:</p>
                <ul>
                  {suggestions.map((s, i) => <li key={i}>• {s}</li>)}
                </ul>
              </div>
            )}

            {/* Confirm */}
            <div className="input-group">
              <span>🔑</span>
              <input
                type="password"
                name="cpassword"
                placeholder="Confirm Password"
                value={formData.cpassword}
                onChange={handleChange}
              />
            </div>

            <button type="submit" disabled={formStatus.submitting}>
              {formStatus.submitting ? "Registering..." : "Register"}
            </button>

            <p className="bottom-text">
              Already have account? <a href="/">Login</a>
            </p>

          </form>

          <button><a href="/admin">Admin</a></button>
        </div>
      </div>
    </div>
  );
}

export default Register;