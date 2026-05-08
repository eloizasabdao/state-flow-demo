const Child = ({ onUpdate }) => {
  return (
    <div style={{ border: '2px solid blue', padding: '10px' }}>
      <h3>Child (Updater)</h3>
      <button onClick={() => onUpdate("Updated from Child!")}>
        Change Parent State
      </button>
      <input 
        type="text" 
        placeholder="Type to sync..." 
        onChange={(e) => onUpdate(e.target.value)} 
      />
    </div>
  );
};

export default Child;