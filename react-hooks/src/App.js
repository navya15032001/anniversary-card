import React from 'react';
import Hook3 from './components/Hook3';
// import logo from './logo.svg';
import './App.css';
// import ClassCounter from './components/ClassCounter';
// import HookCounterTwo from './components/HookCounterTwo';
// import HookCounter from './components/HookCounter';
// import HookCounterTwo from './components/HookCounterTwo';
// import HookCounterThree from './components/HookCountThree';
// import Hook3 from './components/Hook3';

export const UserContext = React.createContext();
const App = () => {
  return (   
    <div>
      <center>
        <UserContext.Provider value={"Skillhub"}>
          <Hook3/>
        </UserContext.Provider>
      </center>

    </div>  
    
  )
}

export default App;
