import React from 'react';
import { useLocation, Link } from 'react-router-dom';

const SearchBuses: React.FC = () => {
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const source = searchParams.get('source') || 'Mumbai';
  const destination = searchParams.get('destination') || 'Pune';
  const date = searchParams.get('date') || new Date().toISOString().split('T')[0];

  const dummyBuses = [
    { id: 'b1', name: 'Speed Xpress', type: 'A/C Sleeper', departure: '22:00', arrival: '04:30', price: 850, availableSeats: 12 },
    { id: 'b2', name: 'RedLine Travels', type: 'Non A/C Seater', departure: '08:00', arrival: '13:00', price: 450, availableSeats: 5 },
    { id: 'b3', name: 'Zolobus Premium', type: 'Volvo Multi-Axle', departure: '23:30', arrival: '05:00', price: 1200, availableSeats: 20 },
  ];

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <h2 style={{ marginBottom: '1.5rem' }}>Buses from {source} to {destination}</h2>
      <p style={{ marginBottom: '2rem', color: 'var(--text-light)' }}>Journey Date: {date}</p>
      
      <div style={{ display: 'grid', gap: '1.5rem' }}>
        {dummyBuses.map(bus => (
          <div key={bus.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
            <div>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--primary-color)' }}>{bus.name}</h3>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>{bus.type}</p>
              <div style={{ display: 'flex', gap: '1rem', marginTop: '0.5rem', fontWeight: '500' }}>
                <span>{bus.departure} - {bus.arrival}</span>
                <span style={{ color: 'var(--success)' }}>{bus.availableSeats} seats left</span>
              </div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem', color: 'var(--text-dark)' }}>₹{bus.price}</h2>
              <Link to={`/seat-selection/${bus.id}`} className="btn-primary" style={{ display: 'inline-block' }}>Select Seats</Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default SearchBuses;
