const Display = ({ data }) => {
  return (
    <div style={{ border: '2px solid green', padding: '10px' }}>
      <h3>Display (Receiver)</h3>
      <p>Current Value: {data}</p>
    </div>
  );
};

export default Display;