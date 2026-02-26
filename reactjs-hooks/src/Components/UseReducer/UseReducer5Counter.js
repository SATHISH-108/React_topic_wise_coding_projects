// //MY CODE COUNTER EXAMPLE INCREMENT DECREMENT BY USING USEREDUCER (WORKING)

// // import { useReducer } from "react";
// // const reducer = (state, action) => {
// //   switch (action.type) {
// //     case "INCREMENT":
// //       return { ...state, count: state.count + 1 };
// //     case "DECREMENT":
// //       return { ...state, count: state.count - 1 };
// //     default:
// //       return state;
// //   }
// // };
// // const initialState = {
// //   count: 0,
// // };
// // const UseReducer5Counter = () => {
// //   const [state, dispatch] = useReducer(reducer, initialState);
// //   const decrementHandler = () => {
// //     if (state.count > 1) {
// //       dispatch({ type: "DECREMENT" });
// //     }
// //   };
// //   return (
// //     <div>
// //       <button onClick={() => dispatch({ type: "INCREMENT" })}>+1</button>
// //       <p>{state.count}</p>
// //       <button
// //         //   onClick={() => dispatch({ type: "DECREMENT" })}
// //         onClick={decrementHandler}
// //       >
// //         -1
// //       </button>
// //     </div>
// //   );
// // };
// // export default UseReducer5Counter;

// import { useReducer, useState } from "react";

// //Another Method
import { useReducer } from "react";
const reducer = (state, action) => {
  //   console.log(action);
  switch (action.type) {
    case "INCREMENT":
      return { ...state, count: action.payload.count };
    case "DECREMENT":
      if (state.count >= 1) {
        return { ...state, count: action.payload.counter };
      }
    default:
      return state;
  }
};
const initialState = {
  count: 0,
};
const UseReducer5Counter = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  return (
    <center>
      <button
        onClick={() =>
          dispatch({ type: "INCREMENT", payload: { count: state.count + 1 } })
        }
        //countNumber : state.count +1  (you can write any name instead of count )
      >
        +1
      </button>
      <p>{state.count}</p>
      <button
        onClick={() =>
          dispatch({ type: "DECREMENT", payload: { counter: state.count - 1 } })
        }
        //countNumber : state.count -1  (you can write any name instead of count )
      >
        -1
      </button>
    </center>
  );
};
export default UseReducer5Counter;
