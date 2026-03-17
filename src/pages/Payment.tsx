import React, { useState } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { doc, setDoc, serverTimestamp } from 'firebase/firestore';

const Payment: React.FC = () => {
  const { bookingId } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useAuth();
  const [method, setMethod] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  
  const totalAmount = location.state?.totalAmount || 850;
  const seats = location.state?.seats || [1];

  const handlePayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!method) {
      alert("Please select a payment method");
      return;
    }
    
    if (!user) {
      alert("Please login first to complete your booking.");
      return;
    }
    
    // Simulate Razorpay Mock Checkout Overlay
    setIsProcessing(true);
    
    try {
      // Wait for mock processing
      await new Promise(resolve => setTimeout(resolve, 3000));
      
      // Save to Firebase Firestore
      const safeId = bookingId || Math.random().toString(36).substr(2, 9);
      await setDoc(doc(db, 'bookings', safeId), {
        id: safeId,
        userId: user.uid,
        userName: user.name,
        route: 'Mumbai to Pune', // Mocked route for now
        bus: 'Speed Xpress', // Mocked bus for now
        seats: seats,
        amount: totalAmount,
        method: method,
        status: 'Confirmed',
        createdAt: serverTimestamp()
      });

      setIsProcessing(false);
      navigate(`/ticket/${safeId}`, {
        state: {
          bookingId: safeId,
          seats,
          totalAmount,
          method,
          status: 'Confirmed'
        }
      });
    } catch (error) {
      console.error("Error saving booking:", error);
      alert("Something went wrong saving your booking.");
      setIsProcessing(false);
    }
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
          
          <button type="submit" className="btn-primary mt-4" style={{ width: '100%', fontSize: '1.2rem', padding: '16px' }} disabled={isProcessing}>
            {isProcessing ? 'Processing Payment...' : `Pay ₹${totalAmount} & Confirm`}
          </button>
        </form>
      </div>

      {isProcessing && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, flexDirection: 'column', color: 'white' }}>
          <div style={{ background: 'white', padding: '2rem', borderRadius: '12px', textAlign: 'center', width: '90%', maxWidth: '350px' }}>
            <h3 style={{ color: 'var(--primary-color)', marginBottom: '1rem', borderBottom: '1px solid #ccc', paddingBottom: '0.5rem' }}>Secure Checkout Mock</h3>
            <p style={{ color: 'var(--text-dark)', marginBottom: '1.5rem' }}>Processing your ₹{totalAmount} via {method.toUpperCase()}</p>
            <div style={{ display: 'inline-block', width: '40px', height: '40px', border: '4px solid var(--primary-color)', borderTopColor: 'transparent', borderRadius: '50%', animation: 'spin 1s linear infinite' }}></div>
            <p style={{ color: 'var(--text-light)', marginTop: '1.5rem', fontSize: '0.9rem' }}>Please do not close this window...</p>
          </div>
          <style>{`@keyframes spin { 100% { transform: rotate(360deg); } }`}</style>
        </div>
      )}
    </div>
  );
};

export default Payment;
