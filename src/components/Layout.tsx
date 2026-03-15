import React from 'react';
import Navbar from './Navbar';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="layout">
      <Navbar />
      <main className="main-content">
        {children}
      </main>
      <footer className="footer pt-8 pb-8 text-center text-light" style={{ marginTop: 'auto', padding: '2rem 0', color: 'var(--text-light)', borderTop: '1px solid var(--border)' }}>
        <p>&copy; {new Date().getFullYear()} Speed Bus. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;
