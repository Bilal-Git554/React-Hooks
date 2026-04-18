import { useContext } from 'react';
import { User_Context } from './State_Context_Creation';
function State_Context_Child_2() 
{ const {obj,setobj} = useContext(User_Context);
const Add_New_Item=()=>
{
    const new_item={name:"Dave",age:45};
    setobj(prev=>[...prev,new_item]);
}
const Add_Emoji=()=>
{
    const new_emoji={name:"😎",age:"2️⃣9️⃣"};
    setobj(prev=>[...prev,new_emoji]);
}
    return(
      <div>
        This is State Child 2
        {
            obj.map((item)=>
            {
                return(
                    <div key={item.age}>
                       <h2>Name: {item.name}</h2>
                       <h2>Age: {item.age}</h2>
                    </div>                
                    )
            })
        }
        <button onClick={Add_New_Item}>Add New Item</button>
        <button onClick={Add_Emoji}>Add Emoji 😁</button>
      </div>
    )
}
export default State_Context_Child_2;