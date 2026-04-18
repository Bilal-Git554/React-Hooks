import {useState} from 'react';
function Previous({name})
{
    const [count,setCount]=useState(0);
    const [Available,setAvailable]=useState(false);
    const [Status,setStatus]=useState(false);

    const handle_click=()=>
    {
        setCount(prev=>
        {
            return prev+1;
        }
        );

        setCount(prev=>
        {
            return prev+5;
        }
        );

        setCount(prev=>
        {
            return prev+10;
        });

        setAvailable(prev=>
        {
            return !prev;
        }
        );

        setStatus(prev=>
        {
            return !prev;
        }   
    );
    }
    return(
        <>
    <button onClick={handle_click} style={{margin: "10px"}}>{name}</button>
    <h2>{count}</h2>
    <h2>Stock : {Available ? "Available" : "Not Available"}</h2>
    <h2>Status : {Status ? "Updated": "Not Updated"}</h2>
    </>
    )
}
export default Previous;