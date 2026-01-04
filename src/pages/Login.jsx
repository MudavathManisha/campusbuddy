// src/pages/Login.jsx
import { useState } from "react";
import "../css/auth.css"; // keeps the original CSS

export default function Login() {
  const [loginId, setLoginId] = useState("");
  const [password, setPassword] = useState("");

  const loginUser = () => {
    if (!loginId || !password) {
      alert("Enter Roll No / Faculty ID and Password");
      return;
    }

    // For frontend-only demo, just show alert
    alert(`Login ID: ${loginId}\nPassword: ${password}`);
  };

  return (
    <div className="auth-container">
      {/* LEFT SIDE */}
      <div className="auth-left">
        <div className="brand">🧠 CampusBuddy</div>
        <div className="left-content">
          <h1>Welcome Back</h1>
          <p>Login using your college credentials</p>
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="auth-right">
        <h2>Login</h2>
        <p className="subtitle">Roll No / Faculty ID</p>

        <label>Roll No / Faculty ID</label>
        <input
          type="text"
          id="loginId"
          value={loginId}
          onChange={(e) => setLoginId(e.target.value)}
          placeholder="CS01A001 / CSE00123"
        />

        <label>Password (DOB)</label>
        <input
          type="password"
          id="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="2004-01-01"
        />

        <button id="loginBtn" type="button" onClick={loginUser}>
          Login →
        </button>
      </div>
    </div>
  );
}
