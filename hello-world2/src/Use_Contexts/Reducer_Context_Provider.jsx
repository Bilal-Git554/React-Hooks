import { useReducer } from 'react';
import { ReducerContext } from './Reducer_Context_Creation.jsx';

const initialValue = 1;
export const ADD = "ADD";
export const SUB = "SUB";
export const MUL = "MUL";
export const DIV = "DIV";
export const RESET = "RESET";

const lazy=(initialValue)=>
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
            return state + 1;
        case SUB:
            return state - 1;
        case MUL:
            return state * 2;
        case DIV:
            return state / 2;
        case RESET:
            return initialValue;
        default:
            return state;
    }
}


function Reducer_Context_Provider({children}) 
{
    const [ui,dispatch] = useReducer(reducer,initialValue,lazy);
    return(
          <ReducerContext.Provider value={{ui,dispatch}}>
            {children}
          </ReducerContext.Provider>
    )
}
export default Reducer_Context_Provider;