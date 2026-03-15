import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';

const Payment: React.FC = () => {
  const { bookingId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [method, setMethod] = useState('');
  
  const totalAmount = location.state?.totalAmount || 850;
  const seats = location.state?.seats || [1];

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!method) {
      alert("Please select a payment method");
      return;
    }
    
    // Simulate payment processing
    setTimeout(() => {
      navigate(`/ticket/${bookingId}`, {
        state: {
          bookingId,
          seats,
          totalAmount,
          method,
          status: 'Confirmed'
        }
      });
    }, 1500);
  };

  return (
    <div className="container" style={{ padding: '2rem 1rem', maxWidth: '600px' }}>
      <div className="card text-center" style={{ marginBottom: '2rem' }}>
        <h2 style={{ marginBottom: '0.5rem' }}>Complete Your Payment</h2>
        <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>Booking ID: {bookingId}</p>
        <h1 style={{ color: 'var(--primary-color)', fontSize: '2.5rem', marginBottom: '1rem' }}>₹{totalAmount}</h1>
        <p>For Seats: {seats.join(', ')}</p>
      </div>

      <div className="card">
        <h3 style={{ marginBottom: '1.5rem' }}>Select Payment Method</h3>
        <form onSubmit={handlePayment} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.3s', backgroundColor: method === 'upi' ? 'rgba(37, 99, 235, 0.05)' : 'transparent', borderColor: method === 'upi' ? 'var(--primary-color)' : 'var(--border)' }}>
            <input type="radio" name="payment" value="upi" onChange={() => setMethod('upi')} style={{ width: '20px', height: '20px' }} />
            <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>UPI (Google Pay, PhonePe, Paytm)</span>
          </label>
          
          <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.3s', backgroundColor: method === 'card' ? 'rgba(37, 99, 235, 0.05)' : 'transparent', borderColor: method === 'card' ? 'var(--primary-color)' : 'var(--border)' }}>
            <input type="radio" name="payment" value="card" onChange={() => setMethod('card')} style={{ width: '20px', height: '20px' }} />
            <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>Credit / Debit Card</span>
          </label>
          
          <label style={{ display: 'flex', alignItems: 'center', gap: '1rem', padding: '1rem', border: '1px solid var(--border)', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.3s', backgroundColor: method === 'wallet' ? 'rgba(37, 99, 235, 0.05)' : 'transparent', borderColor: method === 'wallet' ? 'var(--primary-color)' : 'var(--border)' }}>
            <input type="radio" name="payment" value="wallet" onChange={() => setMethod('wallet')} style={{ width: '20px', height: '20px' }} />
            <span style={{ fontSize: '1.1rem', fontWeight: '500' }}>Wallets</span>
          </label>
          
          <button type="submit" className="btn-primary mt-4" style={{ width: '100%', fontSize: '1.2rem', padding: '16px' }}>
            Pay ₹{totalAmount} & Confirm
          </button>
        </form>
      </div>
    </div>
  );
};

export default Payment;
