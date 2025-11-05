import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="home-container">
      {/* 🔝 Navigation Bar */}
      <nav className="navbar">
        <div className="logo" onClick={() => navigate("/")}>
          🚗 Benz Driving School
        </div>

        <div
          className={`menu-toggle ${menuOpen ? "active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </div>

        <ul className={`nav-links ${menuOpen ? "open" : ""}`}>
          <li onClick={() => { navigate("/"); setMenuOpen(false); }}>Home</li>
          <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
          <li><a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a></li>
          <li>
            <button
              onClick={() => { navigate("/client-login"); setMenuOpen(false); }}
              className="nav-login-btn"
            >
              Client Login
            </button>
          </li>
        </ul>
      </nav>

      {/* 🌟 Hero Section */}
      <section className="hero">
        <div className="hero-text">
          <h1>
            Welcome to <span>Benz Driving School</span>
          </h1>
          <p>
            Learn to drive with confidence and skill! Our certified instructors
            and modern training vehicles ensure a safe and effective learning experience.
          </p>
          <button onClick={() => navigate("/client-login")} className="login-btn">
            Client Login
          </button>
        </div>
      </section>

      {/* 🚗 About Section */}
      <section id="about" className="about">
        <h2>About Us</h2>
        <p>
          <strong>Benz Driving School</strong> offers professional training programs
          for both beginners and experienced drivers. We provide manual and automatic car
          training with flexible timings, experienced instructors, and a friendly environment.
        </p>
      </section>

      {/* 📞 Contact Section */}
      <section id="contact" className="contact">
        <h2>Contact Us</h2>
        <div className="contact-info">
          <p><strong>📍 Address:</strong> Benz Motor Driving School, Othukkungal</p>
          <p><strong>📞 Phone:</strong> +91 9447363536</p>
          <p><strong>✉️ Email:</strong> info@benzmdsokl@gmail.com</p>
          <p><strong>🕒 Working Hours:</strong> Mon–Sat, 9:00 AM – 6:00 PM</p>
        </div>
      </section>

      {/* ⚙️ Footer */}
      <footer>
        <p>© {new Date().getFullYear()} Benz Driving School. All Rights Reserved.</p>
      </footer>

      <style>{`
        .home-container {
          font-family: 'Poppins', sans-serif;
          background-color: #f8fafc;
          color: #1e293b;
          overflow-x: hidden;
        }

        /* 🔝 Navbar */
        .navbar {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 15px 10%;
          background: rgba(255,255,255,0.9);
          backdrop-filter: blur(8px);
          box-shadow: 0 2px 10px rgba(0,0,0,0.05);
          position: sticky;
          top: 0;
          z-index: 1000;
        }

        .logo {
          font-size: 1.3rem;
          font-weight: 600;
          color: #2563eb;
          cursor: pointer;
        }

        .nav-links {
          list-style: none;
          display: flex;
          align-items: center;
          gap: 25px;
        }

        .nav-links li, .nav-links a {
          cursor: pointer;
          color: #1e293b;
          text-decoration: none;
          font-size: 1rem;
          transition: color 0.3s ease;
        }

        .nav-links li:hover, .nav-links a:hover {
          color: #2563eb;
        }

        .nav-login-btn {
          background-color: #2563eb;
          color: #fff;
          border: none;
          padding: 9px 22px;
          border-radius: 6px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.3s ease;
        }

        .nav-login-btn:hover {
          background-color: #1d4ed8;
          transform: scale(1.02);
        }

        /* 🍔 Mobile Menu Toggle */
        .menu-toggle {
          display: none;
          flex-direction: column;
          cursor: pointer;
          gap: 5px;
        }

        .menu-toggle span {
          width: 25px;
          height: 3px;
          background-color: #1e293b;
          border-radius: 2px;
          transition: all 0.3s ease;
        }

        .menu-toggle.active span:nth-child(1) {
          transform: rotate(45deg) translateY(8px);
        }
        .menu-toggle.active span:nth-child(2) {
          opacity: 0;
        }
        .menu-toggle.active span:nth-child(3) {
          transform: rotate(-45deg) translateY(-8px);
        }

        /* 📱 Mobile Nav */
        @media (max-width: 900px) {
          .menu-toggle {
            display: flex;
          }

          .nav-links {
            position: fixed;
            top: 60px;
            right: 0;
            width: 70%;
            height: calc(100vh - 60px);
            background: rgba(255,255,255,0.95);
            backdrop-filter: blur(10px);
            flex-direction: column;
            justify-content: start;
            align-items: flex-start;
            padding: 30px 25px;
            transform: translateX(100%);
            transition: transform 0.3s ease-in-out;
            box-shadow: -5px 0 15px rgba(0,0,0,0.1);
          }

          .nav-links.open {
            transform: translateX(0);
          }

          .nav-links li {
            font-size: 1.1rem;
            padding: 12px 0;
            width: 100%;
            border-bottom: 1px solid #e2e8f0;
          }

          .nav-login-btn {
            width: 100%;
            text-align: center;
            margin-top: 20px;
            padding: 10px;
          }
        }

        /* 🌟 Hero Section */
        .hero {
          display: flex;
          align-items: center;
          justify-content: center;
          text-align: center;
          padding: 100px 10%;
          background: linear-gradient(120deg, #e0f2fe 0%, #f8fafc 100%);
        }

        .hero-text h1 {
          font-size: 3rem;
          margin-bottom: 20px;
          color: #0f172a;
        }

        .hero-text h1 span {
          color: #2563eb;
        }

        .hero-text p {
          color: #475569;
          margin-bottom: 30px;
          font-size: 1.1rem;
          line-height: 1.7;
          max-width: 700px;
          margin-left: auto;
          margin-right: auto;
        }

        .login-btn {
          background-color: #2563eb;
          color: white;
          border: none;
          padding: 12px 30px;
          font-size: 1rem;
          border-radius: 8px;
          cursor: pointer;
          font-weight: 500;
          transition: all 0.25s ease;
        }

        .login-btn:hover {
          background-color: #1d4ed8;
          transform: translateY(-2px);
        }

        /* 🚗 About */
        .about {
          text-align: center;
          padding: 80px 10%;
          background: #fff;
        }

        .about h2 {
          font-size: 2rem;
          margin-bottom: 20px;
          color: #0f172a;
        }

        .about p {
          color: #475569;
          max-width: 800px;
          margin: 0 auto;
          line-height: 1.8;
        }

        /* 📞 Contact */
        .contact {
          background: linear-gradient(120deg, #e0e7ff, #f0f9ff);
          text-align: center;
          padding: 80px 10%;
        }

        .contact-info p {
          color: #334155;
          margin: 8px 0;
          font-size: 1.05rem;
        }

        footer {
          background: #1e293b;
          color: #f1f5f9;
          text-align: center;
          padding: 25px 10px;
          font-size: 0.95rem;
        }
      `}</style>
    </div>
  );
};

export default Home;
