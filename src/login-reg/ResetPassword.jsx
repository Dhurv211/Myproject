import React, { useState } from "react";
import axios from "axios";

const ResetPassword = () => {
  const query = new URLSearchParams(window.location.search);
  const email = query.get("email");

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleReset = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    try {
      const res = await axios.post("https://localhost:44391/api/reset-password", {
        email: email,
        newPassword: password,
      });

      alert(res.data.statusMessage);

      if (res.data.statusCode === 200) {
        window.location.href = "/login";
      }
    } catch (err) {
      alert("Error occurred");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Reset Password</h2>

      <form onSubmit={handleReset}>
        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        <br /><br />

        <input
          type="password"
          placeholder="Confirm Password"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">Update Password</button>
      </form>
    </div>
  );
};

export default ResetPassword;