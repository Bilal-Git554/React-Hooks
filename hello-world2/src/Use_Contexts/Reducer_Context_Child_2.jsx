import { useContext } from "react";
import { ReducerContext } from "./Reducer_Context_Creation.jsx";
import { ADD, SUB, MUL, DIV, RESET } from "./Reducer_Context_Provider.jsx";
function Reducer_Context_Child_2()
{
    const {ui,dispatch} = useContext(ReducerContext);
    return(
        <div>
            This is Reducer Child 2
            <h2>The Current Count is: {ui}</h2>
            <button onClick={()=>dispatch({type:ADD})} style={{marginLeft: "10px"}}>Addition</button>
            <button onClick={()=>dispatch({type:SUB})} style={{marginLeft: "10px"}}>Subtraction</button>
            <button onClick={()=>dispatch({type:MUL})} style={{marginLeft: "10px"}}>Multiplication</button>
            <button onClick={()=>dispatch({type:DIV})} style={{marginLeft: "10px"}}>Division</button>
            <button onClick={()=>dispatch({type:RESET})} style={{marginLeft: "10px"}}>Reset</button>
        </div>
    )
}
export default Reducer_Context_Child_2;