import { useState , useReducer } from 'react';
import styles from './State_Reducer_Styles.module.css';
const ADD="ADD";
const SUB="SUB";
const MUL="MUL";
const DIV="DIV";
const RESET="RESET";
const initialValue=1;

const lazyinitial=(initialValue)=>
{
return(
    initialValue
)
}

const reducer=(state,action)=>
{
    switch(action.type)
    {
        case ADD:
        return (state + action.payload);
        case SUB:
        return (state - action.payload);
        case MUL:
        return (state * action.payload);
        case DIV:
        return (state / action.payload);
        case RESET:
        return (initialValue);
        default :
        return (initialValue);
    }
}

function State_Reducer()
{
    const [input,setinput]=useState("");
    const [ui,dispatch]=useReducer(reducer,initialValue,lazyinitial)

    const user_input=(e)=>
    {
        setinput(e.target.value)
    }

    const dispatch_Add=()=>
    {   if(!!check_input())
        {
         return 
        }
        dispatch({type:ADD,payload:Number(input)})
        setinput("");
    }

    const dispatch_Sub=()=>
    {    if(!check_input())
        {
         return 
        }
        dispatch({type:SUB,payload:Number(input)})
        setinput("");
    }

    const dispatch_Mul=()=>
    {    if(!check_input())
        {
         return 
        }
        dispatch({type:MUL,payload:Number(input)})
        setinput("");
    }

    const dispatch_Div=()=>
    {   if(!check_input())
        {
         return
        }
        dispatch({type:DIV,payload:Number(input)})
        setinput("");
    }

    const dispatch_Reset=()=>
    {
        
        dispatch({type:RESET})
    }
    
    const check_input=()=>
    {
        if(input==="")
        {
            alert("This Field Cannot Be Empty.")
            setinput("")
            return false;
        }
        if(isNaN(input))
        {
            alert("Enter Number in the Given Field.")
            setinput("");
            return false;
        }
        return true;
    }
    return(
      <div>
       <input type="text" placeholder="Enter a Number" value={input} onChange={user_input} />
       <h2>The Input Box Status: {input ? input : "No Numbers Entered Yet."}</h2>
       <h2>The Current Count is: {ui}</h2>
       <button className={`${styles.all} ${styles.add}`} onClick={dispatch_Add}>ADDITION</button>
       <button className={`${styles.all} ${styles.sub}`} onClick={dispatch_Sub}>SUBTRACTION</button>
       <button className={`${styles.all} ${styles.mul}`} onClick={dispatch_Mul}>MULTIPLICATION</button>
       <button className={`${styles.all} ${styles.div}`} onClick={dispatch_Div}>DIVISION</button>
       <button className={`${styles.all} ${styles.reset}`} onClick={dispatch_Reset}>RESET</button>
      </div>
    )
}
export default State_Reducer;