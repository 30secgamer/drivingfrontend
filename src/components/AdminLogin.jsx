import React, { useState, useEffect } from "react";
import axios from "axios";

const AdminLogin = ({ onLogin }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.post("https://drivingschool-10em.onrender.com/api/admin/login", {

        username,
        password,
      });

      // ✅ Store admin token correctly
      localStorage.setItem("adminToken", res.data.token);

      // ✅ Trigger parent login state
      onLogin(res.data.username);
    } catch (err) {
      alert("Invalid credentials");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const style = document.createElement("style");
    style.textContent = `
      @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&display=swap');
      
      @keyframes float {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(-20px); }
      }

      @keyframes slideUp {
        from { transform: translateY(80px); opacity: 0; }
        to { transform: translateY(0); opacity: 1; }
      }

      @keyframes glow {
        0%, 100% { box-shadow: 0 0 20px rgba(0, 195, 255, 0.5); }
        50% { box-shadow: 0 0 35px rgba(0, 195, 255, 0.9); }
      }

      body {
        margin: 0;
        overflow: hidden;
      }
    `;
    document.head.appendChild(style);
  }, []);

  return (
    <div style={styles.page}>
      <div style={styles.gradientBackground}>
        <div style={styles.circle1}></div>
        <div style={styles.circle2}></div>
      </div>

      <div style={styles.card}>
        <h2 style={styles.title}>🚘 Admin Portal</h2>
        <p style={styles.subtitle}>Welcome to Driving School System</p>

        <form onSubmit={handleSubmit}>
          <div style={styles.inputGroup}>
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              style={styles.input}
            />
          </div>
          <div style={styles.inputGroup}>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={styles.input}
            />
          </div>

          <button style={styles.button} type="submit" disabled={loading}>
            {loading ? "Logging in..." : "Login"}
          </button>
        </form>

        <div style={styles.footer}>
          <span>© 2025 Driving School</span>
        </div>
      </div>
    </div>
  );
};

// Styles (same as before)
const styles = {
  page: {
    height: "100vh",
    width: "100%",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #007bff, #00c6ff)",
    fontFamily: "'Poppins', sans-serif",
    position: "relative",
    overflow: "hidden",
  },
  gradientBackground: {
    position: "absolute",
    width: "100%",
    height: "100%",
    top: 0,
    left: 0,
  },
  circle1: {
    position: "absolute",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.1)",
    top: "-100px",
    left: "-120px",
    animation: "float 6s ease-in-out infinite",
  },
  circle2: {
    position: "absolute",
    width: "350px",
    height: "350px",
    borderRadius: "50%",
    background: "rgba(255, 255, 255, 0.15)",
    bottom: "-100px",
    right: "-120px",
    animation: "float 8s ease-in-out infinite",
  },
  card: {
    zIndex: 2,
    background: "rgba(255, 255, 255, 0.95)",
    borderRadius: "20px",
    padding: "40px 35px",
    width: "380px",
    boxShadow: "0 8px 35px rgba(0, 0, 0, 0.2)",
    textAlign: "center",
    animation: "slideUp 1s ease forwards",
  },
  title: {
    fontSize: "2rem",
    color: "#007bff",
    fontWeight: 600,
    marginBottom: "10px",
  },
  subtitle: {
    fontSize: "14px",
    color: "#666",
    marginBottom: "30px",
  },
  inputGroup: { marginBottom: "20px" },
  input: {
    width: "100%",
    padding: "12px 15px",
    fontSize: "15px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "12px 15px",
    border: "none",
    borderRadius: "10px",
    background: "linear-gradient(90deg, #007bff, #00c6ff)",
    color: "white",
    fontSize: "16px",
    fontWeight: 600,
    cursor: "pointer",
    animation: "glow 3s infinite ease-in-out",
  },
  footer: {
    marginTop: "25px",
    fontSize: "12px",
    color: "#888",
  },
};

export default AdminLogin;
