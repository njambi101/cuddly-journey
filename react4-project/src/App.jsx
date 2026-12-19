import {  Input } from '../statehook';
import { useState } from 'react';
import { Display } from '../statehook';
import { Count } from '../statehook';
import { ToggleButton } from '../statehook';
import { ToDoList } from '../statehook';
import './App.css'

function App() {

 
    function handleClick () {
      console.log("how are you")
    }

    const [count, setCount] = useState(0)
    function add (){
      setCount (count +2)
    }

    const [user, setuser] = useState({
      name: "john doe",
      age: 31,
      city: "LA",

    })

    const handleAgeChange = (e) => {
      setuser((prevusr)=> ({
        ...prevusr,
      age : e.target.value,
     
      }))
    };
    const handleName = (e) => {
        setuser((prevuser) => ({
          ...prevuser,
          name : e.target.value,
        }))
    }
 return (
   <>
     <ToDoList /> 
     <ToggleButton /> <br />
     <Count /> <br />
     
     <Display />
     <Input />
     <button onClick={handleClick}> click me</button>
     <h1>Hello</h1>
     <p>{count}</p>
     <button onClick={add}>add</button>
     <div>
       <h1>User Profile</h1>
       <p>Name: {user.name}</p>
       <p>Age: {user.age}</p>
       <p>City: {user.city}</p>

       <h2>Update User Age </h2>
       <input type="number" value={user.age} onChange={handleAgeChange} />
       <h2>Update name:</h2>
       <input type="text" value={user.name} onChange={handleName} />
     </div>
   </>
 );
}

export default App
