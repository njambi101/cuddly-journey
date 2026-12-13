import {  MoodBoardItem } from '../moodboard';

import './App.css'

function App() {
 return (
   <>
     <h1>Hello</h1>
     <div>
       <h1 className="mood-board-heading"> Destination Mood Board.</h1>
       <div className="mood-board">
         <MoodBoardItem
          />
       </div>
     </div>
     ;
   </>
 );
}

export default App
