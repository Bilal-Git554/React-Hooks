import {useState} from 'react';
function StateObject() {
const [Info,setInfo]=useState(
    {
        name:"Jackson",
        age:30,
        personal_details:
        {
            phone:9876543210,
            city:"Los Angeles",
            country:"USA"
        }
    }
)
const clicking=()=>{
    setInfo({
     ...Info,
     name:"Max"
    })
}
const clicking2=()=>
{
        setInfo({
        ...Info,
        age:45,
        personal_details:
        {
            ...Info.personal_details,
            phone:1234567890,
            city:"Berlin",
            country:"Germany"
        }
    })
}

return(
    <>
    <h2>This is State Object Behaviour</h2>
    <h3>Name: {Info.name}</h3>
    <h3>Age: {Info.age}</h3>
    <h3>Phone: {Info.personal_details.phone}</h3>
    <h3>City: {Info.personal_details.city}</h3>
    <h3>Country: {Info.personal_details.country}</h3>
    <button onClick={clicking}>Change the User</button>
    <button onClick={clicking2}>Change the User_Details</button>
    </>
)
}
export default StateObject;