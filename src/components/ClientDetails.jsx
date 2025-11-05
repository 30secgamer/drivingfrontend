import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaTrashAlt, FaEdit, FaArrowLeft, FaMoneyBillWave } from "react-icons/fa";

const ClientDetails = () => {
  const { id } = useParams();
  const [client, setClient] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const [showFeePopup, setShowFeePopup] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    // CURRENT:
fetch(`https://drivingschool-10em.onrender.com/api/client/${id}`)

      .then((res) => res.json())
      .then(setClient)
      .catch((err) => console.error("Error fetching client details:", err));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this client?")) return;
    setDeleting(true);
    try {
     const res = await fetch(`https://drivingschool-10em.onrender.com/api/client/${id}`, { method: "DELETE" });

      if (res.ok) {
        alert("Client deleted successfully!");
        navigate("/clients");
      } else {
        alert("Failed to delete client.");
      }
    } catch (err) {
      console.error("Error deleting client:", err);
      alert("Error deleting client.");
    } finally {
      setDeleting(false);
    }
  };

  if (!client) {
    return <p style={{ textAlign: "center", color: "#475569" }}>Loading client details...</p>;
  }

  const balanceFee = (client.totalFee || 0) - (client.paidFee || 0);
  const balanceClass = (client.totalClasses || 0) - (client.classesAttended || 0);

  return (
    <div className="details-wrapper">
      <div className="details-card fade-in">
        <div className="details-header">
         <img
  src={
    client.photo
      ? client.photo // Cloudinary returns the full HTTPS URL
      : "https://via.placeholder.com/200x200?text=No+Photo"
  }
  alt={client.firstName}
  className="details-img"
/>

          <div className="details-header-text">
            <h2>{client.firstName || "Unnamed Client"}</h2>
            <p>Application No: {client.applicationNo || "N/A"}</p>
          </div>
        </div>

        <div className="details-form">
          <div className="form-group">
            <label>Phone</label>
            <p>{client.phone || "N/A"}</p>
          </div>
          <div className="form-group">
            <label>Relation</label>
            <p>{client.relation || "N/A"}</p>
          </div>
          <div className="form-group">
            <label>Date of Birth</label>
            <p>{client.dob ? new Date(client.dob).toLocaleDateString() : "N/A"}</p>
          </div>
          <div className="form-group">
            <label>Class of Vehicle</label>
            <p>{client.classOfVehicle || "N/A"}</p>
          </div>
          <div className="form-group">
            <label>Date of Enrolment</label>
            <p>{client.dateOfEnrolment ? new Date(client.dateOfEnrolment).toLocaleDateString() : "N/A"}</p>
          </div>
          <div className="form-group">
            <label>Learner’s License No</label>
            <p>{client.learnersLicenseNo || "N/A"}</p>
          </div>
          <div className="form-group">
            <label>Expiry of LL</label>
            <p>{client.expiryOfLL ? new Date(client.expiryOfLL).toLocaleDateString() : "N/A"}</p>
          </div>
          <div className="form-group">
            <label>Main Test Date</label>
            <p>{client.mainTestDate ? new Date(client.mainTestDate).toLocaleDateString() : "N/A"}</p>
          </div>
          <div className="form-group full">
            <label>Permanent Address</label>
            <p>{client.permanentAddress || "N/A"}</p>
          </div>
          <div className="form-group full">
            <label>Temporary Address</label>
            <p>{client.temporaryAddress || "N/A"}</p>
          </div>
        </div>

       {client.licenseFile && (
  <a
    href={client.licenseFile} // Cloudinary direct URL
    target="_blank"
    rel="noreferrer"
    className="license-link"
  >
    📄 View License File
  </a>
)}

        <div className="details-actions">
          <button onClick={() => navigate(`/client-form/${client._id}`)} className="btn edit-btn">
            <FaEdit /> Edit
          </button>
          <button onClick={handleDelete} className="btn delete-btn" disabled={deleting}>
            <FaTrashAlt /> {deleting ? "Deleting..." : "Delete"}
          </button>
          <button onClick={() => setShowFeePopup(true)} className="btn fee-btn">
            <FaMoneyBillWave /> Fee & Class Details
          </button>
          <button onClick={() => navigate("/clients")} className="btn back-btn">
            <FaArrowLeft /> Back
          </button>
        </div>
      </div>

      {/* Fee Details Popup */}
      {showFeePopup && (
        <div className="popup-overlay" onClick={() => setShowFeePopup(false)}>
          <div className="popup-card" onClick={(e) => e.stopPropagation()}>
            <h3>Fee & Class Details</h3>
            <div className="fee-row">
              <span>Total Fee:</span>
              <strong>₹{client.totalFee || 0}</strong>
            </div>
            <div className="fee-row">
              <span>Paid Fee:</span>
              <strong style={{ color: "#16a34a" }}>₹{client.paidFee || 0}</strong>
            </div>
            <div className="fee-row">
              <span>Balance Fee:</span>
              <strong style={{ color: "#dc2626" }}>₹{balanceFee}</strong>
            </div>
            <hr style={{ margin: "15px 0", borderColor: "#e2e8f0" }} />
            <div className="fee-row">
              <span>Total Classes:</span>
              <strong>{client.totalClasses || 0}</strong>
            </div>
            <div className="fee-row">
              <span>Classes Attended:</span>
              <strong style={{ color: "#16a34a" }}>{client.classesAttended || 0}</strong>
            </div>
            <div className="fee-row">
              <span>Remaining Classes:</span>
              <strong style={{ color: "#dc2626" }}>{balanceClass}</strong>
            </div>

            <button className="close-popup" onClick={() => setShowFeePopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}

      <style>{`
        .details-wrapper {
          background: #f8fafc;
          min-height: 100vh;
          display: flex;
          justify-content: center;
          align-items: center;
          padding: 40px 20px;
          font-family: 'Poppins', sans-serif;
        }

        .details-card {
          background: #ffffff;
          border-radius: 20px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.1);
          width: 95%;
          max-width: 800px;
          padding: 40px;
          animation: popUp 0.5s ease-in-out;
        }

        .details-header {
          display: flex;
          align-items: center;
          gap: 20px;
          border-bottom: 2px solid #e2e8f0;
          padding-bottom: 20px;
          margin-bottom: 30px;
        }

        .details-img {
          width: 120px;
          height: 120px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #3b82f6;
        }

        .details-header-text h2 {
          font-size: 1.8rem;
          margin: 0;
          color: #0f172a;
        }
        .details-header-text p {
          margin: 5px 0;
          color: #475569;
          font-weight: 500;
        }

        .details-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px 25px;
          margin-bottom: 25px;
        }

        .form-group label {
          font-weight: 600;
          color: #334155;
        }
        .form-group p {
          background: #f1f5f9;
          padding: 10px 12px;
          border-radius: 8px;
          margin-top: 4px;
          color: #0f172a;
        }

        .license-link {
          display: inline-block;
          margin-bottom: 25px;
          font-weight: 600;
          color: #2563eb;
          text-decoration: none;
        }

        .details-actions {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          justify-content: center;
        }

        .btn {
          border: none;
          border-radius: 8px;
          padding: 10px 18px;
          cursor: pointer;
          display: flex;
          align-items: center;
          gap: 6px;
          font-weight: 600;
          transition: 0.25s;
        }

        .edit-btn {
          background: linear-gradient(90deg,#3b82f6,#2563eb);
          color: #fff;
        }
        .delete-btn {
          background: linear-gradient(90deg,#ef4444,#dc2626);
          color:#fff;
        }
        .back-btn {
          background: linear-gradient(90deg,#6b7280,#4b5563);
          color:#fff;
        }
        .fee-btn {
          background: linear-gradient(90deg,#10b981,#059669);
          color:#fff;
        }

        .btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 15px rgba(0,0,0,0.15);
        }

        .popup-overlay {
          position: fixed;
          top: 0; left: 0;
          width: 100%;
          height: 100%;
          background: rgba(0,0,0,0.4);
          display: flex;
          justify-content: center;
          align-items: center;
          z-index: 1000;
        }

        .popup-card {
          background: white;
          border-radius: 16px;
          padding: 30px 40px;
          box-shadow: 0 10px 30px rgba(0,0,0,0.2);
          width: 340px;
          text-align: center;
          animation: slideUp 0.3s ease-out;
        }

        .fee-row {
          display: flex;
          justify-content: space-between;
          padding: 10px 0;
          border-bottom: 1px solid #e2e8f0;
          font-size: 1rem;
        }

        .close-popup {
          margin-top: 20px;
          padding: 10px 20px;
          background: #2563eb;
          color: white;
          border: none;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 600;
        }

        @keyframes popUp {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }

        @keyframes slideUp {
          from { transform: translateY(40px); opacity: 0; }
          to { transform: translateY(0); opacity: 1; }
        }
      `}</style>
    </div>
  );
};

export default ClientDetails;
