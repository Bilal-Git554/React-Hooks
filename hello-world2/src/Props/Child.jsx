function Child(props)
{

    return(
        <>
        {
          props.defence ?

        (
           <>
            <h3>Parent 2 Component</h3>
            <p>Name: {props.name}</p>
            <p>Position: {props.position}</p>
            <p>Batch: {props.batch}</p>
            <p>Service Year: {props.serviceYears}</p>
            <p>Salary: {props.salary}</p>
            <button onClick={props.army}>Parent 2 Info</button>
          </>
        )
        :
        (
          <>
            <h3>Parent 1 Component</h3>
            <p>Name: {props.name}</p>
            <p>Age: {props.age}</p>
            <p>Salary: {props.salary}</p>
            <p>ID: {props.id}</p>
            <p>City: {props.city}</p>
            <p>NRI Status: {props.Nri ? "Yes" : "No"}</p>
            <button onClick={props.click}>Parent Info</button>
          </>
        )            
    }
        </>
    )
    

}
export default Child;