




// import Display from './Display';

// const App = () =>{
//   let x=5;
//   let message="";

//   if (x>2) {
//     message=  "Within the Limit"
//   }
//   else {
//     message = "Not Within the Limit";
//   }
//   return(
//     <div style={{padding: '20px', fontFamily: 'Arial', color:'red'}}>
//       <h1>React Day 1 Task</h1>
//       <p>The number is: {x}</p><br></br>
//       <h3>status: {message}</h3>
//     </div>
//   )
// }


// const App= ()=>{
//   return(
//     <div>
//       <h1>Welcome, Enjoy your Meal</h1>
//       <Display Main ="Large pizaa" Toppings="Chicken" Dip="Cheese" />
//       <Display Main ="Medium pizaa" Toppings="Mutton" Dip="Butter"/>
//       <Display Main ="Small pizaa" Toppings="Beef" Dip="Butter"/>
//       <Display Main ="Extra Small pizaa" Chilli="Chicken" Dip="Mayo"/>
//     </div>

    
//   )
// }
// export default App;
// const App=()=>{
// const [patient, SetPatient] = useState("");
// const [calllog,SetCalllog]=useState(0);
// const call=()=>{
//   SetCalllog(calllog+1);
// }
// return(
//   <div> <h1>AR production Count</h1>

// <input 
//         placeholder='Patient Name' 
//         type='text' 
//         onChange={(e) => SetPatient(e.target.value)} 
//       />
// <br/>

// <button onClick={call}>Add +</button>

// <h1>PatientName {patient}</h1>
// <h1>Callcount {calllog}</h1>
//  </div>

 
//   )
// }



// export default App;

//-----//

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Student from './Student';
import Trainer from './Trainer'
// const App = ()=>{
//    <BrowserRouter>
//    <Link to="/Student">Student DashBoard</Link>
//    <Link to="/Trainer">Trainer DashBoard</Link>
//    <Routes>
//        < Route path="/Student" element={
//         <student id="S001"
//                  Name="Alister"
//                  Batch="Front END"> 
//                  <p>Learning: React</p>      
//        }       
//         >
//         <Route path="/Trainer" element={
//           <Tainer id="S001" Name="Tainer" Role="FR">
//           <p>Outcoming: React</p> 
//         }
//         >
//    </Routes>
//    </BrowserRouter>

// }

//  export default App;


 const App = () => {
  return ( // <--- Intha return kandippa venum!
    <BrowserRouter>
      <nav>
        <Link to="/Student">Student DashBoard</Link> | 
        <Link to="/Trainer">Trainer DashBoard</Link>
      </nav>

      <Routes>
        <Route path="/Student" element={
          
          <Student id="S001" Name="Alister" Batch="Front END">
             <p>Learning: React</p> 
          </Student>
        } />

        <Route path="/Trainer" element={
          <Trainer id="T001" Name="Teacher" Role="FR">
             <p>Outcoming: React</p> 
          </Trainer>
        } />
      </Routes>
    </BrowserRouter>
  );
}

export default App;











    


