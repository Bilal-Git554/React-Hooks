import { useState, useEffect } from "react";

function Effect() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("React");

  useEffect(() => {
    console.log("A: no dependency array");
  });

  useEffect(() => {
    console.log("B: empty array");
  }, []);

  useEffect(() => {
    console.log("C: count changed", count);
  }, [count]);
  

  return (
    <div>
      <h3>Count: {count}</h3>
      <h3>Name: {name}</h3>

      <button onClick={() => setCount(count + 1)}>Increase Count</button>
      <button onClick={() => setName("JS")}>Change Name</button>
    </div>
  );
}

export default Effect;
