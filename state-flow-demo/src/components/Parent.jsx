import { useState } from 'react';
import Child from './Child';
import Display from './Display';

const Parent = () => {
  const [message, setMessage] = useState("Initial State");

  const handleUpdate = (newMessage) => {
    setMessage(newMessage);
  };

  return (
    <div style={{ border: '2px solid grey', padding: '20px', margin: '10px' }}>
      <h1>Parent Component</h1>
      <p>State Value: <strong>{message}</strong></p>
      <hr />
      {}
      <div style={{ display: 'flex', gap: '20px' }}>
        <Child onUpdate={handleUpdate} />
        <Display data={message} />
      </div>
    </div>
  );
};

export default Parent;