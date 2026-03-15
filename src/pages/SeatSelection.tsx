import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import './SeatSelection.css';

const SeatSelection: React.FC = () => {
  const { busId } = useParams();
  const navigate = useNavigate();
  const [selectedSeats, setSelectedSeats] = useState<number[]>([]);

  // Dummy logic: Seats 5, 8, 12 are booked
  const totalSeats = 40;
  const bookedSeats = [5, 8, 12, 18, 22];
  const seatPrice = 850;

  const handleSeatClick = (seatNumber: number) => {
    if (bookedSeats.includes(seatNumber)) return;

    if (selectedSeats.includes(seatNumber)) {
      setSelectedSeats(selectedSeats.filter(s => s !== seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, seatNumber]);
    }
  };

  const handleProceed = () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
      return;
    }
    const bookingId = Math.random().toString(36).substr(2, 9);
    // Passing simple state or just using random id for demo
    navigate(`/payment/${bookingId}`, { 
      state: { seats: selectedSeats, totalAmount: selectedSeats.length * seatPrice } 
    });
  };

  const renderSeats = () => {
    let seatsUI = [];
    for (let i = 1; i <= totalSeats; i++) {
      let statusClass = "available";
      if (bookedSeats.includes(i)) statusClass = "booked";
      if (selectedSeats.includes(i)) statusClass = "selected";

      seatsUI.push(
        <div 
          key={i} 
          className={`seat ${statusClass}`}
          onClick={() => handleSeatClick(i)}
        >
          {i}
        </div>
      );
    }
    return seatsUI;
  };

  return (
    <div className="container seat-container pt-8 pb-8" style={{ padding: '2rem 1rem' }}>
      <h2 style={{ marginBottom: '0.5rem', textAlign: 'center' }}>Select Your Seats</h2>
      <p style={{ textAlign: 'center', color: 'var(--text-light)', marginBottom: '1.5rem' }}>Bus Reference: {busId}</p>
      
      <div className="seat-layout-wrapper">
        <div className="bus-front text-center mb-4">Driver's Side</div>
        <div className="seat-grid">
          {renderSeats()}
        </div>
      </div>

      <div className="seat-legend text-center mt-8">
        <span className="legend-item"><div className="seat available legend-box"></div> Available</span>
        <span className="legend-item"><div className="seat selected legend-box"></div> Selected</span>
        <span className="legend-item"><div className="seat booked legend-box"></div> Booked</span>
      </div>

      <div className="booking-summary mt-8 text-center card">
        <h3 style={{ marginBottom: '1rem' }}>Summary</h3>
        <p style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>Selected Seats: <strong>{selectedSeats.length > 0 ? selectedSeats.join(', ') : 'None'}</strong></p>
        <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Total Amount: <strong>₹{selectedSeats.length * seatPrice}</strong></p>
        
        <button 
          className="btn-primary" 
          onClick={handleProceed}
          disabled={selectedSeats.length === 0}
          style={{ opacity: selectedSeats.length === 0 ? 0.6 : 1 }}
        >
          Proceed to Payment
        </button>
      </div>
    </div>
  );
};

export default SeatSelection;
