import React,{useRef} from 'react'

const App = () => {
  const data = useRef(null);
  const submitHandler = e =>{
    e.preventDefault();
    console.log(data.current.value);
  }
  return (
    <div>
      <center>
        <form onSubmit={submitHandler}>
          <input ref={data} type="text" placeholder="Enter your name" /><br/>
   <input type ="submit"></input>
        </form>
      </center>
    </div>
  )
}


export default App;
