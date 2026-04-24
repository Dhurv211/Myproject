import React, { useState } from "react";
import axios from "axios";

const ForgotPassword = () => {
  const [email, setEmail] = useState("");

  const handleForgot = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("https://localhost:44391/api/forgot-password", {
        email: email,
      });

      alert(res.data.statusMessage);

      if (res.data.statusCode === 200) {
        // redirect to reset page
        window.location.href = `/res?email=${email}`;
      }
    } catch (err) {
      alert("Error occurred");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h2>Forgot Password</h2>

      <form onSubmit={handleForgot}>
        <input
          type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <br /><br />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default ForgotPassword;