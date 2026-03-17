import React, { useState } from 'react';
import { X, Mail, Lock, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import './LoginModal.css';

interface LoginModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const LoginModal: React.FC<LoginModalProps> = ({ isOpen, onClose }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login, register } = useAuth();

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    
    try {
      if (isLogin) {
        await login(email, password);
      } else {
        await register(name || "User", email, password);
      }
      onClose();
    } catch (err: any) {
      setError(err.message || "Failed to authenticate");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content card">
        <button className="close-btn" onClick={onClose}>
          <X size={24} />
        </button>
        
        <h2 className="modal-title">{isLogin ? 'Welcome Back' : 'Create an Account'}</h2>
        <p className="modal-subtitle">
          {isLogin ? 'Login to manage your bookings and explore faster.' : 'Join Speed Bus today for the best travel experience.'}
        </p>

        <form className="modal-form" onSubmit={handleSubmit}>
          {error && <div style={{ color: 'var(--error)', backgroundColor: 'rgba(239, 68, 68, 0.1)', padding: '10px', borderRadius: '4px', fontSize: '0.9rem', textAlign: 'center' }}>{error}</div>}
          
          {!isLogin && (
            <div className="form-group">
              <label><User size={16} /> Full Name</label>
              <input type="text" placeholder="John Doe" value={name} onChange={(e) => setName(e.target.value)} required />
            </div>
          )}
          
          <div className="form-group">
            <label><Mail size={16} /> Email Address</label>
            <input type="email" placeholder="you@example.com" value={email} onChange={(e) => setEmail(e.target.value)} required />
          </div>

          <div className="form-group">
            <label><Lock size={16} /> Password</label>
            <input type="password" placeholder="••••••••" value={password} onChange={(e) => setPassword(e.target.value)} required />
          </div>

          <button type="submit" className="btn-primary w-100" disabled={loading}>
            {loading ? 'Processing...' : (isLogin ? 'Login' : 'Register')}
          </button>
        </form>

        <div className="modal-footer">
          {isLogin ? (
            <p>Don't have an account? <span className="highlight-link" onClick={() => setIsLogin(false)}>Sign up</span></p>
          ) : (
            <p>Already have an account? <span className="highlight-link" onClick={() => setIsLogin(true)}>Log in</span></p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
