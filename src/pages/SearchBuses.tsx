import React, { useState } from 'react';
import { useLocation, Link, useNavigate } from 'react-router-dom';
import { Filter, Clock, CheckSquare, Square } from 'lucide-react';

const SearchBuses: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const searchParams = new URLSearchParams(location.search);
  const source = searchParams.get('source') || 'Mumbai';
  const destination = searchParams.get('destination') || 'Pune';
  const date = searchParams.get('date') || new Date().toISOString().split('T')[0];
  const isWomenOnly = searchParams.get('womenBooking') === 'true';

  const [activeFilterTab, setActiveFilterTab] = useState('departure');

  const dummyBuses = [
    { id: 'b1', name: 'Speed Xpress', type: 'A/C Sleeper', departure: '22:00', arrival: '04:30', price: 850, availableSeats: 12 },
    { id: 'b2', name: 'RedLine Travels', type: 'Non A/C Seater', departure: '08:00', arrival: '13:00', price: 450, availableSeats: 5 },
    { id: 'b3', name: 'Zolobus Premium', type: 'Volvo Multi-Axle', departure: '23:30', arrival: '05:00', price: 1200, availableSeats: 20 },
    { id: 'b4', name: 'Maharaja Travels', type: 'A/C Seater', departure: '14:15', arrival: '20:30', price: 600, availableSeats: 8 },
    { id: 'b5', name: 'Pink Ribbon Connect', type: 'Luxury Sleeper (Women Special)', departure: '19:00', arrival: '01:00', price: 900, availableSeats: 18, isWomenSpecial: true },
  ];

  // If womenBooking is true, we might filter or highlight women special buses
  const filteredBuses = isWomenOnly ? dummyBuses.filter(b => b.isWomenSpecial || b.price > 0) : dummyBuses;

  const sidebarTabs = [
    { id: 'departure', label: 'Departure time' },
    { id: 'busType', label: 'Bus Type' },
    { id: 'boarding', label: 'Boarding Points' },
    { id: 'dropping', label: 'Dropping Points' },
    { id: 'operator', label: 'Bus Operator' },
    { id: 'amenities', label: 'Amenities' }
  ];

  return (
    <div className="container" style={{ padding: '2rem 1rem', maxWidth: '1200px' }}>
      
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', color: 'var(--text-dark)' }}>{source} to {destination}</h2>
          <p style={{ color: 'var(--text-light)' }}>{new Date(date).toDateString()} | {filteredBuses.length} Buses Found {isWomenOnly ? '(Women Preference)' : ''}</p>
        </div>
        <button onClick={() => navigate(-1)} className="btn-secondary" style={{ padding: '8px 16px' }}>Modify Search</button>
      </div>
      
      <div style={{ display: 'flex', gap: '2rem', alignItems: 'flex-start', flexWrap: 'wrap' }}>
        
        {/* Filter Sidebar */}
        <div className="card" style={{ flex: '1', minWidth: '250px', maxWidth: '300px', padding: '0', overflow: 'hidden' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px', borderBottom: '1px solid var(--border)' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem', margin: 0 }}><Filter size={20} /> Filter Buses</h3>
            <button style={{ border: 'none', background: 'transparent', color: 'var(--primary-color)', cursor: 'pointer', fontWeight: '500' }}>Clear all</button>
          </div>
          
          <div style={{ display: 'flex' }}>
            {/* Filter Tabs Left Area */}
            <div style={{ width: '40%', backgroundColor: '#f9fafb', borderRight: '1px solid var(--border)', display: 'flex', flexDirection: 'column' }}>
              {sidebarTabs.map(tab => (
                <button 
                  key={tab.id}
                  onClick={() => setActiveFilterTab(tab.id)}
                  style={{
                    padding: '16px 12px',
                    textAlign: 'left',
                    background: activeFilterTab === tab.id ? 'var(--white)' : 'transparent',
                    border: 'none',
                    borderLeft: activeFilterTab === tab.id ? '4px solid #db2777' : '4px solid transparent',
                    color: activeFilterTab === tab.id ? '#db2777' : 'var(--text-dark)',
                    fontWeight: activeFilterTab === tab.id ? '600' : '400',
                    cursor: 'pointer',
                    fontSize: '0.9rem',
                    borderBottom: '1px solid var(--border)'
                  }}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            
            {/* Filter Options Right Area */}
            <div style={{ width: '60%', padding: '16px', background: 'var(--white)' }}>
              {activeFilterTab === 'departure' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Clock size={16} color="var(--text-light)" />
                      <div>
                        <div style={{ fontSize: '0.95rem' }}>00:00 - 06:00</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Early Morning</div>
                      </div>
                    </div>
                    <Square size={18} color="var(--border)" />
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Clock size={16} color="var(--text-light)" />
                      <div>
                        <div style={{ fontSize: '0.95rem' }}>06:00 - 12:00</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Morning</div>
                      </div>
                    </div>
                    <Square size={18} color="var(--border)" />
                  </label>
                  <label style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', cursor: 'pointer' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      <Clock size={16} color="var(--text-light)" />
                      <div>
                        <div style={{ fontSize: '0.95rem' }}>18:00 - 24:00</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-light)' }}>Evening</div>
                      </div>
                    </div>
                    <CheckSquare size={18} color="#db2777" />
                  </label>
                </div>
              )}
              {activeFilterTab === 'busType' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}><Square size={18} color="var(--border)" /> Sleeper</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}><Square size={18} color="var(--border)" /> Seater</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}><Square size={18} color="var(--border)" /> AC</label>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}><Square size={18} color="var(--border)" /> Non AC</label>
                </div>
              )}
              {/* Other mock tabs */}
              {activeFilterTab !== 'departure' && activeFilterTab !== 'busType' && (
                <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', textAlign: 'center', marginTop: '20px' }}>Select an option to filter</p>
              )}
            </div>
          </div>
        </div>

        {/* Bus Results */}
        <div style={{ flex: '3', minWidth: '300px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {filteredBuses.map(bus => (
            <div key={bus.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'stretch', flexWrap: 'wrap', gap: '1rem', padding: '1.5rem' }}>
              <div style={{ flex: '2', minWidth: '200px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <h3 style={{ fontSize: '1.4rem', color: 'var(--text-dark)', margin: 0 }}>{bus.name}</h3>
                  {bus.isWomenSpecial && <span style={{ background: '#fce7f3', color: '#db2777', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8rem', fontWeight: 'bold' }}>Women Special</span>}
                </div>
                <p style={{ color: 'var(--text-light)', fontSize: '0.9rem', marginTop: '4px' }}>{bus.type}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', marginTop: '1.5rem', fontWeight: '600', fontSize: '1.2rem' }}>
                  <div style={{ textAlign: 'center' }}>
                    <div>{bus.departure}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: '400' }}>{source}</div>
                  </div>
                  <div style={{ flex: 1, borderTop: '2px dotted var(--border)', position: 'relative', margin: '0 10px' }}>
                    <div style={{ position: 'absolute', top: '-10px', left: '50%', transform: 'translateX(-50%)', background: 'var(--white)', padding: '0 8px', fontSize: '0.8rem', color: 'var(--text-light)' }}>6h 30m</div>
                  </div>
                  <div style={{ textAlign: 'center' }}>
                    <div>{bus.arrival}</div>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-light)', fontWeight: '400' }}>{destination}</div>
                  </div>
                </div>
              </div>
              <div style={{ flex: '1', minWidth: '150px', textAlign: 'right', display: 'flex', flexDirection: 'column', justifyContent: 'space-between', borderLeft: '1px solid var(--border)', paddingLeft: '1rem' }}>
                <div>
                  <div style={{ fontSize: '1.8rem', fontWeight: 'bold', color: 'var(--text-dark)' }}>₹{bus.price}</div>
                  <div style={{ color: 'var(--success)', fontWeight: '500', fontSize: '0.9rem', marginTop: '4px' }}>{bus.availableSeats} seats left</div>
                </div>
                <Link to={`/seat-selection/${bus.id}?womenBooking=${isWomenOnly}`} className="btn-primary" style={{ display: 'block', textAlign: 'center', width: '100%', marginTop: '1rem' }}>Select Seats</Link>
              </div>
            </div>
          ))}
        </div>
        
      </div>
    </div>
  );
};

export default SearchBuses;
