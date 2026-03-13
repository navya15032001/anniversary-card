import React from "react";
import {useForm} from "react-hook-form"



function App() {
  const {register, handleSubmit, errors } = useForm();
  const onSubmit =(data) =>{
    console.log(data);
  }
  
  return (
    <div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <center>
        <h1>
          JobRequirements
        </h1>
        <div className="field">
          <div>
        <label>Name</label>
        <div>
         <input type="text"
                name="name"
                placeholder="Name"
                ref={register} />
                </div>
          </div>
          </div>
          <div>
            <div>
          <label>Mobile NUmber</label>
          <div>
          <input type="text" 
                 name="MobileNumber"
                  placeholder="MobileNumber"
                  ref={register}/>
                  </div>
                  </div>
                  </div>
          <label>Email</label>
          <div>
          <input type="text"
                 name="Email"
                 placeholder="Email"
                 ref={register}/>
                 </div>
                 <div>
                 <button >Submit</button>
                 </div>
                 </center>  
        </form>

        
    </div>  
   
   
   
   
  );
}

export default App;
    