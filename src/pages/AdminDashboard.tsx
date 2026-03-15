import React from 'react';
import { Users, Bus, IndianRupee, Map, Plus, CreditCard, ChevronRight } from 'lucide-react';

const AdminDashboard: React.FC = () => {
  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 style={{ fontSize: '2rem' }}>Admin Dashboard</h2>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Plus size={20} /> Add New Bus</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        <div className="card text-center">
          <div style={{ background: 'rgba(37, 99, 235, 0.1)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
            <Users size={32} color="var(--primary-color)" />
          </div>
          <h3 style={{ fontSize: '1.8rem', color: 'var(--text-dark)', marginBottom: '0.2rem' }}>12,450</h3>
          <p style={{ color: 'var(--text-light)' }}>Total Users</p>
        </div>
        
        <div className="card text-center">
          <div style={{ background: 'rgba(34, 197, 94, 0.1)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
            <Bus size={32} color="var(--success)" />
          </div>
          <h3 style={{ fontSize: '1.8rem', color: 'var(--text-dark)', marginBottom: '0.2rem' }}>450</h3>
          <p style={{ color: 'var(--text-light)' }}>Active Buses</p>
        </div>
        
        <div className="card text-center">
          <div style={{ background: 'rgba(249, 115, 22, 0.1)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
            <Map size={32} color="var(--secondary-color)" />
          </div>
          <h3 style={{ fontSize: '1.8rem', color: 'var(--text-dark)', marginBottom: '0.2rem' }}>142</h3>
          <p style={{ color: 'var(--text-light)' }}>Active Routes</p>
        </div>
        
        <div className="card text-center">
          <div style={{ background: 'rgba(30, 41, 59, 0.1)', width: '64px', height: '64px', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 1rem' }}>
            <IndianRupee size={32} color="var(--text-dark)" />
          </div>
          <h3 style={{ fontSize: '1.8rem', color: 'var(--text-dark)', marginBottom: '0.2rem' }}>₹2.4M</h3>
          <p style={{ color: 'var(--text-light)' }}>Revenue</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 2fr) minmax(0, 1fr)', gap: '2rem' }}>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.2rem' }}>Recent Bookings</h3>
            <button style={{ background: 'transparent', color: 'var(--primary-color)', fontWeight: 'bold', display: 'flex', alignItems: 'center' }}>View All <ChevronRight size={16} /></button>
          </div>
          
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ borderBottom: '1px solid var(--border)', color: 'var(--text-light)' }}>
                <th style={{ padding: '12px 0' }}>Booking ID</th>
                <th>Passenger</th>
                <th>Route</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {[1, 2, 3, 4, 5].map((item) => (
                <tr key={item} style={{ borderBottom: '1px solid var(--border)' }}>
                  <td style={{ padding: '16px 0', fontWeight: '500' }}>#TKT-89{item}</td>
                  <td>User {item}</td>
                  <td>Delhi → Jaipur</td>
                  <td>₹850</td>
                  <td><span style={{ fontSize: '0.8rem', padding: '4px 8px', borderRadius: '12px', backgroundColor: 'rgba(34, 197, 94, 0.1)', color: 'var(--success)', fontWeight: 'bold' }}>Confirmed</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button style={{ padding: '16px', background: 'var(--bg-color)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px', borderRadius: '8px', cursor: 'pointer', textAlign: 'left', fontWeight: '500' }}>
              <Bus size={20} color="var(--primary-color)" /> Manage Bus Fleet
            </button>
            <button style={{ padding: '16px', background: 'var(--bg-color)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px', borderRadius: '8px', cursor: 'pointer', textAlign: 'left', fontWeight: '500' }}>
              <Map size={20} color="var(--primary-color)" /> Update Routes & Prices
            </button>
            <button style={{ padding: '16px', background: 'var(--bg-color)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px', borderRadius: '8px', cursor: 'pointer', textAlign: 'left', fontWeight: '500' }}>
              <CreditCard size={20} color="var(--primary-color)" /> Billing & Refunds
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
