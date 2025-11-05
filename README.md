# Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify)
import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaTrashAlt, FaEdit, FaArrowLeft } from "react-icons/fa";

const ClientDetails = () => {
  const { id } = useParams();
  const [client, setClient] = useState(null);
  const [deleting, setDeleting] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`http://localhost:5000/api/client/${id}`)
      .then((res) => res.json())
      .then(setClient)
      .catch((err) => console.error("Error fetching client details:", err));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this client?")) return;
    setDeleting(true);
    try {
      const res = await fetch(`http://localhost:5000/api/client/${id}`, { method: "DELETE" });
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

  return (
    <div className="details-wrapper">
      <div className="details-card fade-in">
        <div className="details-header">
          <img
            src={
              client.photo
                ? `http://localhost:5000/uploads/${client.photo}`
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
            href={`http://localhost:5000/uploads/${client.licenseFile}`}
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
          <button onClick={() => navigate("/clients")} className="btn back-btn">
            <FaArrowLeft /> Back
          </button>
        </div>
      </div>

      <style>{`
        /* Layout */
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

        /* Form style layout */
        .details-form {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 18px 25px;
          margin-bottom: 25px;
        }

        .form-group label {
          font-weight: 600;
          color: #334155;
          font-size: 0.95rem;
        }

        .form-group p {
          background: #f1f5f9;
          padding: 10px 12px;
          border-radius: 8px;
          margin-top: 4px;
          color: #0f172a;
          font-size: 0.95rem;
        }

        .form-group.full {
          grid-column: span 2;
        }

        /* License link */
        .license-link {
          display: inline-block;
          margin-bottom: 25px;
          font-weight: 600;
          color: #2563eb;
          text-decoration: none;
          transition: 0.3s;
        }
        .license-link:hover {
          text-decoration: underline;
        }

        /* Buttons */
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
        .edit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 15px rgba(59,130,246,0.4);
        }

        .delete-btn {
          background: linear-gradient(90deg,#ef4444,#dc2626);
          color:#fff;
        }
        .delete-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 15px rgba(239,68,68,0.5);
        }

        .back-btn {
          background: linear-gradient(90deg,#6b7280,#4b5563);
          color:#fff;
        }
        .back-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 6px 15px rgba(107,114,128,0.5);
        }

        /* Animations */
        @keyframes popUp {
          from { opacity: 0; transform: scale(0.96); }
          to { opacity: 1; transform: scale(1); }
        }

        @media (max-width: 700px) {
          .details-form {
            grid-template-columns: 1fr;
          }
          .details-header {
            flex-direction: column;
            text-align: center;
          }
          .details-img {
            width: 100px;
            height: 100px;
          }
        }
      `}</style>
    </div>
  );
};

export default ClientDetails;
