import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Clock, CheckCircle, XCircle } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { db } from '../firebase/config';
import { collection, query, where, getDocs } from 'firebase/firestore';

const BookingHistory: React.FC = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      try {
        const q = query(
          collection(db, 'bookings'),
          where('userId', '==', user.uid),
          // Note: ordering by createdAt might require a composite index in Firestore. 
          // If it fails, we remove orderBy or create the index.
          // orderBy('createdAt', 'desc') 
        );
        const querySnapshot = await getDocs(q);
        const fetchedBookings: any[] = [];
        querySnapshot.forEach((doc) => {
          const data = doc.data();
          // Format date if timestamp exists
          let dateStr = "Recent";
          if (data.createdAt) {
             dateStr = data.createdAt.toDate().toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
          }

          fetchedBookings.push({
            id: doc.id,
            bus: data.bus,
            route: data.route,
            date: dateStr,
            status: data.status,
            seats: data.seats.join(', '),
            amount: data.amount,
          });
        });
        setBookings(fetchedBookings);
      } catch (error) {
        console.error("Error fetching bookings:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBookings();
  }, [user]);

  if (loading) {
     return <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}><h3>Loading your bookings...</h3></div>;
  }

  if (!user) {
    return <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}><h3>Please login to view your bookings.</h3></div>;
  }

  return (
    <div className="container" style={{ padding: '2rem 1rem', maxWidth: '900px' }}>
      <h2 style={{ marginBottom: '2rem', fontSize: '2rem' }}>My Bookings</h2>
      
      {bookings.length === 0 ? (
         <div className="card text-center" style={{ padding: '3rem' }}>
           <h3 style={{ marginBottom: '1rem' }}>No bookings found!</h3>
           <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem' }}>Looks like you haven't booked any trips yet.</p>
           <Link to="/search" className="btn-primary">Search Buses Now</Link>
         </div>
      ) : (
        <div style={{ display: 'grid', gap: '1.5rem' }}>
          {bookings.map(booking => (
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
                  <button onClick={() => { if(window.confirm('Are you sure you want to cancel this ticket?')) alert('Cancellation request sent to server.'); }} className="btn-secondary" style={{ padding: '8px 16px', fontSize: '0.9rem', backgroundColor: 'var(--white)', color: 'var(--error)', border: '1px solid var(--error)' }}>Cancel</button>
                </div>
              ) : booking.status === 'Completed' ? (
                 <Link to={`/ticket/${booking.id}`} className="btn-primary" style={{ padding: '8px 16px', fontSize: '0.9rem', backgroundColor: 'var(--white)', color: 'var(--primary-color)', border: '1px solid var(--primary-color)' }}>View Ticket</Link>
              ) : null}
            </div>
          </div>
        ))}
        </div>
      )}
    </div>
  );
};

export default BookingHistory;
