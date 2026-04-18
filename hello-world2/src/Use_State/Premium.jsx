import {useState} from 'react';
function Premium ({initial})
{
    const [Plan,setPlan]=useState(initial)
    const handle_click=()=>
    {
        setPlan(!Plan)
    }
    return(
        <div>
            <button onClick={handle_click} style={{margin:"20px"}}>Plan: {Plan ? "Premium" : "Non-Premium"}</button>
        </div>
    )
}
export default Premium;