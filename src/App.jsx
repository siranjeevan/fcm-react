import React from 'react';
import { Toaster } from 'react-hot-toast';
import FCMTester from './components/FCMTester';
import './index.css';

function App() {
  return (
    <div className="app-container">
      <FCMTester />
      <Toaster position="top-right" />
    </div>
  );
}

export default App;
