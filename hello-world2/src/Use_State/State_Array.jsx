import {useState} from 'react';
function StateArray() {
    const [Student,setStudent]=useState([
        {id:165,name:"Aswin",age:19,dept:"B.com",status:false},
        {id:166,name:"Rakesh",age:21,dept:"BBA",status:false},
        {id:167,name:"Suresh",age:18,dept:"B.Tech",status:false}
    ])
    const add=()=>
    {
        const new_Student=
        {
            id:175,
            name:"Vinay",
            age:20,
            dept:"Bsc",
            status:false
        }
        setStudent(prev=>[...prev,new_Student])
    }

    const remove=(id)=>
    {
       setStudent(prev=>prev.filter((item)=>{
        return item.id !== id;
       }))
    }
    
    const toggle=(id)=>
    {
        setStudent(prev=>prev.map((item)=>
        {
            if(id===item.id)
            {
                return{
                    ...item,
                    status:!item.status
                }
            }
            return(
                item
            )
        }))
    }
   
    return(
         <>
         <h2>This is UseState Array </h2>
         {
                    Student.map((item)=>
                    {
                        return(
                             <div key={item.id}>
                                <h2 style={{textDecoration: item.status? "none" : "Line-through"}}>
                                    Name: {item.name}</h2>
                                <h2>Age: {item.age}</h2>
                                <h2>Department: {item.dept}</h2>
                                <h2>Id: {item.id}</h2>
                                <button onClick={add}>Add More</button>
                                <button onClick={()=>remove(item.id)}>Remove</button>
                                <button onClick={()=>toggle(item.id)}>{item.status ? "Current" : "Passed-Out"}</button>
                                <h2>{"=============================="}</h2>
                             </div>
                        )
                    })
         }
         </>
    )
}
export default StateArray;