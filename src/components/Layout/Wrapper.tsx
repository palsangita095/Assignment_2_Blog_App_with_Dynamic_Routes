import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

interface WrapperProps { children: React.ReactNode; }

const Wrapper: React.FC<WrapperProps> = ({ children }) => {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Navbar />
      <main style={{ flex: '1 0 auto' }}>
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Wrapper;