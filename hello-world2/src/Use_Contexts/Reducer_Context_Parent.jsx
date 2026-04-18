import Reducer_Context_Provider from "./Reducer_Context_Provider";
import Reducer_Context_Child from "./Reducer_Context_Child";
function Reducer_Context_Parent() 
{
    return(
        <Reducer_Context_Provider>
            <Reducer_Context_Child />
        </Reducer_Context_Provider>
    )
}
export default Reducer_Context_Parent;