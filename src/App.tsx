import React from 'react';
import AppRoutes from './Routing/Routes';
import './App.css';


const App: React.FC = () => {
  return (
    <div className="app-container">
      <AppRoutes />
    </div>
  );
};

export default App;