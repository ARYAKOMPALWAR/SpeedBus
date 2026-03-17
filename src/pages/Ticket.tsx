import React, { useRef } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import { QrCode, Download, CheckCircle, Bus, User, MapPin, Calendar, Hash } from 'lucide-react';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

const Ticket: React.FC = () => {
  const { bookingId } = useParams();
  const location = useLocation();
  const state = location.state || {};
  const ticketRef = useRef<HTMLDivElement>(null);
  
  const seats = state.seats || ['14', '15'];
  const totalAmount = state.totalAmount || 1700;
  
  const handleDownload = async () => {
    if (ticketRef.current) {
      try {
        const canvas = await html2canvas(ticketRef.current, { scale: 2 });
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = (canvas.height * pdfWidth) / canvas.width;
        
        pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
        pdf.save(`SpeedBus-Ticket-${bookingId}.pdf`);
      } catch (err) {
        console.error('Failed to generate PDF', err);
        alert('Failed to generate PDF. Please try again.');
      }
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 1rem', maxWidth: '800px' }}>
      <div className="text-center mb-8">
        <CheckCircle size={64} style={{ color: 'var(--success)', margin: '0 auto 1rem' }} />
        <h1 style={{ color: 'var(--success)' }}>Booking Confirmed!</h1>
        <p style={{ color: 'var(--text-light)', fontSize: '1.2rem', marginTop: '0.5rem' }}>Your ticket has been booked successfully.</p>
      </div>

      <div ref={ticketRef} className="card" style={{ padding: '0', overflow: 'hidden', border: 'none', boxShadow: '0 10px 25px -5px rgba(0,0,0,0.1)' }}>
        <div style={{ backgroundColor: 'var(--primary-color)', color: 'white', padding: '1.5rem 2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h2 style={{ fontSize: '1.8rem', marginBottom: '0.2rem' }}>Speed Bus travels</h2>
            <p style={{ opacity: 0.8 }}>Booking ID: {bookingId}</p>
          </div>
          <Bus size={48} style={{ opacity: 0.8 }} />
        </div>
        
        <div style={{ padding: '2rem', display: 'grid', gridTemplateColumns: '1fr', gap: '2rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
            <div>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><User size={16} /> Passenger</p>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-dark)' }}>John Doe</h3>
            </div>
            <div>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Hash size={16} /> Seat Number(s)</p>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-dark)' }}>{seats.join(', ')}</h3>
            </div>
            <div>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MapPin size={16} /> Route</p>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-dark)' }}>Mumbai to Pune</h3>
            </div>
            <div>
              <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginBottom: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={16} /> Date & Time</p>
              <h3 style={{ fontSize: '1.2rem', color: 'var(--text-dark)' }}>{new Date().toLocaleDateString()}, 22:00</h3>
            </div>
          </div>
          
          <div style={{ borderTop: '2px dashed var(--border)', paddingTop: '2rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem' }}>
            <div style={{ flex: 1, minWidth: '200px' }}>
              <h3 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Payment Info</h3>
              <p style={{ color: 'var(--text-light)', marginBottom: '0.3rem' }}>Method: {state.method || 'UPI'}</p>
              <p style={{ color: 'var(--text-light)', marginBottom: '0.3rem', fontWeight: 'bold' }}>Total Amout: ₹{totalAmount}</p>
              <button onClick={handleDownload} className="btn-secondary" style={{ marginTop: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Download size={18} /> Download PDF
              </button>
            </div>
            <div style={{ textAlign: 'center' }}>
              <div style={{ background: '#f8fafc', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', display: 'inline-block' }}>
                <QrCode size={120} style={{ color: 'var(--text-dark)' }} />
              </div>
              <p style={{ marginTop: '0.5rem', color: 'var(--text-light)', fontSize: '0.8rem' }}>Scan for boarding details</p>
            </div>
          </div>
        </div>
      </div>
      
      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <Link to="/" style={{ color: 'var(--primary-color)', fontWeight: 'bold', display: 'inline-block', padding: '10px' }}>&larr; Back to Home</Link>
      </div>
    </div>
  );
};

export default Ticket;
