import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer style={{ padding: '1rem', marginTop: '2rem', borderTop: '1px solid #ccc', textAlign: 'center' }}>
      <p>&copy; {new Date().getFullYear()} Blog App Project</p>
    </footer>
  );
};

export default Footer;