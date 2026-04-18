import Child from './Child.jsx';
function Parent2(props) {

  const armyInfo = () => {
    alert(`Parent 2 Says:
Name: ${props.name}
Service Years: ${props.serviceYears}
Salary: ${props.salary}
Batch: ${props.batch}
Position: ${props.position}`);
  };

  return (
    <>
      <Child
        name={props.name}
        position={props.position}
        batch={props.batch}
        serviceYears={props.serviceYears}
        salary={props.salary}
        army={armyInfo}
        defence={props.defence}
        />
    </>
  );
}

export default Parent2;
