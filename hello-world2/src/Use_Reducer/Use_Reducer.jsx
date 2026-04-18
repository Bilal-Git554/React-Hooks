import {useReducer} from 'react';
const Multiply="MULTIPLY";
const Divide="DIVIDE";
const Reset="RESET";

const initialValue=1;
const reducer=(state,action)=>
{
  switch(action.type)
  {
    case Multiply:
    return state *2;
    case Divide:
    return state/2;
    case Reset:
    return initialValue;
    default :
    return state;
  }
}
const lazy=(initialValue)=>
{
 const Get=localStorage.getItem("count")
 if(Get!==null)
 {
  const parse=parseInt(Get);
  return (
    parse
  )
 }
else{
  return (
    initialValue
  )
}
}
function Reducer()
{
  const [count,sender]=useReducer(reducer,initialValue,lazy)
    return(
        <div>
            <h2>Count: {count}</h2>
            <button onClick={()=>sender({type:Multiply})}>Multiply</button>
            <button onClick={()=>sender({type:Divide})}>Divide</button>
            <button onClick={()=>sender({type:Reset})}>Reset</button>
        </div>
    )
}
export default Reducer;