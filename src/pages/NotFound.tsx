import React from 'react';
import { Link } from 'react-router-dom';

const NotFound: React.FC = () => {
  return (
    <div style={{ textAlign: 'center', padding: '100px 20px' }}>
      <h1 style={{ fontSize: '6rem', color: 'var(--primary-purple)', margin: '0' }}>404</h1>
      <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Oops! Page Not Found</h2>
      <p style={{ color: 'var(--text-gray)', marginBottom: '30px' }}>
        The page you are looking for might have been removed or is temporarily unavailable.
      </p>
      <Link to="/" className="read-more-btn" style={{ textDecoration: 'none', background: 'var(--primary-purple)', color: 'white' }}>
        Go Back Home
      </Link>
    </div>
  );
};

export default NotFound;