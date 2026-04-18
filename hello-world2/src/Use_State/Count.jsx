import {useState} from 'react';
function Counting({name})
{
    const [count,setCount]=useState(0);
    const handle_click=()=>
    {
        setCount(count+1);
    }
    const time_out=()=>
    {
        console.log("Hey!Wait for 5 Seconds");
        setTimeout(()=>
    {
        console.log("Hi This is a Timeout Function Executed after 5 Seconds");
    
    },5000)
    }
    return(
        <>
    <button onClick={handle_click} style={{margin: "10px"}}>{name}</button>
    <h2>{count}</h2>
    <button onClick={time_out} style={{margin: "10px"}}>TimeOut</button>        
    </>
    )
}
export default Counting;