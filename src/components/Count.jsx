import { useState } from "react";

const Counter = () => {
  const [count, setCount] = useState(0);

  const handleClick = (value) => {
    setCount(count + value);
  };

  return (
    <div>
      <p>Counter Value: {count}</p>

      {/* Pass value to increment */}
      <button onClick={() => handleClick(1)}>Add 1</button>
      <button onClick={() => handleClick(5)}>Add 5</button>
      <button onClick={() => handleClick(10)}>Add 10</button>
    </div>
  );
};

export default Counter;
