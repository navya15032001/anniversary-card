
import React from 'react';

function App() {
  const [counter,setCounter ] = React.useState(0)
  const [number,setNumber] = React.useState(5)
  // const Factorial = fact(number);
  const Factorial = React.useMemo(()=> fact(number),[number])
  
  return (
   <center>
    Factorial : {Factorial}<br/>
    <button onClick={() =>setCounter(counter+1)}>Increment counter</button><br/>
    <button onClick={() =>setNumber(number+1)}>Increment number</button><br/>
    counter : {counter}
   </center>
  );
}


const fact = (n) =>{
  let answer = 1;
  for(var i=n; i>=1; i--){
    answer = answer*i;
  }
console.log('factorial function calling');
return answer;
}
export default App;
