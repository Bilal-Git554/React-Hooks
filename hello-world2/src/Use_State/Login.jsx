import {useState} from 'react';
function Login()
{
    const [IsLogin,setIsLogin]=useState(false);
    const Clicked=()=>
    {
        setIsLogin(!IsLogin);
    }
    return(
        <button onClick={Clicked}>{IsLogin ? "Login" : "LogOut"}</button>
    )
}
export default Login;