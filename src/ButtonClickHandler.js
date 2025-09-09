import React, { useState } from 'react';

const ButtonClickHandler = () => {
  const [message, setMessage] = useState('Click a button to see action');

  const handleGreet = () => {
    setMessage('Hello! You clicked Greet.');
  };

  const handleGoodbye = () => {
    setMessage('Goodbye! You clicked Exit.');
  };

  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h2>React Button Click Event Handler</h2>
      <p style={{ fontSize: '20px' }}>{message}</p>
      <button onClick={handleGreet} style={buttonStyle}>Greet</button>
      <button onClick={handleGoodbye} style={{ ...buttonStyle, backgroundColor: '#f44336' }}>Exit</button>
    </div>
  );
};

const buttonStyle = {
  margin: '10px',
  padding: '10px 20px',
  fontSize: '16px',
  borderRadius: '6px',
  backgroundColor: '#4CAF50',
  color: 'white',
  border: 'none',
  cursor: 'pointer',
};

export default ButtonClickHandler;
