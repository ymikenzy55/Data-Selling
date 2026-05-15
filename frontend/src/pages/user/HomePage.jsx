import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaPhone, FaEnvelope } from 'react-icons/fa';
import api from '../../config/api';
import toast from 'react-hot-toast';
import './HomePage.css';

const HomePage = () => {
  const navigate = useNavigate();
  const [networks, setNetworks] = useState([
    { name: 'MTN', color: '#FFCC00', bgColor: '#FFF9E6' },
    { name: 'Telecel', color: '#E30613', bgColor: '#FFE6E8' },
    { name: 'AirtelTigo', color: '#1e3a8a', bgColor: '#E6EBF5' }
  ]);

  const handleNetworkClick = (networkName) => {
    navigate(`/bundles/${networkName.toLowerCase()}`);
  };

  return (
    <div className="home-page">
      {/* Header */}
      <header className="header">
        <div className="container">
          <div className="header-content">
            <h1 className="logo">First Class Data Bundles</h1>
            <nav className="nav">
              <a href="#home" className="nav-link">Home</a>
              <a href="#contact" className="nav-link">Contact</a>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <h2 className="hero-title">Affordable Data Bundle</h2>
          <p className="hero-subtitle">
            <FaPhone className="icon" />
            Buy Affordable Data Bundle on MTN and AirtelTigo (AT) • Recipient number shouldn't owe Airtime • Doesn't work for Turbonet SIM
          </p>

          {/* Network Cards */}
          <div className="network-grid">
            {/* Airtime Card */}
            <div 
              className="network-card airtime-card"
              onClick={() => toast.info('Select a specific network below')}
            >
              <div className="airtime-logos">
                <div className="logo-circle airtel">
                  <span>airtel</span>
                </div>
                <div className="logo-circle mtn">
                  <span>MTN</span>
                </div>
                <div className="logo-circle telecel">
                  <span>telecel</span>
                </div>
              </div>
              <p className="network-name">Airtime</p>
            </div>

            {/* MTN Card */}
            <div 
              className="network-card mtn-card"
              onClick={() => handleNetworkClick('MTN')}
            >
              <div className="network-logo">
                <div className="mtn-logo">
                  <span className="mtn-text">MTN</span>
                </div>
              </div>
              <p className="network-name">MTN</p>
            </div>

            {/* AirtelTigo Card */}
            <div 
              className="network-card airteltigo-card"
              onClick={() => handleNetworkClick('AirtelTigo')}
            >
              <div className="network-logo airteltigo-logo">
                <span className="airteltigo-text">airteltigo</span>
                <span className="airteltigo-tagline">life is simple</span>
              </div>
              <p className="network-name">AirtelTigo iShare</p>
            </div>
          </div>

          {/* Additional Info Cards */}
          <div className="info-cards">
            <div className="info-card blue-card">
              <span className="info-icon">📱</span>
              <p className="info-text">airteltigo is now</p>
            </div>
            <div className="info-card dark-card">
              <span className="info-icon">⭐</span>
              <p className="info-text">Telecel</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer" id="contact">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h3>First Class Data Bundles</h3>
              <p>Your trusted data reseller in Ghana</p>
            </div>
            <div className="footer-section">
              <h4>Contact Us</h4>
              <p><FaPhone /> +233 XX XXX XXXX</p>
              <p><FaEnvelope /> info@firstclassdata.com</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2024 First Class Data Bundles. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
