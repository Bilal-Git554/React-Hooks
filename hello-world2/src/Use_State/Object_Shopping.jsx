import {useState} from 'react';

function Shopping()
{
    const [Courses,setCourses]=useState({
        CSharp:0,Sql:0
    })

    const changeCsharp=()=>
    {
        setCourses({
            ...Courses,
            CSharp:Courses.CSharp+1
        })
    }

    const changeSql=()=>
    {
        setCourses({
            ...Courses,
            Sql: Courses.Sql+1
        })
    }

    const price={
        CSharp:49.99,
        Sql:39.99
    }

    const clear=()=>
    {
        setCourses({
            ...Courses,
            CSharp:0,
            Sql:0
        })
    }

    return(
        <div>
            <Product name="C#" price={price.CSharp} quantity={Courses.CSharp} add={changeCsharp} />
            <Product name="SQL" price={price.Sql} quantity={Courses.Sql} add={changeSql}/>
            <Cart price={price} count={Courses} clear={clear}/>
        </div>
    )
}

function Product(props)
{
    return(
        <div>
            <h2>This is Products Section</h2>
            <h3>Course Name: {props.name}</h3>
            <h3>Price:$ {props.price}</h3>
            <h3>Quantity: {props.quantity}</h3>
            <button onClick={props.add}>Order</button>
        </div>
    )
}

function Cart(props)
{
    const totalItems=props.count.CSharp + props.count.Sql
    const totalPrice=props.count.CSharp * props.price.CSharp +
                     props.count.Sql * props.price.Sql
    return(
        <div>
            <h2>This is Cart Section</h2>
            <h3>No.of.Item: {totalItems}</h3>
            <h3>Total Price:$ {totalPrice.toFixed(1)}</h3>
            <button onClick={()=>props.clear(alert(`Your Order has been Placed And the Amount is: $ ${totalPrice}`))}>Clear Cart</button>
        </div>
    )
}
export default Shopping;