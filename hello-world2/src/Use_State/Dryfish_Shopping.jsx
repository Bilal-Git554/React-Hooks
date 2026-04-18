import {useState} from 'react';
function Products()
{
    const [Fish,setFish]=useState({
        neimeen:0,
        paalsura:0,
        keluthi:0
    })

    const Neimeen=()=>
    {
      setFish({
        ...Fish,
        neimeen:Fish.neimeen+1
      })
    }

    const PaalSura=()=>
    {
      setFish({
        ...Fish,
        paalsura:Fish.paalsura+1
      })
    }

    const Keluthi=()=>
    {
        setFish({
            ...Fish,
            keluthi:Fish.keluthi+1
        })
    }

    const price={
        Nmeen:99.99,
        Psura:89.99,
        Klthi:79.99
    }

    const clear_cart=()=>
    {
        setFish({
            ...Fish,
            neimeen:0,
            paalsura:0,
            keluthi:0
        })
    }

    return(
        <>
        <h2>KKK DryFish</h2>
        <Orders name="Neimeen" amount={price.Nmeen} count={Fish.neimeen} order={Neimeen}/>
        <Orders name="PaalSura" amount={price.Psura} count={Fish.paalsura} order={PaalSura}/>
        <Orders name="Keluthi" amount={price.Klthi} count={Fish.keluthi} order={Keluthi}/>
        <Cart total={Fish} total_amt={price} clear={clear_cart} />
        </>
    )
}

function Orders(props)
{
    return(
        <div>
            <h3>DryFish Name: {props.name}</h3>
            <h3>Price:$ {props.amount}</h3>
            <h3>Count: {props.count}</h3>
            <button onClick={props.order}>Order</button>
        </div>
    )
}

function Cart(props)
{
    const Total_Item=props.total.neimeen+props.total.paalsura+props.total.keluthi
    const Total_Amount=props.total.neimeen * props.total_amt.Nmeen + 
                       props.total.paalsura * props.total_amt.Psura +
                       props.total.keluthi * props.total_amt.Klthi
    return(
        <div>
            <h2>Order Details:</h2>
            <h3>Total Items: {Total_Item}</h3>
            <h3>Total Price:$ {Total_Amount.toFixed(1)}</h3>
            <button onClick={()=>props.clear(alert(`The Order: ${Total_Item} Amount to be Pay:$ 
                ${Total_Amount.toFixed(1)}`))}>Clear Cart</button>
        </div>
    )
}
export default Products;