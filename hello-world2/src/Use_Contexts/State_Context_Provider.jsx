import { useState } from "react";
import { User_Context } from "./State_Context_Creation";
function State_Context_Provider({children}) 
    {
        const [obj,setobj]=useState([{name:"Walter",age:53},{name:"Elliot",age:25},{name:"Bilal",age:30}]);
        return(
            <User_Context.Provider value={{obj,setobj}}>
                {children}
            </User_Context.Provider>
        )
    }
    export default State_Context_Provider;