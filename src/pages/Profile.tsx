import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, MapPin, Edit3, Save, Clock, Bell, Globe, HelpCircle, Settings, LogOut, Trash2, ChevronRight } from 'lucide-react';
import { db } from '../firebase/config';
import { doc, getDoc, setDoc } from 'firebase/firestore';

const Profile: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('profile');
  
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    address: ''
  });

  const [preferences, setPreferences] = useState({
    language: 'English',
    notifications: true,
    theme: 'Light'
  });

  useEffect(() => {
    const fetchProfile = async () => {
      if (user?.uid) {
        try {
          const docRef = doc(db, 'users', user.uid);
          const docSnap = await getDoc(docRef);
          
          if (docSnap.exists()) {
            const data = docSnap.data();
            setFormData({
              name: data.name || user.name || '',
              email: data.email || user.email || '',
              phone: data.phone || '',
              address: data.address || ''
            });
            if (data.preferences) {
              setPreferences(data.preferences);
            }
          } else {
             setFormData({
                name: user.name || '',
                email: user.email || '',
                phone: '',
                address: ''
             });
          }
        } catch (error) {
          console.error("Error fetching profile:", error);
        }
      }
      setIsLoading(false);
    };

    fetchProfile();
  }, [user]);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user?.uid) return;
    
    setIsSaving(true);
    try {
      await setDoc(doc(db, 'users', user.uid), {
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        address: formData.address,
        preferences: preferences,
        updatedAt: new Date()
      }, { merge: true });
      
      setIsEditing(false);
      alert('Profile updated and saved to Cloud successfully!');
    } catch (error) {
      console.error("Error updating profile:", error);
      alert('Failed to save profile.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleNotification = async () => {
    const newVal = !preferences.notifications;
    setPreferences(prev => ({ ...prev, notifications: newVal }));
    if(user?.uid) {
        await setDoc(doc(db, 'users', user.uid), { preferences: { ...preferences, notifications: newVal } }, { merge: true });
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
  };

  const handleDeleteAccount = async () => {
    if(window.confirm("Are you absolutely sure you want to delete your account? This action cannot be undone.")) {
      alert("Account deletion request initiated.");
      await logout();
      navigate('/');
    }
  };

  if (!user) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h2>Please log in to view your profile.</h2>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="container" style={{ padding: '4rem 1rem', textAlign: 'center' }}>
        <h3>Loading Profile Data...</h3>
      </div>
    );
  }

  const menuItems = [
    { id: 'profile', label: 'Personal Information', icon: <User size={20} /> },
    { id: 'bookings', label: 'Booking History', icon: <Clock size={20} /> },
    { id: 'preferences', label: 'Preferences', icon: <Globe size={20} /> },
    { id: 'help', label: 'Help & Support', icon: <HelpCircle size={20} /> },
    { id: 'settings', label: 'Account Settings', icon: <Settings size={20} /> },
  ];

  return (
    <div className="container" style={{ padding: '2rem 1rem', maxWidth: '1000px' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '2rem' }}>My Account</h2>

      <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap', alignItems: 'flex-start' }}>
        
        {/* Sidebar Menu */}
        <div className="card" style={{ flex: '1', minWidth: '250px', padding: '1rem 0' }}>
          <div style={{ textAlign: 'center', padding: '1rem', borderBottom: '1px solid var(--border)', marginBottom: '1rem' }}>
            <div style={{ width: '80px', height: '80px', backgroundColor: 'var(--primary-color)', color: 'white', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', margin: '0 auto 1rem', fontWeight: 'bold' }}>
              {formData.name.charAt(0)}
            </div>
            <h3 style={{ fontSize: '1.2rem', marginBottom: '0.2rem' }}>{formData.name}</h3>
            <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>{formData.email}</p>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column' }}>
            {menuItems.map(item => (
              <button 
                key={item.id}
                onClick={() => {
                  if (item.id === 'bookings') {
                    navigate('/bookings');
                  } else {
                    setActiveTab(item.id);
                  }
                }}
                style={{ 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'space-between',
                  padding: '1rem 1.5rem',
                  backgroundColor: activeTab === item.id ? 'rgba(37, 99, 235, 0.05)' : 'transparent',
                  color: activeTab === item.id ? 'var(--primary-color)' : 'var(--text-dark)',
                  border: 'none',
                  borderLeft: activeTab === item.id ? '4px solid var(--primary-color)' : '4px solid transparent',
                  cursor: 'pointer',
                  textAlign: 'left',
                  fontSize: '1rem',
                  fontWeight: activeTab === item.id ? '600' : '400',
                  transition: 'all 0.2s'
                }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                  {item.icon} {item.label}
                </span>
                <ChevronRight size={18} style={{ opacity: 0.5 }} />
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Content Area */}
        <div className="card" style={{ flex: '2', minWidth: '300px', padding: '2rem' }}>
          
          {/* PROFILE TAB */}
          {activeTab === 'profile' && (
            <>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.5rem' }}>Personal Information</h3>
                <button onClick={() => setIsEditing(!isEditing)} className="btn-secondary" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '8px 16px' }}>
                  {isEditing ? <><XIcon size={16} /> Cancel</> : <><Edit3 size={16} /> Edit</>}
                </button>
              </div>

              <form onSubmit={handleSaveProfile} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(120px, 1fr) 3fr', alignItems: 'center', gap: '1rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-light)' }}><User size={18} /> Name</label>
                  {isEditing ? <input type="text" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} /> : <p style={{ fontWeight: '500' }}>{formData.name}</p>}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(120px, 1fr) 3fr', alignItems: 'center', gap: '1rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-light)' }}><Mail size={18} /> Email</label>
                  {isEditing ? <input type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} /> : <p style={{ fontWeight: '500' }}>{formData.email}</p>}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(120px, 1fr) 3fr', alignItems: 'center', gap: '1rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-light)' }}><Phone size={18} /> Phone</label>
                  {isEditing ? <input type="text" value={formData.phone} placeholder="+91 0000000000" onChange={(e) => setFormData({...formData, phone: e.target.value})} /> : <p style={{ fontWeight: '500' }}>{formData.phone || 'Not provided'}</p>}
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(120px, 1fr) 3fr', alignItems: 'center', gap: '1rem' }}>
                  <label style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--text-light)' }}><MapPin size={18} /> Address</label>
                  {isEditing ? <textarea rows={2} value={formData.address} placeholder="City, Country" onChange={(e) => setFormData({...formData, address: e.target.value})} style={{ resize: 'vertical' }} /> : <p style={{ fontWeight: '500' }}>{formData.address || 'Not provided'}</p>}
                </div>
                {isEditing && (
                  <div style={{ textAlign: 'right', marginTop: '1rem' }}>
                    <button type="submit" className="btn-primary" disabled={isSaving} style={{ display: 'inline-flex', alignItems: 'center', gap: '8px' }}>
                      <Save size={18} /> {isSaving ? 'Saving...' : 'Save Changes'}
                    </button>
                  </div>
                )}
              </form>
            </>
          )}

          {/* PREFERENCES TAB */}
          {activeTab === 'preferences' && (
            <>
              <h3 style={{ fontSize: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>Preferences</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid #f0f0f0' }}>
                  <div>
                    <h4 style={{ fontWeight: '600', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}><Globe size={18} /> Language</h4>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Preferred language for the interface</p>
                  </div>
                  <div style={{ fontWeight: '500', display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {preferences.language} <ChevronRight size={16} />
                  </div>
                </div>

                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '1.5rem', borderBottom: '1px solid #f0f0f0' }}>
                  <div>
                    <h4 style={{ fontWeight: '600', marginBottom: '4px', display: 'flex', alignItems: 'center', gap: '8px' }}><Bell size={18} /> Notifications</h4>
                    <p style={{ color: 'var(--text-light)', fontSize: '0.9rem' }}>Receive email and SMS alerts for bookings</p>
                  </div>
                  <button 
                    onClick={handleToggleNotification}
                    style={{
                      width: '48px', height: '24px', borderRadius: '12px',
                      backgroundColor: preferences.notifications ? 'var(--success)' : '#e5e7eb',
                      border: 'none', position: 'relative', cursor: 'pointer', transition: 'all 0.3s'
                    }}
                  >
                    <div style={{
                      width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'white',
                      position: 'absolute', top: '2px', left: preferences.notifications ? '26px' : '2px',
                      transition: 'all 0.3s', boxShadow: '0 1px 3px rgba(0,0,0,0.2)'
                    }} />
                  </button>
                </div>
              </div>
            </>
          )}

          {/* HELP TAB */}
          {activeTab === 'help' && (
            <>
              <h3 style={{ fontSize: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>Help & Support</h3>
              <div style={{ textAlign: 'center', padding: '3rem 0' }}>
                <HelpCircle size={48} color="var(--primary-color)" style={{ marginBottom: '1rem' }} />
                <h4 style={{ fontSize: '1.2rem', marginBottom: '0.5rem' }}>Need assistance?</h4>
                <p style={{ color: 'var(--text-light)', marginBottom: '1.5rem', maxWidth: '400px', margin: '0 auto 1.5rem' }}>
                  Our support team is available 24/7 to help you with your booking queries, cancellations, and account issues.
                </p>
                <button className="btn-primary" onClick={() => alert('Support portal opening soon.')}>Contact Support</button>
              </div>
            </>
          )}

          {/* SETTINGS TAB */}
          {activeTab === 'settings' && (
            <>
              <h3 style={{ fontSize: '1.5rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem', marginBottom: '1.5rem' }}>Account Settings</h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <button 
                  onClick={handleLogout}
                  style={{ 
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                    padding: '1.2rem', backgroundColor: '#f9fafb', border: '1px solid var(--border)', 
                    borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', fontWeight: '500' 
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><LogOut size={20} /> Log Out</span>
                  <ChevronRight size={18} style={{ opacity: 0.5 }} />
                </button>

                <button 
                  onClick={handleDeleteAccount}
                  style={{ 
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                    padding: '1.2rem', backgroundColor: 'rgba(239, 68, 68, 0.05)', border: '1px solid rgba(239, 68, 68, 0.2)', 
                    borderRadius: '8px', cursor: 'pointer', fontSize: '1rem', fontWeight: '500', color: 'var(--error)' 
                  }}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '12px' }}><Trash2 size={20} /> Delete Account</span>
                  <ChevronRight size={18} style={{ opacity: 0.5 }} />
                </button>
              </div>
            </>
          )}

        </div>
      </div>
    </div>
  );
};

// Quick helper icon
const XIcon = ({ size }: { size: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 6 6 18"/><path d="m6 6 12 12"/></svg>
);

export default Profile;
