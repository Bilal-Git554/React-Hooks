import { useState } from 'react';
function Practice_()
{    
    const [msg,setmsg]=useState("");
    const text_Changes=(event)=>
    {
        setmsg(event.target.value);
    }
    const clear=()=>
    {
        setmsg("");
        storing();
    }
    const storing=()=>
        {
            localStorage.setItem("input_box",msg)
        }
    const storage=()=>
    {
        const stored=localStorage.getItem("input_box");
        console.log(stored)
    }
    const clear_storage=()=>
    {
       return localStorage.clear();
    }
    
    return(
        <div>
            <input type="text" placeholder="Write Here" value={msg} onChange={text_Changes} />
            <h2>The Message is: {msg ? msg : "You Did Not Type Anything!"} </h2>
            <button onClick={clear}>Clear</button>
            <button onClick={storage} style={{margin:"20px"}}>Show Stored Item </button>
            <button onClick={clear_storage}>Clear Local Storage</button>
        </div>
    )
}
export default Practice_;