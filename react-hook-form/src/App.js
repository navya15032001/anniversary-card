// import React, { useState } from 'react';

// const App = () => {
//   const [isOpen, setIsOpen] = useState(false);
//   const toggleDropdown = () => {
//     setIsOpen(!isOpen);
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Handle form submission here
//   };

//   return (
//     <div>
//       <center>
        
//       <button onClick={toggleDropdown}>Job Requirements</button>
//       </center>
//       {isOpen && (
//         <center>
//         <form onSubmit={handleSubmit} className="dropdown-form">
//           <input type="text" name="name" placeholder="Name" />
//           <input type="text" name="MobileNumber" placeholder='MobileNumber'/>
//           <input type="email" name="email" placeholder="Email" />
//           <button type="submit">Submit</button>
//         </form>
//         </center>
//       )}
//     </div>
//   );
// }

// export default App;
import * as React from "react";
import {useForm} from "react-hook-form";


import './style.css';

 let renderCount=0;
export default function App() 
{
  const {register, handleSubmit} = useForm();
  renderCount++;

  return (
    <div>
       <header 
      renderCount={renderCount}
      description="performant, flexible and extensible forms with easy-to-use validation"
      ></header> 

      <form
      onsubmit = {handleSubmit((data) => {
      console.log(data);
      })}
    >
        <input {...register("firstName",{required:true})} placeholder="First Name"/>
        <input {...register("lastName", {required:true,minLength:4})} placeholder="lastName"/>
        <input type="submit"/>
        </form>
       
       
    </div>
  );
}



