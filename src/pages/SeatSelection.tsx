import React, { useState } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import './SeatSelection.css';

const SeatSelection: React.FC = () => {
  const { busId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const searchParams = new URLSearchParams(location.search);
  const isWomenOnly = searchParams.get('womenBooking') === 'true';

  const [currentPassengerGender, setCurrentPassengerGender] = useState<'M' | 'F'>(isWomenOnly ? 'F' : 'M');
  const [selectedSeats, setSelectedSeats] = useState<{seatNumber: number, gender: 'M' | 'F'}[]>([]);
  
  const [step, setStep] = useState<'seats' | 'boarding' | 'details'>('seats');
  const [boardingPoint, setBoardingPoint] = useState('');
  const [droppingPoint, setDroppingPoint] = useState('');
  const [passengerDetails, setPassengerDetails] = useState<any[]>([]);
  const [contactInfo, setContactInfo] = useState({ email: '', phone: '' });

  const totalSeats = 40;
  const bookedSeats = [5, 8, 12, 18, 22];
  const seatPrice = 850;

  const dummyBoardingPoints = [
    { id: 'bp1', name: 'Andheri East', time: '21:30' },
    { id: 'bp2', name: 'Borivali West (National Park)', time: '22:00' },
    { id: 'bp3', name: 'Dadar (TT Circle)', time: '22:45' }
  ];

  const dummyDroppingPoints = [
    { id: 'dp1', name: 'Wakad Bridge', time: '04:00' },
    { id: 'dp2', name: 'Shivaji Nagar', time: '04:30' },
    { id: 'dp3', name: 'Swargate', time: '05:00' }
  ];

  const handleSeatClick = (seatNumber: number) => {
    if (bookedSeats.includes(seatNumber)) return;

    const existingSeat = selectedSeats.find(s => s.seatNumber === seatNumber);
    if (existingSeat) {
      setSelectedSeats(selectedSeats.filter(s => s.seatNumber !== seatNumber));
    } else {
      setSelectedSeats([...selectedSeats, { seatNumber, gender: currentPassengerGender }]);
    }
  };

  const handleProceedToBoarding = () => {
    if (selectedSeats.length === 0) {
      alert("Please select at least one seat.");
      return;
    }
    setStep('boarding');
  };

  const handleProceedToDetails = () => {
    if (!boardingPoint || !droppingPoint) {
      alert("Please select both boarding and dropping points.");
      return;
    }
    // Initialize passenger details based on selected seats
    setPassengerDetails(selectedSeats.map(s => ({
      seatNumber: s.seatNumber,
      gender: s.gender,
      name: '',
      age: ''
    })));
    setStep('details');
  };

  const handlePassengerChange = (index: number, field: string, value: string) => {
    const newDetails = [...passengerDetails];
    newDetails[index][field] = value;
    setPassengerDetails(newDetails);
  };

  const handleFinalProceed = (e: React.FormEvent) => {
    e.preventDefault();
    const bookingId = Math.random().toString(36).substr(2, 9);
    navigate(`/payment/${bookingId}`, { 
      state: { 
        seats: selectedSeats.map(s => s.seatNumber), 
        totalAmount: selectedSeats.length * seatPrice,
        boardingPoint: dummyBoardingPoints.find(bp => bp.id === boardingPoint),
        droppingPoint: dummyDroppingPoints.find(dp => dp.id === droppingPoint),
        passengerDetails,
        contactInfo
      } 
    });
  };

  const renderSeats = () => {
    let seatsUI = [];
    for (let i = 1; i <= totalSeats; i++) {
      let statusClass = "available";
      if (bookedSeats.includes(i)) statusClass = "booked";
      let classGender = "";
      
      const selectedSeat = selectedSeats.find(s => s.seatNumber === i);
      if (selectedSeat) {
        statusClass = "selected";
        classGender = selectedSeat.gender === 'F' ? "female" : "male";
      }

      seatsUI.push(
        <div 
          key={i} 
          className={`seat ${statusClass} ${classGender}`}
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

      {step === 'seats' ? (
        <>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', marginBottom: '2rem' }}>
            <button 
              className="btn-secondary"
              onClick={() => setCurrentPassengerGender('M')}
              style={{ 
                backgroundColor: currentPassengerGender === 'M' ? '#ebf8ff' : '', 
                borderColor: currentPassengerGender === 'M' ? '#3b82f6' : '',
                color: currentPassengerGender === 'M' ? '#3b82f6' : ''
              }}
            >
              👤 Male Passenger
            </button>
            <button 
              className="btn-secondary"
              onClick={() => setCurrentPassengerGender('F')}
              style={{ 
                backgroundColor: currentPassengerGender === 'F' ? '#fdf2f8' : '', 
                borderColor: currentPassengerGender === 'F' ? '#db2777' : '',
                color: currentPassengerGender === 'F' ? '#db2777' : ''
              }}
            >
              👩‍🦰 Female Passenger
            </button>
          </div>
          
          <div className="seat-layout-wrapper">
            <div className="bus-front text-center mb-4">Driver's Side</div>
            <div className="seat-grid">
              {renderSeats()}
            </div>
          </div>

          <div className="seat-legend text-center mt-8">
            <span className="legend-item"><div className="seat available legend-box"></div> Available</span>
            <span className="legend-item"><div className="seat selected male legend-box"></div> Men</span>
            <span className="legend-item"><div className="seat selected female legend-box"></div> Women</span>
            <span className="legend-item"><div className="seat booked legend-box"></div> Booked</span>
          </div>

          <div className="booking-summary mt-8 text-center card">
            <h3 style={{ marginBottom: '1rem' }}>Summary</h3>
            <p style={{ marginBottom: '0.5rem', fontSize: '1.1rem' }}>Selected Seats: <strong>{selectedSeats.length > 0 ? selectedSeats.map(s => s.seatNumber).join(', ') : 'None'}</strong></p>
            <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', color: 'var(--primary-color)' }}>Total Amount: <strong>₹{selectedSeats.length * seatPrice}</strong></p>
            
            <button 
              className="btn-primary" 
              onClick={handleProceedToBoarding}
              disabled={selectedSeats.length === 0}
              style={{ opacity: selectedSeats.length === 0 ? 0.6 : 1 }}
            >
              Proceed to Add Details
            </button>
          </div>
        </>
      ) : step === 'boarding' ? (
        <div className="boarding-dropping-container card" style={{ maxWidth: '800px', margin: '0 auto', padding: '2rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
            <h3 style={{ fontSize: '1.5rem', margin: 0 }}>Boarding & Dropping Points</h3>
            <button onClick={() => setStep('seats')} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>Modify Seats</button>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', marginBottom: '2rem' }}>
            {/* Boarding Points */}
            <div>
              <h4 style={{ color: 'var(--primary-color)', marginBottom: '1rem', borderBottom: '2px solid var(--border)', paddingBottom: '0.5rem' }}>Where will you board?</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {dummyBoardingPoints.map(bp => (
                  <label 
                    key={bp.id} 
                    style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center', 
                      padding: '12px 16px', 
                      border: boardingPoint === bp.id ? '2px solid var(--primary-color)' : '1px solid var(--border)', 
                      borderRadius: '8px', 
                      cursor: 'pointer',
                      backgroundColor: boardingPoint === bp.id ? 'var(--bg-color)' : 'var(--white)',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <input 
                        type="radio" 
                        name="boardingPoint" 
                        value={bp.id} 
                        checked={boardingPoint === bp.id} 
                        onChange={(e) => setBoardingPoint(e.target.value)} 
                        style={{ width: '18px', height: '18px', accentColor: 'var(--primary-color)' }}
                      />
                      <span style={{ fontWeight: boardingPoint === bp.id ? '600' : '400' }}>{bp.name}</span>
                    </div>
                    <span style={{ fontWeight: 'bold', color: 'var(--text-dark)' }}>{bp.time}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Dropping Points */}
            <div>
              <h4 style={{ color: 'var(--primary-color)', marginBottom: '1rem', borderBottom: '2px solid var(--border)', paddingBottom: '0.5rem' }}>Where will you drop?</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {dummyDroppingPoints.map(dp => (
                  <label 
                    key={dp.id} 
                    style={{ 
                      display: 'flex', 
                      justifyContent: 'space-between', 
                      alignItems: 'center', 
                      padding: '12px 16px', 
                      border: droppingPoint === dp.id ? '2px solid var(--primary-color)' : '1px solid var(--border)', 
                      borderRadius: '8px', 
                      cursor: 'pointer',
                      backgroundColor: droppingPoint === dp.id ? 'var(--bg-color)' : 'var(--white)',
                      transition: 'all 0.2s'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <input 
                        type="radio" 
                        name="droppingPoint" 
                        value={dp.id} 
                        checked={droppingPoint === dp.id} 
                        onChange={(e) => setDroppingPoint(e.target.value)} 
                        style={{ width: '18px', height: '18px', accentColor: 'var(--primary-color)' }}
                      />
                      <span style={{ fontWeight: droppingPoint === dp.id ? '600' : '400' }}>{dp.name}</span>
                    </div>
                    <span style={{ fontWeight: 'bold', color: 'var(--text-dark)' }}>{dp.time}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div style={{ textAlign: 'right' }}>
            <button 
              className="btn-primary" 
              onClick={handleProceedToDetails}
              disabled={!boardingPoint || !droppingPoint}
              style={{ opacity: (!boardingPoint || !droppingPoint) ? 0.6 : 1, padding: '12px 24px' }}
            >
              Proceed to Passenger Details
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleFinalProceed} className="passenger-details-form" style={{ maxWidth: '800px', margin: '0 auto' }}>
          <div className="card mb-8">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3 style={{ fontSize: '1.5rem', margin: 0 }}>Passenger Details</h3>
              <button type="button" onClick={() => setStep('boarding')} className="btn-secondary" style={{ padding: '6px 12px', fontSize: '0.85rem' }}>Modify Boarding/Dropping</button>
            </div>
            
            {passengerDetails.map((passenger, index) => (
              <div key={index} style={{ marginBottom: '1.5rem', paddingBottom: '1.5rem', borderBottom: index < passengerDetails.length - 1 ? '1px solid var(--border)' : 'none' }}>
                <h4 style={{ marginBottom: '1rem', color: 'var(--primary-color)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ background: passenger.gender === 'M' ? '#ebf8ff' : '#fce7f3', color: passenger.gender === 'M' ? '#3b82f6' : '#db2777', width: '28px', height: '28px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', fontSize: '0.9rem' }}>
                    {passenger.gender}
                  </span>
                  Seat {passenger.seatNumber}
                </h4>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                  <div>
                    <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', color: 'var(--text-light)' }}>Name</label>
                    <input 
                      type="text" 
                      required 
                      value={passenger.name} 
                      onChange={(e) => handlePassengerChange(index, 'name', e.target.value)}
                      placeholder="Passenger Name"
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}
                    />
                  </div>
                  <div>
                    <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', color: 'var(--text-light)' }}>Age</label>
                    <input 
                      type="number" 
                      required 
                      min="1"
                      max="120"
                      value={passenger.age} 
                      onChange={(e) => handlePassengerChange(index, 'age', e.target.value)}
                      placeholder="Age"
                      style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}
                    />
                  </div>
                </div>
                
                <div style={{ marginTop: '1rem' }}>
                  <label style={{ display: 'block', marginBottom: '8px', fontSize: '0.9rem', color: 'var(--text-light)' }}>Gender</label>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', padding: '10px 16px', border: passenger.gender === 'M' ? '2px solid #3b82f6' : '1px solid var(--border)', borderRadius: '8px', backgroundColor: passenger.gender === 'M' ? '#ebf8ff' : 'var(--white)', flex: 1, justifyContent: 'center', transition: 'all 0.2s' }}>
                      <input 
                        type="radio" 
                        name={`gender-${index}`} 
                        value="M" 
                        checked={passenger.gender === 'M'} 
                        onChange={() => handlePassengerChange(index, 'gender', 'M')}
                        style={{ display: 'none' }}
                      />
                      <span style={{ fontWeight: passenger.gender === 'M' ? '600' : '400', color: passenger.gender === 'M' ? '#3b82f6' : 'var(--text-dark)' }}>Male</span>
                    </label>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer', padding: '10px 16px', border: passenger.gender === 'F' ? '2px solid #db2777' : '1px solid var(--border)', borderRadius: '8px', backgroundColor: passenger.gender === 'F' ? '#fdf2f8' : 'var(--white)', flex: 1, justifyContent: 'center', transition: 'all 0.2s' }}>
                      <input 
                        type="radio" 
                        name={`gender-${index}`} 
                        value="F" 
                        checked={passenger.gender === 'F'} 
                        onChange={() => handlePassengerChange(index, 'gender', 'F')}
                        style={{ display: 'none' }}
                      />
                      <span style={{ fontWeight: passenger.gender === 'F' ? '600' : '400', color: passenger.gender === 'F' ? '#db2777' : 'var(--text-dark)' }}>Female</span>
                    </label>
                  </div>
                </div>
                
              </div>
            ))}
          </div>

          <div className="card mb-8">
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1.5rem' }}>Contact Details</h3>
            <p style={{ color: 'var(--text-light)', marginBottom: '1rem', fontSize: '0.9rem' }}>Ticket will be sent to these details.</p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', color: 'var(--text-light)' }}>Email</label>
                <input 
                  type="email" 
                  required 
                  value={contactInfo.email} 
                  onChange={(e) => setContactInfo({...contactInfo, email: e.target.value})}
                  placeholder="Email ID"
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}
                />
              </div>
              <div>
                <label style={{ display: 'block', marginBottom: '4px', fontSize: '0.9rem', color: 'var(--text-light)' }}>Phone Number</label>
                <input 
                  type="tel" 
                  required 
                  value={contactInfo.phone} 
                  onChange={(e) => setContactInfo({...contactInfo, phone: e.target.value})}
                  placeholder="Mobile Number"
                  style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid var(--border)' }}
                />
              </div>
            </div>
          </div>

          <div className="card text-center">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <span style={{ fontSize: '1.2rem', fontWeight: '500' }}>Total Amount</span>
              <span style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--primary-color)' }}>₹{selectedSeats.length * seatPrice}</span>
            </div>
            <button type="submit" className="btn-primary" style={{ width: '100%', padding: '12px' }}>
              Proceed to Payment
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default SeatSelection;
