import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";

const ClientLogin = ({ onLogin }) => {
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const formRef = useRef(null);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:5000/api/client/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message || "Invalid credentials");
        return;
      }

      // ✅ Successful login
      localStorage.setItem("clientToken", data.token);
      localStorage.setItem("clientId", data.client._id);
      if (onLogin) onLogin(data.client._id);

      // 🧹 Clear inputs manually
      setMobile("");
      setPassword("");
      if (formRef.current) formRef.current.reset();

      // 🧭 Navigate after short delay (for smoother UX)
      setTimeout(() => navigate(`/client/${data.client._id}`), 200);
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong. Try again.");
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="login-title">Client Login</h2>
        <form onSubmit={handleSubmit} ref={formRef} autoComplete="off">
          <input
            type="text"
            name="mobile"
            placeholder="Mobile Number"
            value={mobile}
            onChange={(e) => setMobile(e.target.value)}
            className="login-input"
            required
            autoComplete="new-mobile"
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="login-input"
            required
            autoComplete="new-password"
          />
          {error && <p className="error-text">{error}</p>}
          <button type="submit" className="login-button">
            Login
          </button>
        </form>
      </div>

      <style>{`
        .login-container {
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          background: linear-gradient(135deg, #e0eafc, #cfdef3);
          font-family: 'Poppins', sans-serif;
          animation: fadeIn 1s ease;
        }

        .login-card {
          background: #fff;
          padding: 40px 35px;
          border-radius: 16px;
          box-shadow: 0 10px 30px rgba(0, 0, 0, 0.1);
          width: 360px;
          text-align: center;
          animation: slideUp 0.8s ease;
        }

        .login-title {
          font-size: 1.9rem;
          font-weight: 600;
          color: #1e293b;
          margin-bottom: 25px;
          letter-spacing: 0.5px;
        }

        .login-input {
          width: 100%;
          padding: 12px 14px;
          margin: 10px 0;
          border-radius: 8px;
          border: 1px solid #cbd5e1;
          font-size: 1rem;
          transition: all 0.3s ease;
        }

        .login-input:focus {
          outline: none;
          border-color: #2563eb;
          box-shadow: 0 0 5px rgba(37, 99, 235, 0.3);
        }

        .login-button {
          width: 100%;
          padding: 12px;
          margin-top: 10px;
          background: linear-gradient(135deg, #2563eb, #1d4ed8);
          border: none;
          color: white;
          border-radius: 8px;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          box-shadow: 0 6px 20px rgba(37, 99, 235, 0.3);
        }

        .login-button:hover {
          background: linear-gradient(135deg, #1d4ed8, #1e3a8a);
          transform: translateY(-2px);
          box-shadow: 0 8px 25px rgba(37, 99, 235, 0.4);
        }

        .error-text {
          color: #dc2626;
          font-size: 0.9rem;
          margin-bottom: 8px;
        }

        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @media (max-width: 480px) {
          .login-card {
            width: 90%;
            padding: 30px 25px;
          }
          .login-title {
            font-size: 1.6rem;
          }
        }
      `}</style>
    </div>
  );
};

export default ClientLogin;
