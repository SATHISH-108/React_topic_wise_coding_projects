//srikanth racharla

// import React, { useState } from "react";
// import useCounter from "./useCounter";

// export default function FirstCounter() {
//   const [count, increment, decrement, reset] = useCounter();
//   return (
//     <div>
//       <h4>COUNT == {count}</h4>
//       <button onClick={increment}>Increment</button>
//       <button onClick={decrement}>Decrement</button>
//       <button onClick={reset}>Reset</button>
//     </div>
//   );
// }

// or
import React, { useState } from "react";
import useCounter from "./useCounter";

export default function FirstCounter() {
  const [count, increment, decrement, reset] = useCounter(12);
  return (
    <div>
      <h4>COUNT == {count}</h4>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}
