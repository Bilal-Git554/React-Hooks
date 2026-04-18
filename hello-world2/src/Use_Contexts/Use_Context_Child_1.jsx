import { useContext } from "react";
import { context } from './Use_Context_Creation.jsx';
function Child_1_Context()
{
    const  data = useContext(context);
    
 return(
    <div>
        <h2>This is From Child One </h2>
        <h2>Name: {data.name}</h2>
        <h2>Age: {data.age}</h2>
        <h2>Date Of Birth: {data.dob}</h2>
        <h2>Profession: {data.prof}</h2>
        <h2>Status: {data.status ? "Hacking" : "Resting"}</h2>
        <h2>{"**********************************************"}</h2>
    </div>
 )
}
export default Child_1_Context; 