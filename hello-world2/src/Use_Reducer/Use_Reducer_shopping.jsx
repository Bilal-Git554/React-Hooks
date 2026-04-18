import {useReducer} from 'react';
const Add="Add";
const Clear_Cart="Clear_Cart";
const Remove="Remove";
const Add_New_Item="Add_New_Item";
const initial=[{product_id:3536,product_name:"Soap",product_price:99.9,count:0},
    {product_id:7271,product_name:"Detergent",product_price:199.9,count:0},
    {product_id:8192,product_name:"Liquid",product_price:299.9,count:0}
]

const reducer=(state,action)=>
{
    switch(action.type)
    {
     case Add:
      return(
        state.map((item)=>
        {
            if(action.payload==item.product_id)
            {
                return{
                   ...item,
                   count:item.count+1
                }
            }
            return(
                item
            )
        })
      )
      case Remove:
        return(
        state.map((item)=>
        {
            if(action.payload==item.product_id)
            {
                return{
                   ...item,
                   count:item.count-1
                }
            }
            return(
                item
            )
        })
      )
        case Clear_Cart:
            return(
                state.map((item)=>{
                  return{
                    ...item,
                    count:0
    }})
            )
        case Add_New_Item:
            return[
                ...state,
                action.payload
            ]
      default:
        return state
    }
}
function Reducer_Shopping()
{
    const [ui,dispatch]=useReducer(reducer,initial)
    const totalCount=ui.reduce((sum,item)=>
    {
        return sum + item.count
    },0)
    const totalAmount=ui.reduce((sum,item)=>
    {
        return sum + item.product_price * item.count
    },0)
return(
    <div>
     <Show_Products ui={ui} dispatch={dispatch}/>
     <Cart Total_Items={totalCount} Total_Amount={totalAmount} dispatch={dispatch}/>
    </div>
)
}

function Show_Products(props)
{
    return(
        <div>
             <h2>UseReducer Shopping</h2>
      {
       props.ui.map((item)=>
   
            <div key={item.product_id}>
             <h2>Product Name: {item.product_name}</h2>
             <h2>Product Id: {item.product_id}</h2>
             <h2>Product Price: {item.product_price}</h2>
             <h2>Count: {item.count}</h2>
             <button onClick={()=>props.dispatch({type:Add,payload:item.product_id})}><h2>{"+"}</h2></button>
             <button onClick={()=>props.dispatch({type:Remove,payload:item.product_id})}><h2>{"-"}</h2></button>
             <button onClick={()=>props.dispatch({type:Add_New_Item,payload:{product_id:6521,product_name:"Floor-Cleaner",product_price:101.9,count:0}})}>New_Product</button>
             <h2>{"======================================="}</h2>
            </div>
        )
      }
        </div>
    )
}

function Cart(props)
{
    
    return(
        <div>
            <h2>This is Cart Section</h2>
            <h2>No.Of.Items: {props.Total_Items}</h2>
            <h2>Total_Amount: {props.Total_Amount.toFixed(1)}</h2>
            <button onClick={()=>props.dispatch({type:Clear_Cart},(alert(`Your Order of Items: ${props.Total_Items} and the Amount is: $${props.Total_Amount} and Once again Thank For Shopping With US!! 🙏`)))}>Clear Cart</button>            
        </div>
    )
}
export default Reducer_Shopping;