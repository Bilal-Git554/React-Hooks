import Child from './Child.jsx';
function Parent(props)
{
        const click=()=>
    {
        alert(`Parent 1 Says
             Name: ${props.name} 
             Age: ${props.age}
             Salary: ${props.salary} 
            ID: ${props.id}
            City: ${props.city}
            NRI Status: ${props.Nri ? "Yes" : "No"}`);
    }
  return(
    <>
    <Child  name={props.name} age={props.age}
    salary={props.salary} id={props.id}
    city={props.city} Nri={props.Nri} click={click} defence={props.defence}/>
    </>
  )
}
export default Parent;