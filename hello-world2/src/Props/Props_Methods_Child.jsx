import styles from './Props.Methods.module.css';
import {useState} from 'react';
function Props_Methods_Child(props)
{
  const [user,setuser]=useState(props.status ?? false )
  const toggle_user=()=>
  {
    setuser(
      prev=>{
        return ! prev 
      }
      
    )
  }
    const name=props.name ?? "Guest";
    const age = props.age ?? 0;
    const prof=props.prof ?? "Undefined";
    return(
          <div>
            <h2>This is Props Testing</h2>
            <h2>Name: {name}</h2>
            <h2>Age: {age}</h2>
            <h2>Profession: {prof}</h2>
            <h2>Status: {user ? "He is Online 🟢" : "He is Offline 🔴"}</h2>
            <button onClick={()=>props.click(user,name,age,prof)}>View Details</button>
            <button className={user  ? styles.online : styles.offline} onClick={toggle_user}>{user ? "Online" : "Offline"}</button>
          </div>
    )
}
export default Props_Methods_Child;