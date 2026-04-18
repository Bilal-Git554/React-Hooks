import {useState} from 'react';
function Array()
{
    const [User,setUser]=useState([
        {name:"John",age:19,living:false},
    {name:"Jacob",age:20,living:false}])

    const Add=()=>
    {
        const new_={name:"Jason",age:21,living:false}
        setUser(prev=>[...prev,new_])
    }

    const Remove=(age)=>
    {
      setUser(prev=>prev.filter((item)=>
    {
      return (
        item.age !==age
      )
    }))
    }

   const Toggle=(age)=>
   {
    setUser(prev=>prev.map((item)=>
    {
        if(item.age==age)
        {
            return{
                ...item,
                living: !item.living
            }
        }
        return(
            item
        )
    }
    ))
   }

    return(
       <div>
        {
            User.map((item)=>
            {
                return(
                <div key={item.age}>
                  <h2 style={{textDecoration: item.living ? "Line-through":"none"}}>Name: {item.name}</h2>
                  <h2>Age: {item.age}</h2>
                  <h2>Living: {item.living}</h2>
                  <button onClick={Add}>Add New User</button>
                  <button onClick={()=>Remove(item.age)}>Remove</button>
                  <button onClick={()=>Toggle(item.age)}>{item.living ? "Alive" : "Dead"}</button>
                </div>
                )
            })
        }
       </div>
    )
}
export default Array;