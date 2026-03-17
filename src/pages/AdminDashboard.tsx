import React, { useState } from 'react';
import { Users, Bus, IndianRupee, Map, Plus, CreditCard, ChevronRight, Search, X } from 'lucide-react';
import { db } from '../firebase/config';
import { collection, addDoc, doc, getDoc } from 'firebase/firestore';

const AdminDashboard: React.FC = () => {
  const [showAddBusModal, setShowAddBusModal] = useState(false);
  const [showQuickActionModal, setShowQuickActionModal] = useState<string | null>(null);
  const [isAddingBus, setIsAddingBus] = useState(false);
  
  const [busData, setBusData] = useState({
    name: '',
    type: 'A/C Sleeper',
    departure: '',
    arrival: '',
    price: '',
    totalSeats: 40
  });

  const [searchTicketId, setSearchTicketId] = useState('');
  const [searchResult, setSearchResult] = useState<any | null>(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchError, setSearchError] = useState('');

  const handleAddBus = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsAddingBus(true);
    try {
      await addDoc(collection(db, 'buses'), {
        ...busData,
        price: Number(busData.price),
        totalSeats: Number(busData.totalSeats),
        availableSeats: Number(busData.totalSeats),
        createdAt: new Date()
      });
      alert('Bus added successfully to Database!');
      setShowAddBusModal(false);
      setBusData({ name: '', type: 'A/C Sleeper', departure: '', arrival: '', price: '', totalSeats: 40 });
    } catch (error) {
      console.error('Error adding bus: ', error);
      alert('Failed to add bus');
    } finally {
      setIsAddingBus(false);
    }
  };

  const handleSearchTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTicketId.trim()) return;
    
    setIsSearching(true);
    setSearchError('');
    setSearchResult(null);

    try {
      const docRef = doc(db, 'bookings', searchTicketId.trim());
      const docSnap = await getDoc(docRef);

      if (docSnap.exists()) {
        setSearchResult({ id: docSnap.id, ...docSnap.data() });
      } else {
        setSearchError('No ticket found with this Booking ID.');
      }
    } catch (error) {
      console.error('Error searching ticket: ', error);
      setSearchError('Failed to search ticket.');
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 1rem' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 style={{ fontSize: '2rem' }}>Admin Dashboard</h2>
        <button 
          onClick={() => setShowAddBusModal(true)} 
          className="btn-primary" 
          style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}
        >
          <Plus size={20} /> Add New Bus
        </button>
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
        
        {/* Analytics and Search container */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Ticket Search Form */}
          <div className="card">
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Search size={20} color="var(--primary-color)" /> Verify Ticket details
            </h3>
            <form onSubmit={handleSearchTicket} style={{ display: 'flex', gap: '1rem', width: '100%', alignItems: 'center' }}>
              <input 
                type="text" 
                placeholder="Enter Booking ID (e.g. kj89s1h)" 
                value={searchTicketId}
                onChange={(e) => setSearchTicketId(e.target.value)}
                style={{ flex: 1, padding: '12px', border: '1px solid var(--border)', borderRadius: '8px', fontSize: '1rem' }}
                required
              />
              <button type="submit" className="btn-primary" disabled={isSearching}>
                {isSearching ? 'Searching...' : 'Search'}
              </button>
            </form>

            {searchError && (
              <p style={{ color: 'var(--error)', marginTop: '1rem', padding: '10px', backgroundColor: 'rgba(239, 68, 68, 0.1)', borderRadius: '8px' }}>
                {searchError}
              </p>
            )}

            {searchResult && (
              <div style={{ marginTop: '1.5rem', border: '1px solid var(--border)', borderRadius: '8px', padding: '1.5rem', backgroundColor: '#f9fafb' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem' }}>
                  <h4 style={{ fontSize: '1.1rem', margin: 0, color: 'var(--primary-color)' }}>Ticket #{searchResult.id}</h4>
                  <span style={{ padding: '4px 12px', borderRadius: '12px', backgroundColor: 'rgba(34, 197, 94, 0.1)', color: 'var(--success)', fontWeight: 'bold', fontSize: '0.8rem' }}>
                    {searchResult.status || 'Confirmed'}
                  </span>
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', fontSize: '0.9rem' }}>
                  <div>
                    <label style={{ color: 'var(--text-light)', display: 'block', marginBottom: '4px' }}>Booked By</label>
                    <div style={{ fontWeight: '500' }}>{searchResult.userName || 'Unknown'}</div>
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-light)', display: 'block', marginBottom: '4px' }}>Total Amount</label>
                    <div style={{ fontWeight: '500' }}>₹{searchResult.amount} via {searchResult.method?.toUpperCase()}</div>
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-light)', display: 'block', marginBottom: '4px' }}>Route</label>
                    <div style={{ fontWeight: '500' }}>{searchResult.route || 'Mumbai - Pune'}</div>
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-light)', display: 'block', marginBottom: '4px' }}>Bus Details</label>
                    <div style={{ fontWeight: '500' }}>{searchResult.bus || 'Speed Xpress'}</div>
                  </div>
                  <div>
                    <label style={{ color: 'var(--text-light)', display: 'block', marginBottom: '4px' }}>Reserved Seats</label>
                    <div style={{ fontWeight: '500' }}>{Array.isArray(searchResult.seats) ? searchResult.seats.join(', ') : searchResult.seats}</div>
                  </div>
                </div>
                
                {searchResult.passengerDetails && (
                  <div style={{ marginTop: '1.5rem', borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                    <label style={{ color: 'var(--text-light)', display: 'block', marginBottom: '8px', fontSize: '0.9rem' }}>Detailed Passenger Manifest:</label>
                    <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                      {searchResult.passengerDetails.map((p: any, idx: number) => (
                        <li key={idx} style={{ padding: '8px', backgroundColor: 'var(--white)', border: '1px solid var(--border)', borderRadius: '6px', marginBottom: '8px', display: 'flex', justifyContent: 'space-between' }}>
                          <span><strong>Seat {p.seatNumber}</strong>: {p.name || 'N/A'} (Age: {p.age || 'N/A'}) - {p.gender === 'F' ? 'Female' : p.gender === 'M' ? 'Male' : 'N/A'}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>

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
        </div>

        <div className="card">
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem' }}>Quick Actions</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <button 
              onClick={() => setShowQuickActionModal('Fleet Management')}
              style={{ padding: '16px', background: 'var(--bg-color)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px', borderRadius: '8px', cursor: 'pointer', textAlign: 'left', fontWeight: '500', transition: 'all 0.2s' }}
            >
              <Bus size={20} color="var(--primary-color)" /> Manage Bus Fleet
            </button>
            <button 
              onClick={() => setShowQuickActionModal('Route Configuration')}
              style={{ padding: '16px', background: 'var(--bg-color)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px', borderRadius: '8px', cursor: 'pointer', textAlign: 'left', fontWeight: '500', transition: 'all 0.2s' }}
            >
              <Map size={20} color="var(--primary-color)" /> Update Routes & Prices
            </button>
            <button 
              onClick={() => setShowQuickActionModal('Billing console')}
              style={{ padding: '16px', background: 'var(--bg-color)', border: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '12px', borderRadius: '8px', cursor: 'pointer', textAlign: 'left', fontWeight: '500', transition: 'all 0.2s' }}
            >
              <CreditCard size={20} color="var(--primary-color)" /> Billing & Refunds
            </button>
          </div>
        </div>
      </div>

      {/* Add new bus modal */}
      {showAddBusModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
          <div className="card" style={{ width: '100%', maxWidth: '500px', maxHeight: '90vh', overflowY: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h2 style={{ fontSize: '1.5rem', margin: 0 }}>Add New Bus to Database</h2>
              <button onClick={() => setShowAddBusModal(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={24} color="var(--text-light)" /></button>
            </div>
            
            <form onSubmit={handleAddBus} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', color: 'var(--text-light)' }}>Bus Name / Operator</label>
                <input type="text" required value={busData.name} onChange={(e) => setBusData({...busData, name: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} placeholder="e.g. Mahasagar Travels" />
              </div>
              
              <div>
                <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', color: 'var(--text-light)' }}>Bus Type</label>
                <select value={busData.type} onChange={(e) => setBusData({...busData, type: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)', backgroundColor: 'var(--white)' }}>
                  <option value="A/C Sleeper">A/C Sleeper</option>
                  <option value="Non A/C Sleeper">Non A/C Sleeper</option>
                  <option value="A/C Seater">A/C Seater</option>
                  <option value="Non A/C Seater">Non A/C Seater</option>
                  <option value="Volvo Multi-Axle">Volvo Multi-Axle</option>
                </select>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', color: 'var(--text-light)' }}>Departure Time</label>
                  <input type="time" required value={busData.departure} onChange={(e) => setBusData({...busData, departure: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', color: 'var(--text-light)' }}>Arrival Time</label>
                  <input type="time" required value={busData.arrival} onChange={(e) => setBusData({...busData, arrival: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', color: 'var(--text-light)' }}>Ticket Price (₹)</label>
                  <input type="number" required min="100" value={busData.price} onChange={(e) => setBusData({...busData, price: e.target.value})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} placeholder="e.g. 850" />
                </div>
                <div>
                  <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', color: 'var(--text-light)' }}>Total Seats</label>
                  <input type="number" required min="10" max="60" value={busData.totalSeats} onChange={(e) => setBusData({...busData, totalSeats: Number(e.target.value)})} style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }} placeholder="e.g. 40" />
                </div>
              </div>

              <button type="submit" className="btn-primary" style={{ marginTop: '1rem', padding: '12px' }} disabled={isAddingBus}>
                {isAddingBus ? 'Adding to Live Database...' : 'Launch Bus to Live Database'}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Quick Action Modal */}
      {showQuickActionModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000, padding: '1rem' }}>
           <div className="card" style={{ width: '100%', maxWidth: '400px', textAlign: 'center' }}>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '1rem', color: 'var(--primary-color)' }}>{showQuickActionModal}</h3>
            <p style={{ color: 'var(--text-light)', marginBottom: '2rem' }}>This administrative console feature is currently restricted in the demo environment.</p>
            <button onClick={() => setShowQuickActionModal(null)} className="btn-secondary" style={{ width: '100%' }}>Close Screen</button>
           </div>
        </div>
      )}

    </div>
  );
};

export default AdminDashboard;
