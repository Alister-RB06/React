const Trainer = ({ id, Name, Role, children }) => {
  return (
    <div style={{ border: '2px solid green', padding: '10px' }}>

      <h3>Trainer ID: {id}</h3> 
      <h3>Tariner Name: {Name}</h3>
    
      <div>{children}</div> 
    </div>
  );
};

export default Trainer;