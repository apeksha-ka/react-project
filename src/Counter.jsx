import { useState, useEffect } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [message, setMessage] = useState("");

  //useEffect(some_function, dependencies)
  useEffect(() => {
    console.log("Count changed:", count);
    setMessage(`Count changed to ${count}`);
  }, [count]);

  return (
    <div>
      <h1>Counter App</h1>
   

      <h2>Count: {count}</h2>

      <p>{message}</p>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrement
      </button>
    </div>
  );
}

export default App;