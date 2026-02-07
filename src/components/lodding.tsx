import React from 'react';

const Lodding: React.FC = () => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '50vh' }}>
      <div className="spinner">Loading posts...</div>
    </div>
  );
};

export default Lodding;