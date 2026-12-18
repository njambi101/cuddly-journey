import { useState } from "react";

export function ToggleButton () {
    const [ison, setison] = useState(false)
    return(
        <button onClick={() => setison(!ison)}>{ison? 'on' :'off'}</button>
    )
}

export function ToDoList () {
    const [todo, settodo] = useState([])

    const [inputValue, setinputValue] = useState('')

    const addTodos = () => {
        if(inputValue.trim === " ") return;

        
    }
}








export function Count () {
    const [count, setcount] =useState(0)

    return(
        <div>
            <p>{count}</p>
            <button onClick={() => setcount(count + 1)}>+</button>
            <button onClick={() => setcount(count - 1)}>-</button>
            <button onClick={() => setcount(0)}>reset</button>
        </div>
    )
}



export function Display (){
    const [name, setName] = useState(" ")
    return (
      <div className="App">
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <p>Hello {name}</p>
      </div>
    );
}

export function Input(){
    const [used, setused] =useState("grace ");
    return (
      <>
        <input 
        type="text" 
        placeholder="enter your name here" 
        onChange={(e) => setused(e.target.value)}/>
        <p>{used}</p>
      </>
    );
}