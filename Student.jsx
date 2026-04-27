// const Display =({Main, Toppings, Dip})=>{
//   return(
//     <div style={{border: '2px solid blue', 
//       padding: '10px', 
//       margin: '10px', 
//       borderRadius: '8px',
//       backgroundColor: '#f0f8ff'}}>
//        <h3>Select your Main : {Main}</h3>
//        <h3>Select your Toppings: {Toppings}</h3>
//        <h3>Select your Dip : {Dip}</h3>  
      
// {Main === "Large pizza" && <h1 style={{color: 'green'}}>You have some discount! </h1>}
 
// </div> 
//  )
// }
// export default Display;


// 1. Destructuring use panni 'id' and 'children'-ah vaanguroam
const Student = ({ id, children, Name }) => {
  return (
    <div style={{ border: '2px solid green', padding: '10px' }}>
      {/* 2. Props-la vandha 'id'-ah inga kaaturoam */}
      <h3>Student ID: {id}</h3> 
      <h3>Student Name: {Name}</h3>
      
      {/* 3. Parent anupuna extra message inga display aagum */}
      <div>{children}</div> 
    </div>
  );
};

export default Student;