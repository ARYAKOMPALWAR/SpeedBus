import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, Bus, User } from 'lucide-react';
import './Home.css';

const Home: React.FC = () => {
  const navigate = useNavigate();
  const [source, setSource] = useState('');
  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');
  const [isWomenOnly, setIsWomenOnly] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if(source && destination && date) {
      navigate(`/search?source=${source}&destination=${destination}&date=${date}&womenBooking=${isWomenOnly}`);
    } else {
      alert('Please fill all fields');
    }
  };

  return (
    <div className="home-container">
      <div className="hero-section">
        <div className="hero-overlay"></div>
        <div className="hero-content">
          <h1 className="hero-title">Book Your Bus Tickets <br/><span className="highlight">Faster & Easier</span></h1>
          <p className="hero-subtitle">Travel comfortably with Speed Bus. Explore over 500+ destinations safely.</p>
          
          <div className="search-card">
            <form className="search-form" onSubmit={handleSearch}>
              <div className="form-group">
                <label><MapPin size={18} /> From</label>
                <input 
                  type="text" 
                  placeholder="Leaving from" 
                  value={source} 
                  onChange={(e) => setSource(e.target.value)}
                  required 
                />
              </div>
              
              <div className="divider"></div>

              <div className="form-group">
                <label><MapPin size={18} /> To</label>
                <input 
                  type="text" 
                  placeholder="Going to" 
                  value={destination} 
                  onChange={(e) => setDestination(e.target.value)}
                  required 
                />
              </div>

              <div className="divider"></div>

              <div className="form-group">
                <label><Calendar size={18} /> Date of Journey</label>
                <input 
                  type="date" 
                  value={date} 
                  onChange={(e) => setDate(e.target.value)}
                  required 
                />
              </div>
              
              <div className="women-booking-toggle">
                <div className="wbt-left">
                  <div className="wbt-icon">
                    <User size={18} color="#db2777" />
                  </div>
                  <div className="wbt-text">
                    <h4>Booking for women</h4>
                    <a href="#know-more" onClick={(e) => e.preventDefault()}>Know more</a>
                  </div>
                </div>
                <button 
                  type="button"
                  className={`toggle-switch ${isWomenOnly ? 'active' : ''}`}
                  onClick={() => setIsWomenOnly(!isWomenOnly)}
                >
                  <div className="toggle-thumb"></div>
                </button>
              </div>

              <button type="submit" className="btn-primary search-btn">
                <Search size={20} /> Search Buses
              </button>
            </form>
          </div>
        </div>
      </div>
      
      {/* Features Section */}
      <div className="features-section container">
        <h2 className="text-center mb-8" style={{fontSize: '2rem', marginTop: '4rem'}}>Why Choose Speed Bus?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feat-icon"><Bus size={32} color="var(--primary-color)" /></div>
            <h3>500+ Luxury Buses</h3>
            <p>Travel in modern, comfortable buses with top-tier amenities.</p>
          </div>
          <div className="feature-card">
            <div className="feat-icon" style={{background: 'rgba(249, 115, 22, 0.1)'}}><span style={{color: 'var(--secondary-color)', fontWeight: 'bold', fontSize: '1.5rem'}}>₹</span></div>
            <h3>Lowest Price Guaranteed</h3>
            <p>We offer the best prices to ensure affordable travel for everyone.</p>
          </div>
          <div className="feature-card">
            <div className="feat-icon"><Calendar size={32} color="var(--primary-color)" /></div>
            <h3>Easy Cancellations</h3>
            <p>Plans changed? Cancel your ticket easily and get quick refunds.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
