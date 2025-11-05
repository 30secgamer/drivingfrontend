import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaUserPlus, FaUsers, FaSignOutAlt, FaCheckCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const AdminDashboard = ({ username, onLogout, onCreateUser }) => {
  const [showPopup, setShowPopup] = useState(false);
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [toast, setToast] = useState(null);
  const navigate = useNavigate();

  const showToast = (message, success = true) => {
    setToast({ message, success });
    setTimeout(() => setToast(null), 3000);
  };

  const handleCreate = async () => {
    if (!mobile || !password) {
      showToast("Please fill in all fields", false);
      return;
    }

    try {
      const res = await fetch("https://drivingschool-10em.onrender.com/api/client/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mobile, password }),
      });

      const data = await res.json();
      if (res.ok) {
        showToast("Client created successfully! 🎉", true);
        setShowPopup(false);
        setMobile("");
        setPassword("");
        navigate(`/client-form/${data.client._id}`);
        if (onCreateUser) onCreateUser({ mobile });
      } else {
        showToast(data.message || "Failed to create user", false);
      }
    } catch (err) {
      console.error(err);
      showToast("Server error creating client", false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.bgAnimation}>
        <div style={styles.circle1}></div>
        <div style={styles.circle2}></div>
        <div style={styles.circle3}></div>
      </div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1 }}
        style={styles.card}
      >
        <h1 style={styles.title}>Welcome, {username || "Admin"} 🚘</h1>
        <p style={styles.subtitle}>
          Manage your driving school efficiently with style.
        </p>

        <div style={styles.buttonGroup}>
          <button className="btn primary" onClick={() => setShowPopup(true)}>
            <FaUserPlus /> Create User
          </button>

          <button className="btn success" onClick={() => navigate("/clients")}>
            <FaUsers /> View Clients
          </button>

          <button className="btn danger" onClick={onLogout}>
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </motion.div>

      {/* Popup */}
      <AnimatePresence>
        {showPopup && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            style={styles.popupOverlay}
          >
            <div style={styles.popup}>
              <h2>Create New User</h2>
              <input
                type="text"
                placeholder="User Mobile Number"
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                style={styles.input}
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                style={styles.input}
              />
              <div style={styles.popupButtons}>
                <button className="btn success" onClick={handleCreate}>
                  Create
                </button>
                <button className="btn danger" onClick={() => setShowPopup(false)}>
                  Cancel
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ y: -30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            style={{
              ...styles.toast,
              background: toast.success ? "#4CAF50" : "#E53935",
            }}
          >
            <FaCheckCircle style={{ marginRight: 8 }} />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      <footer style={styles.footer}>
        © {new Date().getFullYear()} Benz Driving School. All rights reserved.
      </footer>
    </div>
  );
};

// Core Styles (unchanged)
const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #dfe9f3, #ffffff)",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "'Poppins', sans-serif",
    overflow: "hidden",
    color: "#333",
    position: "relative",
  },
  bgAnimation: { position: "absolute", inset: 0, zIndex: 0 },
  circle1: {
    position: "absolute",
    width: "400px",
    height: "400px",
    borderRadius: "50%",
    background: "rgba(0,0,255,0.05)",
    top: "-100px",
    left: "-100px",
    animation: "float 8s ease-in-out infinite",
  },
  circle2: {
    position: "absolute",
    width: "350px",
    height: "350px",
    borderRadius: "50%",
    background: "rgba(0,128,255,0.05)",
    bottom: "-100px",
    right: "-100px",
    animation: "float 10s ease-in-out infinite",
  },
  circle3: {
    position: "absolute",
    width: "280px",
    height: "280px",
    borderRadius: "50%",
    background: "rgba(0,0,0,0.03)",
    top: "50%",
    left: "50%",
    transform: "translate(-50%, -50%)",
    animation: "pulse 6s ease-in-out infinite",
  },
  card: {
    zIndex: 1,
    backdropFilter: "blur(12px)",
    background: "rgba(255, 255, 255, 0.85)",
    borderRadius: "20px",
    padding: "50px 40px",
    textAlign: "center",
    boxShadow: "0 8px 30px rgba(0, 0, 0, 0.1)",
    maxWidth: "450px",
    width: "90%",
  },
  title: { fontSize: "2.3rem", fontWeight: "700", marginBottom: "15px" },
  subtitle: { fontSize: "1rem", color: "#555", marginBottom: "30px" },
  buttonGroup: {
    display: "flex",
    flexWrap: "wrap",
    gap: "15px",
    justifyContent: "center",
  },
  popupOverlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(0,0,0,0.5)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    zIndex: 10,
  },
  popup: {
    background: "#fff",
    color: "#333",
    padding: "30px 40px",
    borderRadius: "16px",
    textAlign: "center",
    width: "90%",
    maxWidth: "400px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
  },
  input: {
    width: "100%",
    padding: "10px 12px",
    marginBottom: "15px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    fontSize: "1rem",
  },
  popupButtons: { display: "flex", gap: "15px", justifyContent: "center" },
  toast: {
    position: "fixed",
    top: "20px",
    right: "20px",
    color: "#fff",
    padding: "12px 18px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    fontSize: "0.95rem",
    boxShadow: "0 5px 20px rgba(0,0,0,0.3)",
    zIndex: 999,
  },
  footer: {
    position: "absolute",
    bottom: "20px",
    fontSize: "0.9rem",
    color: "#555",
    zIndex: 1,
  },
};

// 🧩 Button Styling (Pure CSS)
const styleTag = document.createElement("style");
styleTag.textContent = `
@keyframes float {
  0%, 100% { transform: translateY(0); }
  50% { transform: translateY(-25px); }
}
@keyframes pulse {
  0%, 100% { transform: translate(-50%, -50%) scale(1); }
  50% { transform: translate(-50%, -50%) scale(1.08); }
}

.btn {
  border: none;
  color: white;
  padding: 12px 24px;
  border-radius: 10px;
  cursor: pointer;
  font-size: 1rem;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: all 0.3s ease;
  box-shadow: 0 5px 15px rgba(0,0,0,0.15);
}

.btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.2);
}

.btn.primary {
  background: linear-gradient(135deg, #007bff, #0056ff);
}

.btn.success {
  background: linear-gradient(135deg, #00bfa6, #009e8e);
}

.btn.danger {
  background: linear-gradient(135deg, #f44336, #d32f2f);
}
`;
document.head.appendChild(styleTag);

export default AdminDashboard;
