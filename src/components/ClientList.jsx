import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUserAlt, FaPhoneAlt, FaIdCard, FaSearch } from "react-icons/fa";

const ClientList = () => {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    fetch("https://drivingschool-10em.onrender.com/api/client")

      .then((res) => res.json())
      .then((data) => {
        setClients(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching clients:", err);
        setLoading(false);
      });
  }, []);

  const filteredClients = clients.filter((client) => {
    const nameMatch = client.firstName?.toLowerCase().includes(searchTerm.toLowerCase());
    const appNoMatch = client.applicationNo?.toLowerCase().includes(searchTerm.toLowerCase());
    return nameMatch || appNoMatch;
  });

  return (
    <div className="client-wrapper">
      <div className="client-header">
        <h1 className="client-title">Client Directory</h1>
        <p className="client-subtext">View and manage all registered clients</p>
      </div>

      {/* 🔍 Search Bar */}
      <div className="search-bar">
        <FaSearch className="search-icon" />
        <input
          type="text"
          placeholder="Search by name or application no..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="loader-section">
          <div className="spinner"></div>
          <p>Loading clients...</p>
        </div>
      ) : filteredClients.length === 0 ? (
        <p className="empty-text">No matching clients found.</p>
      ) : (
        <div className="client-grid">
          {filteredClients.map((client, index) => (
            <div
              key={client._id}
              className="client-card"
              style={{ animationDelay: `${index * 0.07}s` }}
              onClick={() => {
                const isAdmin = localStorage.getItem("adminToken");
                if (isAdmin) {
                  navigate(`/clients/${client._id}`);
                } else {
                  navigate(`/client/${client._id}`);
                }
              }}
            >
           <img
  src={
    client.photo
      ? client.photo  // Cloudinary already returns a full HTTPS URL
      : "https://via.placeholder.com/250x160?text=No+Photo"
  }
  alt={client.firstName}
  className="client-img"
/>

              <div className="client-info">
                <h3><FaUserAlt /> {client.firstName || "Unnamed Client"}</h3>
                <p><FaPhoneAlt /> {client.phone || "No phone"}</p>
                <p><FaIdCard /> App No: {client.applicationNo || "N/A"}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <style>{`
        /* ==== Layout ==== */
        .client-wrapper {
          min-height: 100vh;
          padding: 60px 20px;
          background: linear-gradient(135deg, #f9fafb, #e3f2fd, #e0f7fa);
          display: flex;
          flex-direction: column;
          align-items: center;
          font-family: 'Poppins', sans-serif;
        }

        .client-header {
          text-align: center;
          margin-bottom: 25px;
        }

        .client-title {
          font-size: 2.2rem;
          font-weight: 700;
          color: #0f172a;
        }

        .client-subtext {
          font-size: 1rem;
          color: #475569;
          margin-top: 6px;
        }

        /* ==== Search ==== */
        .search-bar {
          position: relative;
          width: 100%;
          max-width: 480px;
          margin-bottom: 30px;
        }

        .search-bar input {
          width: 100%;
          padding: 12px 45px;
          border-radius: 12px;
          border: 2px solid #cbd5e1;
          background: #ffffff;
          font-size: 1rem;
          color: #0f172a;
          outline: none;
          transition: all 0.3s ease;
        }

        .search-bar input:focus {
          border-color: #2563eb;
          box-shadow: 0 0 10px rgba(37, 99, 235, 0.2);
        }

        .search-icon {
          position: absolute;
          top: 50%;
          left: 15px;
          transform: translateY(-50%);
          color: #64748b;
          font-size: 1.1rem;
        }

        /* ==== Cards ==== */
        .client-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
          gap: 20px;
          width: 100%;
          max-width: 1100px;
        }

        .client-card {
          background: #fff;
          border-radius: 18px;
          box-shadow: 0 6px 20px rgba(0,0,0,0.1);
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s ease;
          animation: popUp 0.6s ease-out both;
        }

        .client-card:active {
          transform: scale(0.97);
        }

        .client-card:hover {
          transform: translateY(-8px);
          box-shadow: 0 10px 25px rgba(0,0,0,0.15);
        }

        .client-img {
          width: 100%;
          height: 180px;
          object-fit: cover;
        }

        .client-info {
          padding: 14px 10px 20px;
          text-align: center;
        }

        .client-info h3 {
          font-size: 1.1rem;
          font-weight: 600;
          color: #0f172a;
          margin: 8px 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        .client-info p {
          font-size: 0.92rem;
          color: #475569;
          margin: 4px 0;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 6px;
        }

        /* ==== Loader ==== */
        .loader-section {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 60vh;
          color: #334155;
        }

        .spinner {
          width: 45px;
          height: 45px;
          border: 4px solid #cbd5e1;
          border-top: 4px solid #2563eb;
          border-radius: 50%;
          animation: spin 1s linear infinite;
        }

        .empty-text {
          color: #64748b;
          font-size: 1rem;
          margin-top: 30px;
        }

        /* ==== Animations ==== */
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }

        @keyframes popUp {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        /* ==== Responsive ==== */
        @media (max-width: 768px) {
          .client-wrapper {
            padding: 30px 15px;
          }

          .client-title {
            font-size: 1.7rem;
          }

          .client-subtext {
            font-size: 0.9rem;
          }

          .client-img {
            height: 160px;
          }

          .client-info h3 {
            font-size: 1rem;
          }

          .client-info p {
            font-size: 0.85rem;
          }

          .search-bar input {
            font-size: 0.9rem;
          }
        }

        @media (max-width: 480px) {
          .client-title {
            font-size: 1.5rem;
          }

          .client-grid {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </div>
  );
};

export default ClientList;
