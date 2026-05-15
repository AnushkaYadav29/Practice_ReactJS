import React, { useState } from "react";

const EvenOdd = () => {

  const [count, setCount] = useState(0);

  return (
    <div>
      
      <h2>Count: {count}</h2>

      
      <h3>
        {count % 2 === 0 ? "Even" : "Odd"}
      </h3>

      
      <button onClick={() => setCount(count + 1)}>
        Increase
      </button>

      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>

    </div>
  );
};

export default EvenOdd;