// import { useReducer } from "react";
// const Display = () => {
//   const reducer = (state, action) => {
//     switch (action.type) {
//       case "INCREMENT":
//         return { ...state, count: action.payload.count };
//       case "DECREMENT":
//         if (state.count > 1) {
//           return { ...state, count: action.payload.count };
//         }

//       default:
//         return state;
//     }
//   };
//   const initialState = {
//     count: 0,
//   };
//   const [state, dispatch] = useReducer(reducer, initialState);
//   const incrementHandler = () => {
//     dispatch({ type: "INCREMENT", payload: { count: state.count + 1 } });
//   };
//   const decrementHandler = () => {
//     dispatch({ type: "DECREMENT", payload: { count: state.count - 1 } });
//   };
//   return (
//     <div>
//       <button onClick={incrementHandler}>Increment</button>
//       <p>{state.count}</p>
//       <button onClick={decrementHandler}>Decrement</button>
//     </div>
//   );
// };
// export default Display;


import { useState, useReducer } from "react";
const reducer = (state, action) => {
  switch (action.type) {
    case "INCREMENT":
      return { ...state, count: action.payload.count };
    case "DECREMENT":
      if (action.payload.count >= 1) {
        return { ...state, count: action.payload.count };
      }
    default:
      return state;
  }
};
const initialState = {
  count: 0,
};

const Display = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const incrementHandler = () => {
    console.log("incre");
    dispatch({ type: "INCREMENT", payload: { count: state.count + 1 } });
  };
  const decrementHandler = () => {
    console.log("decre");
    dispatch({ type: "DECREMENT", payload: { count: state.count - 1 } });
  };
  return (
    <div>
      <button onClick={incrementHandler}>+1</button>
      <p>{state.count}</p>
      <button onClick={decrementHandler}>-1</button>
    </div>
  );
};
export default Display;
