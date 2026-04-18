import Props_Methods_Child from "./Props_Methods_Child";

function Props_Methods(props)
{
    const show=(user,name,age,prof)=>
    {
        alert(`The Employee ${name} is in the Profession of ${prof} and his age is ${age} is ${user ? "He is Online 🟢" : "He is Offline 🔴"}`)
    }

    return(
    <Props_Methods_Child name={props.name} age={props.age} prof={props.prof} status={props.status} click={show}/>
    )
}
export default Props_Methods;