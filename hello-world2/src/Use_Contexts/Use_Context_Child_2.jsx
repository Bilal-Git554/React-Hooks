import { useContext } from 'react';
import { context2 } from './Use_Context_Creation';
function Child_2_Context()
{
    const user2_2=useContext(context2);
    return(
        <div>
        <h2>This is From Child 2</h2>
        <h2>Name: {user2_2.name}</h2>
        <h2>Age: {user2_2.age}</h2>
        <h2>Date Of Birth: {user2_2.dob}</h2>
        <h2>Profession: {user2_2.prof}</h2>
        <h2>Status: {user2_2.status ? "Cooking Meth" : "Resting"}</h2>
        </div>
    )
}
export default Child_2_Context;