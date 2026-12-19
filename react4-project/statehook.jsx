import { useState } from "react";

export function ToggleButton () {
    const [ison, setison] = useState(false)
    return(
        <button onClick={() => setison(!ison)}>{ison? 'on' :'off'}</button>
    )
}


export function ToDoList(){
    const [student, setstudent] = useState({fname: "grace",
                                            year: 2003,
                                            gender: "male" })
    
    function handleyearchange (e){
        
        setstudent(s => ({...s, year:e.target.value}))
    }   
    
    function handlefname (e) {
        setstudent(p => ({...p, fname:e.target.value}))
    }

    function handlegender (e) {
        setstudent(s => ({...s, gender:e.target.value}))
    }
    const [todos, settodos] =useState({todo:"write your todo here",
                                     date: "20/12/26" })
        function handletodo(e){
            settodos(t => ({...t, todo: e.target.value}))
        }
    return (
      <div>
        <p>{todos.todo}</p>
        <input type="text" onChange={handletodo} />
        <p>
          Welcome {student.fname} and your year of birth is {student.year} and
          you gender is {student.gender}
        </p>
        <p>{student.year}</p>
        <div>
          <input
            type="number"
            value={student.year}
            onChange={handleyearchange}
          />
          <br />
          <br />
          <input type="text" value={student.fname} onChange={handlefname}/>
          <br />
          <br />
          <input type="text" value={student.gender}  onChange={handlegender}/>
        </div>
      </div>
    );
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