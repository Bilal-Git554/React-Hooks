import State_Context_Provider from "./State_Context_Provider";
import State_Context_Child from "./State_Context_Child";
function State_Context_Parent() 
    {
        return(
            <State_Context_Provider>
                <State_Context_Child />
            </State_Context_Provider>
        )
    }
    export default State_Context_Parent;