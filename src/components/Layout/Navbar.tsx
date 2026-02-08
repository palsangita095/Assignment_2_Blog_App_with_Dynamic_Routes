
import React from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  return (
    <nav style={{ 
      backgroundColor: '#0d6efd', 
      padding: '15px 50px', 
      display: 'flex', 
      justifyContent: 'flex-start', 
      alignItems: 'center',
      color: 'white'
    }}>
      <Link to="/" style={{ 
        color: 'white', 
        textDecoration: 'none', 
        fontWeight: 'bold', 
        fontSize: '1.5rem',
        marginRight: '30px' 
      }}>
        Navbar
      </Link>

      <div style={{ display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Home</Link>
        <Link to="/" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Blog Details</Link>
        <Link to="/Author" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Author</Link>
        <Link to="/Notfound" style={{ color: 'rgba(255,255,255,0.8)', textDecoration: 'none' }}>Unknown Link</Link>
      </div>
    </nav>
  );
};

export default Navbar;
