// import React, { useState } from "react";

// export default function useCounter() {
//   const [count, setCount] = useState();
//   const increment = () => {
//     setCount(count + 1);
//   };
//   const decrement = () => {
//     if (count > 0) {
//       setCount(count - 1);
//     }
//   };
//   const reset = () => {
//     setCount(0);
//   };
//   return [count, increment, decrement, reset];
// }

// or

import React, { useState } from "react";

export default function useCounter(initialValue) {
  const [count, setCount] = useState(initialValue);
  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    if (count > initialValue) {
      setCount(count - 1);
    }
  };
  const reset = () => {
    setCount(initialValue);
  };
  return [count, increment, decrement, reset];
}
