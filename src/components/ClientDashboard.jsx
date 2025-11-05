import React, { useEffect, useState } from "react";

const ClientDashboard = () => {
  const [client, setClient] = useState(null);
  const clientId = localStorage.getItem("clientId");
  const token = localStorage.getItem("clientToken");

  useEffect(() => {
    if (!clientId || !token) {
      window.location.href = "/client-login";
      return;
    }

    const fetchData = async () => {
      try {
        const res = await fetch(`https://drivingschool-10em.onrender.com/api/client/${clientId}`, {

          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const data = await res.json();
        if (res.ok) {
          setClient(data);
        } else {
          alert(data.message || "Failed to fetch client details");
        }
      } catch (err) {
        console.error("Error fetching client:", err);
      }
    };

    fetchData();
  }, [clientId, token]);

  if (!client) {
    return (
      <div style={styles.loading}>
        <h2>Loading your details...</h2>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Welcome, {client.firstName || "Client"} 👋</h1>
        <p style={styles.subtitle}>Here are your registered details</p>

        <div style={styles.infoBox}>
          <p><b>Application No:</b> {client.applicationNo || "-"}</p>
          <p><b>Phone:</b> {client.phone}</p>
          <p><b>Relation:</b> {client.relation || "-"}</p>
          <p><b>Permanent Address:</b> {client.permanentAddress || "-"}</p>
          <p><b>Temporary Address:</b> {client.temporaryAddress || "-"}</p>
          <p><b>Date of Birth:</b> {client.dob ? client.dob.split("T")[0] : "-"}</p>
          <p><b>Class of Vehicle:</b> {client.classOfVehicle || "-"}</p>
          <p><b>Date of Enrolment:</b> {client.dateOfEnrolment ? client.dateOfEnrolment.split("T")[0] : "-"}</p>
          <p><b>Learner’s License No:</b> {client.learnersLicenseNo || "-"}</p>
          <p><b>Expiry of LL:</b> {client.expiryOfLL ? client.expiryOfLL.split("T")[0] : "-"}</p>
          <p><b>Main Test Date:</b> {client.mainTestDate ? client.mainTestDate.split("T")[0] : "-"}</p>
        </div>

        {client.photo && (
          <div style={styles.photoContainer}>
            <img
             src={`https://drivingschool-10em.onrender.com/${client.photo}`}

              alt="Client"
              style={styles.photo}
            />
          </div>
        )}

        <button
          style={styles.logoutBtn}
          onClick={() => {
            localStorage.removeItem("clientToken");
            localStorage.removeItem("clientId");
            window.location.href = "/";
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #dbeafe, #e0f2fe, #f1f5f9)",
    fontFamily: "'Poppins', sans-serif",
  },
  card: {
    background: "#fff",
    borderRadius: "16px",
    padding: "30px 40px",
    width: "90%",
    maxWidth: "500px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.15)",
    textAlign: "center",
  },
  title: { fontSize: "1.8rem", fontWeight: "600", marginBottom: "10px" },
  subtitle: { color: "#555", marginBottom: "20px" },
  infoBox: {
    textAlign: "left",
    lineHeight: "1.7",
    fontSize: "1rem",
    marginBottom: "20px",
  },
  photoContainer: {
    textAlign: "center",
    marginBottom: "20px",
  },
  photo: {
    width: "120px",
    height: "120px",
    borderRadius: "50%",
    objectFit: "cover",
    border: "3px solid #3b82f6",
  },
  logoutBtn: {
    background: "linear-gradient(90deg,#ef4444,#b91c1c)",
    color: "#fff",
    border: "none",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "600",
  },
  loading: {
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "#f9fafb",
  },
};

export default ClientDashboard;
