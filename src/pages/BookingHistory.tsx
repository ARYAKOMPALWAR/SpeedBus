import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, CheckCircle, XCircle } from 'lucide-react';

const BookingHistory: React.FC = () => {
  const mockBookings = [
    { id: 'TKT-10928', bus: 'Speed Xpress', route: 'Mumbai → Pune', date: 'Oct 24, 2024', status: 'Upcoming', seats: '14, 15', amount: 1700 },
    { id: 'TKT-08311', bus: 'Zolobus Premium', route: 'Goa → Mumbai', date: 'Sep 12, 2024', status: 'Completed', seats: '3, 4', amount: 3200 },
    { id: 'TKT-07521', bus: 'RedLine Travels', route: 'Pune → Nashik', date: 'Aug 05, 2024', status: 'Cancelled', seats: '10', amount: 450 },
  ];

  return (
    <div className="container" style={{ padding: '2rem 1rem', maxWidth: '900px' }}>
      <h2 style={{ marginBottom: '2rem', fontSize: '2rem' }}>My Bookings</h2>
      
      <div style={{ display: 'grid', gap: '1.5rem' }}>
        {mockBookings.map(booking => (
          <div key={booking.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.5rem' }}>
            <div style={{ flex: 1, minWidth: '250px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <span style={{ fontWeight: 'bold', color: 'var(--text-dark)' }}>{booking.id}</span>
                <span style={{ 
                  fontSize: '0.8rem', 
                  padding: '2px 8px', 
                  borderRadius: '12px', 
                  backgroundColor: booking.status === 'Upcoming' ? 'rgba(37, 99, 235, 0.1)' : booking.status === 'Completed' ? 'rgba(34, 197, 94, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                  color: booking.status === 'Upcoming' ? 'var(--primary-color)' : booking.status === 'Completed' ? 'var(--success)' : 'var(--error)'
                 }}>
                  {booking.status === 'Upcoming' && <Clock size={12} style={{ display: 'inline', marginRight: '4px' }} />}
                  {booking.status === 'Completed' && <CheckCircle size={12} style={{ display: 'inline', marginRight: '4px' }} />}
                  {booking.status === 'Cancelled' && <XCircle size={12} style={{ display: 'inline', marginRight: '4px' }} />}
                  {booking.status}
                </span>
              </div>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{booking.route}</h3>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>{booking.bus} | {booking.date} | Seats: {booking.seats}</p>
            </div>
            <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', gap: '0.5rem', alignItems: 'flex-end' }}>
              <p style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>₹{booking.amount}</p>
              {booking.status === 'Upcoming' ? (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <Link to={`/ticket/${booking.id}`} className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem' }}>View Ticket</Link>
                  <button className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem', backgroundColor: 'var(--white)', color: 'var(--error)', border: '1px solid var(--error)' }}>Cancel</button>
                </div>
              ) : booking.status === 'Completed' ? (
                 <Link to={`/ticket/${booking.id}`} className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem', backgroundColor: 'var(--white)', color: 'var(--primary-color)', border: '1px solid var(--primary-color)' }}>View Ticket</Link>
              ) : null}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookingHistory;
