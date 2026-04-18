import {useState} from 'react';
function Message()
{
    const [Msg,setMsg]=useState("")
    const Render_Msg=(event)=>
    {
     setMsg(event.target.value)
    }
    return(
        <div>
            <input type="text" placeholder="Write Here" value={Msg} onChange={Render_Msg} style={{margin:"10px"}}/>
            <h2>{Msg}</h2>
        </div>
    )
}
export default Message;