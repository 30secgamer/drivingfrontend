import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaSignOutAlt, FaMoneyBillWave } from "react-icons/fa";

const ClientProfileView = ({ onLogout }) => {
  const { id } = useParams();
  const [client, setClient] = useState(null);
  const [showFeePopup, setShowFeePopup] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`https://drivingschool-10em.onrender.com/api/client/${id}`)
      .then((res) => res.json())
      .then(setClient)
      .catch((err) => console.error("Error fetching client profile:", err));
  }, [id]);

  if (!client) {
    return <p style={{ textAlign: "center", color: "#475569" }}>Loading profile...</p>;
  }

  const balanceFee = (client.totalFee || 0) - (client.paidFee || 0);
  const balanceClass = (client.totalClasses || 0) - (client.classesAttended || 0);

  return (
    <div className="profile-wrapper">
      <div className="profile-card">
        <div className="profile-header">
       <img
  src={
    client.photo
      ? client.photo // Cloudinary gives full HTTPS link
      : "https://via.placeholder.com/200x200?text=No+Photo"
  }
  alt={client.firstName}
  className="profile-img"
/>

          <div className="profile-header-text">
            <h2>{client.firstName || "Unnamed Client"}</h2>
            <p>Application No: {client.applicationNo || "N/A"}</p>
          </div>
        </div>

        <div className="profile-grid">
          <div className="form-group"><label>Mobile</label><p>{client.mobile || "N/A"}</p></div>
          <div className="form-group"><label>Phone</label><p>{client.phone || "N/A"}</p></div>
          <div className="form-group"><label>Relation</label><p>{client.relation || "N/A"}</p></div>
          <div className="form-group"><label>Date of Birth</label><p>{client.dob ? new Date(client.dob).toLocaleDateString() : "N/A"}</p></div>
          <div className="form-group"><label>Class of Vehicle</label><p>{client.classOfVehicle || "N/A"}</p></div>
          <div className="form-group"><label>Date of Enrolment</label><p>{client.dateOfEnrolment ? new Date(client.dateOfEnrolment).toLocaleDateString() : "N/A"}</p></div>
          <div className="form-group"><label>Learner’s License No</label><p>{client.learnersLicenseNo || "N/A"}</p></div>
          <div className="form-group"><label>Expiry of LL</label><p>{client.expiryOfLL ? new Date(client.expiryOfLL).toLocaleDateString() : "N/A"}</p></div>
          <div className="form-group"><label>Main Test Date</label><p>{client.mainTestDate ? new Date(client.mainTestDate).toLocaleDateString() : "N/A"}</p></div>

          <div className="form-group full"><label>Permanent Address</label><p>{client.permanentAddress || "N/A"}</p></div>
          <div className="form-group full"><label>Temporary Address</label><p>{client.temporaryAddress || "N/A"}</p></div>
        </div>

{client.licenseFile && (
  <a
    href={`https://drivingschool-10em.onrender.com/${client.licenseFile}`}
    target="_blank"
    rel="noreferrer"
    className="license-link"
  >
    📄 View License File
  </a>
)}




        <div className="profile-actions">
          <button onClick={() => setShowFeePopup(true)} className="btn fee-btn">
            <FaMoneyBillWave /> Fee & Classes
          </button>
          <button onClick={() => navigate("/")} className="btn back-btn">
            <FaArrowLeft /> Back
          </button>
          <button
            onClick={() => {
              if (onLogout) onLogout();
              navigate("/");
            }}
            className="btn logout-btn"
          >
            <FaSignOutAlt /> Logout
          </button>
        </div>
      </div>

      {showFeePopup && (
        <div className="popup-overlay" onClick={() => setShowFeePopup(false)}>
          <div className="popup-card" onClick={(e) => e.stopPropagation()}>
            <h3>Fee & Class Details</h3>
            <div className="fee-row"><span>Total Fee:</span><strong>₹{client.totalFee || 0}</strong></div>
            <div className="fee-row"><span>Paid Fee:</span><strong style={{ color: "#16a34a" }}>₹{client.paidFee || 0}</strong></div>
            <div className="fee-row"><span>Balance Fee:</span><strong style={{ color: "#dc2626" }}>₹{balanceFee}</strong></div>
            <hr />
            <div className="fee-row"><span>Total Classes:</span><strong>{client.totalClasses || 0}</strong></div>
            <div className="fee-row"><span>Attended:</span><strong style={{ color: "#16a34a" }}>{client.classesAttended || 0}</strong></div>
            <div className="fee-row"><span>Remaining:</span><strong style={{ color: "#dc2626" }}>{balanceClass}</strong></div>

            <button className="close-popup" onClick={() => setShowFeePopup(false)}>Close</button>
          </div>
        </div>
      )}

      <style>{`
        .profile-wrapper {
          background: linear-gradient(135deg, #e0f2fe, #e0f7fa);
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 30px 10px;
          font-family: 'Poppins', sans-serif;
        }

        .profile-card {
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 8px 20px rgba(0,0,0,0.1);
          width: 100%;
          max-width: 700px;
          padding: 25px;
          animation: fadeIn 0.5s ease-in-out;
        }

        .profile-header {
          display: flex;
          align-items: center;
          gap: 15px;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 15px;
          margin-bottom: 25px;
        }

        .profile-img {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #3b82f6;
        }

        .profile-header-text h2 {
          margin: 0;
          font-size: 1.5rem;
          color: #0f172a;
        }

        .profile-header-text p {
          color: #475569;
          font-size: 0.95rem;
        }

        .profile-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 15px 20px;
          margin-bottom: 25px;
        }

        .form-group label {
          font-weight: 600;
          color: #334155;
          font-size: 0.9rem;
        }

        .form-group p {
          background: #f1f5f9;
          padding: 9px 10px;
          border-radius: 8px;
          margin-top: 4px;
          font-size: 0.9rem;
          color: #0f172a;
        }

        .form-group.full {
          grid-column: span 2;
        }

        .license-link {
          display: inline-block;
          margin-bottom: 20px;
          font-weight: 600;
          color: #2563eb;
          text-decoration: none;
        }

        .profile-actions {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 10px;
        }

        .btn {
          border: none;
          border-radius: 8px;
          padding: 10px 16px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 5px;
          font-weight: 600;
          transition: 0.25s;
          font-size: 0.9rem;
        }

        .fee-btn { background: linear-gradient(90deg,#10b981,#059669); color:#fff; }
        .back-btn { background: linear-gradient(90deg,#6b7280,#4b5563); color:#fff; }
        .logout-btn { background: linear-gradient(90deg,#f97316,#ea580c); color:#fff; }

        .btn:hover { transform: translateY(-2px); box-shadow: 0 5px 12px rgba(0,0,0,0.15); }

        .popup-overlay {
          position: fixed;
          top: 0; left: 0;
          width: 100%; height: 100%;
          background: rgba(0,0,0,0.4);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
          padding: 15px;
        }

        .popup-card {
          background: white;
          border-radius: 16px;
          padding: 25px;
          box-shadow: 0 10px 25px rgba(0,0,0,0.2);
          width: 100%;
          max-width: 340px;
          text-align: center;
          animation: slideUp 0.3s ease-out;
        }

        .popup-card h3 {
          font-size: 1.3rem;
          margin-bottom: 15px;
          color: #0f172a;
        }

        .fee-row {
          display: flex;
          justify-content: space-between;
          padding: 8px 0;
          border-bottom: 1px solid #e2e8f0;
          font-size: 0.95rem;
        }

        .close-popup {
          margin-top: 15px;
          padding: 10px 18px;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }

        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }

        /* ✅ MOBILE OPTIMIZATION */
        @media (max-width: 700px) {
          .profile-card {
            padding: 20px;
          }
          .profile-header {
            flex-direction: column;
            text-align: center;
          }
          .profile-img {
            width: 90px;
            height: 90px;
          }
          .profile-header-text h2 {
            font-size: 1.3rem;
          }
          .profile-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }
          .form-group p {
            font-size: 0.85rem;
          }
          .popup-card {
            width: 90%;
            padding: 20px;
          }
        }
      `}</style>
    </div>
  );
};

export default ClientProfileView;
