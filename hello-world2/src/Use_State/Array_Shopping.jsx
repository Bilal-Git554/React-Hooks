import { useState } from "react";
function Practice()
{
    const [Products,setProducts]=useState([{
        id:43,name:"Hamam",count:0,price:88},
    {id:88,name:"Neem_Shampoo",count:0,price:120}])

    const Add_Count=(id)=>
    {
      setProducts(prev=>prev.map((item)=>
    {
        if(id===item.id)
        return{
            ...item,
            count:item.count+1
        }
        return(
            item
        )
    }))
    }

  const clear=()=>
  {
    setProducts(prev=>prev.map((item)=>
    {
        return{
            ...item,
            count:0
        }
    }))
  }
    return(
        <>
        <Show_Products add_count={Add_Count} Products={Products}/>
         <Billing clear={clear} Products={Products}/> 
        </> 
    )
}
   function Show_Products(props)
   {
    return(
        <div>
            <h1>Products Section</h1>
            {
              props.Products.map((item)=>
            {
                return(
                    <div key={item.id}>
                        <h2>Name: {item.name}</h2>
                        <h2>Id: {item.id}</h2>
                        <h2>Price: {item.price}</h2>
                        <h2>Count: {item.count}</h2>
                        <button onClick={()=>props.add_count(item.id)}>Add_Soap</button>
                    </div>
                )
            })
            }
        </div>
    )
   }
   function Billing(props)
   {
    let items=0;
   for(let i=0;i<props.Products.length;i++)
   {
    items = items + props.Products[i].count
   }

   const price=props.Products.reduce((sum,item)=>
  {
   return sum + (item.count * item.price)     
  },0)
  
    return(
        <div>
            <h1>Billing Section</h1>
            <h2>Quantity: {items}</h2>
            <h2>Price: {price}</h2>
            <button onClick={()=>props.clear(alert(`The Quantity is ${items} and the Price is: $ ${price}`))}>Clear Cart</button>
        </div>
    )
   }

export default Practice;