import { useReducer } from "react";
const Add="Add";
const Remove="Remove";
const Toggle="Toggle";

const initial_State=[{id:1,name:"Jonathan",role:false},
 {id:2,name:"Mark",role:false}   
]

const reducer=(state,action)=>
{
    switch(action.type)
    {
        case Add:
      return [
        ...state,
        action.payload
      ]
      case Remove:
        return(
            state.filter((item)=>
                action.payload !== item.id
             )
        )
       case Toggle:
        return(
          state.map((item)=>
          {
          if(action.payload==item.id)
          {
            return{
              ...item,
              role:!item.role
            }
          }
            return(
              item
            )
        }
          )
        )
      default:
        return(
            state
        )
    }
}
function Reducer_Array()
{
    const [ui,dispatch]=useReducer(reducer,initial_State)
  return(
      <div>
        <h2>This is UseReducer Array</h2>
        {
            ui.map((item)=>
            {
                return(
                <div key={item.id}>
                    <h2>Id: {item.id}</h2>
                    <h2>Name: {item.name}</h2>
                    <h2>Profession: {item.role ? "He is a Student 🧑‍🎓" : "He is a Worker 🧑‍💻"}</h2>
                    <button onClick={()=>dispatch({type:Remove,payload:item.id})}>Remove_Object</button>
                    <button onClick={()=>dispatch({type:Toggle,payload:item.id})}>Toggle_Object</button>
                    <button onClick={()=>dispatch({type:Add,payload:{id:3,name:"Martin",role:false}})}>Add_New_Object</button>               
                </div>
                )
            })
        }
      </div>
  )
}
export default Reducer_Array;