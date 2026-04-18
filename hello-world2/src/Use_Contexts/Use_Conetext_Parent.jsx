import { context } from './Use_Context_Creation.jsx';
import { context2 } from './Use_Context_Creation.jsx';
import Child_1_Context from './Use_Context_Child_1.jsx';
import Child_2_Context from './Use_Context_Child_2.jsx';
function Parent_Context({user1})
{
    const user2={name:"Walter",age:53,prof:"Meth_Cook",dob:"30-11-2005",status:false}
    return(
       <context.Provider value={user1}>
       <context2.Provider value={user2}>
        <Child_1_Context />
        <Child_2_Context />
        </context2.Provider>
       </context.Provider>
    )
}
export default Parent_Context;