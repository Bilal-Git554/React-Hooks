import { useReducer } from "react";
const Change_Count="Change_Count"
const Change_Name="Change_Name";
const Change_City="Change_City";
const Change_Country="Change_Country";
const Toggle="Toggle";

const state_initial={
    count:0,
    name:"Jesse PinkMan",
    city:"Mexico",
    country:"America",
    status:false
}
const reducer=(state,action)=>
{
  switch(action.type)
  {
    case Change_Count:
        return{...state,count:state.count+1}
    case Change_Name:
        return{...state,name:action.payload}
    case Change_City:
        return{...state,city:action.payload}
    case  Change_Country:
        return{...state,country:action.payload}
    case Toggle:
        return{...state,status:!state.status}
    default:
        return{state}
  }
}
function Reducer_Obj()
{
    const [Ui_part,dispatch]=useReducer(reducer,state_initial)
    return(
        <div>
           <h2>This is UseReducer Object</h2>
           <h2>Count: {Ui_part.count}</h2>
           <h2>Name: {Ui_part.name}</h2>
           <h2>City: {Ui_part.city}</h2>
           <h2>Country: {Ui_part.country}</h2>
            <h2>Status: {Ui_part.status ? "True" : "False"}</h2>
           <button onClick={()=>dispatch({type:Change_Count})}>Change Count</button>
           <button onClick={()=>dispatch({type:Toggle})}>Toggle</button>
           <button onClick={()=>dispatch({type:Change_Name,payload:"Walter White"})}>Change Name</button>
           <button onClick={()=>dispatch({type:Change_City,payload:"Berlin"})}>Change City</button>
           <button onClick={()=>dispatch({type:Change_Country,payload:"Germany"})}>Change Country</button>
        </div>
    )
}
export default Reducer_Obj;