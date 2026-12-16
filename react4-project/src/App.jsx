import {  MoodBoardItem } from '../moodboard';

import './App.css'

function App() {
    function handleClick () {
      console.log("how are you")
    }
 return (
   <>
    <button onClick={handleClick}> click me</button>
     <h1>Hello</h1>
   

   </>
 );
}

export default App
