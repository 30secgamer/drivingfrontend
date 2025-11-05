import React, { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import Home from "./components/Home";
import ClientLogin from "./components/ClientLogin";
import ClientProfileView from "./components/ClientProfileView";


import AdminLogin from "./components/AdminLogin";
import AdminDashboard from "./components/AdminDashboard";
import ClientForm from "./components/ClientForm";
import ClientList from "./components/ClientList";
import ClientDetails from "./components/ClientDetails";

function App() {
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  const [clientAuthenticated, setClientAuthenticated] = useState(false);
  const [clientId, setClientId] = useState(null);

  // 🔒 Check for tokens when the app loads
  useEffect(() => {
    const adminToken = localStorage.getItem("adminToken");
    const clientToken = localStorage.getItem("clientToken");
    const savedClientId = localStorage.getItem("clientId");

    if (adminToken) setAdminAuthenticated(true);
    if (clientToken && savedClientId) {
      setClientAuthenticated(true);
      setClientId(savedClientId);
    }
  }, []);

  // ✅ Admin Auth Handlers
  const handleAdminLogin = () => {
    localStorage.setItem("adminToken", "sampleAdminToken");
    setAdminAuthenticated(true);
  };

  const handleAdminLogout = () => {
    localStorage.removeItem("adminToken");
    setAdminAuthenticated(false);
  };

  // ✅ Client Auth Handlers
  const handleClientLogin = (id) => {
    localStorage.setItem("clientToken", "sampleClientToken");
    localStorage.setItem("clientId", id);
    setClientAuthenticated(true);
    setClientId(id);
  };

  const handleClientLogout = () => {
    localStorage.removeItem("clientToken");
    localStorage.removeItem("clientId");
    setClientAuthenticated(false);
    setClientId(null);
  };

  // ✅ Protected Route for Admin
  const AdminProtectedRoute = ({ children }) => {
    return adminAuthenticated ? children : <Navigate to="/admin-login" replace />;
  };

  // ✅ Protected Route for Client
  const ClientProtectedRoute = ({ children }) => {
    return clientAuthenticated ? children : <Navigate to="/client-login" replace />;
  };

  return (
    <Router>
      <Routes>
        {/* 🏠 Home Page */}
        <Route path="/" element={<Home />} />

        {/* 👨‍💼 Admin Routes */}
        <Route
          path="/admin-login"
          element={
            adminAuthenticated ? (
              <Navigate to="/admin" replace />
            ) : (
              <AdminLogin onLogin={handleAdminLogin} />
            )
          }
        />
        <Route
          path="/admin"
          element={
            <AdminProtectedRoute>
              <AdminDashboard onLogout={handleAdminLogout} />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/clients"
          element={
            <AdminProtectedRoute>
              <ClientList />
            </AdminProtectedRoute>
          }
        />
        <Route
          path="/client-form/:id"
          element={
            <AdminProtectedRoute>
              <ClientForm />
            </AdminProtectedRoute>
          }
        />

        {/* 👤 Client Routes */}
       <Route
  path="/client-login"
  element={<ClientLogin onLogin={handleClientLogin} />}
/>
<Route
  path="/clients/:id"
  element={
    <AdminProtectedRoute>
      <ClientDetails />
    </AdminProtectedRoute>
  }
/>

       <Route
  path="/client/:id"
  element={
    <ClientProtectedRoute>
      <ClientProfileView clientId={clientId} onLogout={handleClientLogout} />
    </ClientProtectedRoute>
  }
/>


        {/* 🌐 Fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

console.log({ Home, ClientLogin, ClientDetails, AdminLogin, AdminDashboard, ClientForm, ClientList });


export default App;
