//Example 1 Integrate on Object and Delete

//useReducer is a hook that is used for state management
//It is alternative to useState (it is similar to useState)
//useState-> normal state (chinna state)
//useReducer -> advanced state (complex state)
//If state is normal state we use useState hook but if state  is complex or advanced state then we use useReducer hook.
//useReducer returns the state
//Internally useReducer used usestate only (useReducer lo useState use chesaru.)

import React, { useReducer } from "react";
// const reducer = (state, action) => {
//   console.log(state);
//   console.log(action);
//   return state;
//   //reducer function must be returns state (write return state imp)
// };

const reducer = (state, action) => {
  //here I am created the reducer function.
  // we can modify the state in the reducer function only.
  //By default useReducer hook can pass state to reducer function.
  // useReducer anedi default ga state ni reducer ane function ki data ni pass chesthundi (state=>initialState)

  if (action.type === "DELETE_PERSON") {
    let newPersons = state.data.filter(
      (eachPerson) => eachPerson.id !== action.payload
    );
    console.log(newPersons);
    return { ...state, data: newPersons, length: state.data.length - 1 };
  }
  return state;
};

//OR (using switch statement)

const initialState = {
  //Here I am created the initialstate
  data: [
    { id: 1, name: "sathish", age: 24 },
    { id: 2, name: "harish", age: 22 },
    { id: 3, name: "sathya", age: 24 },
    { id: 4, name: "harsha", age: 20 },
  ],
  length: 4,
};
export default function UseReducer1() {
  console.log(useReducer(reducer, initialState));
  // 1.console.log(useReducer(reducer, initialState)) is the function call it returns the one array 
  //the array includes of two items (in the array there is two items) one is object and second item is the function 
  //that function is used to update the initial state (state)
  // 2.useReducer(reducer, initialState) function call array return chesthadi aa array lo okati object (data) like (initial state) second di
  //second di function aa function anedi aa state(initialState) ni update cheyadaniki use chestham
  // =====>
  // ====>
  //const [state, dispatch] = useReducer(reducer, initialState);
  // here i am doing the array destructuring in the array
  // [object, function]=> [state, dispatch]
  //  1. InitialState -> state
  //  2. function -> dispatch (you can write any name instead of dispatch)
  const [state, dispatch] = useReducer(reducer, initialState);
  // state-state
  // dispatch-function
  // reducer-function
  // initialState-state
  //dispatch function will call the reducer function.
  const deleteHandler = (id) => {
    dispatch({
      type: "DELETE_PERSON",
      payload: id,
      // payload (or) key you can write any name (unique identification)
    });
    // console.log(id);
  };
  const EditHandler = (id) => {
    dispatch({ type: "EDIT_PERSON", payload: id });
  };
  return (
    <div>
      <h4>Current Users length :{state.length}</h4>

      <hr />
      <hr />
      {state.data.map((eachItem) => {
        const { id, name, age } = eachItem;
        return (
          <div key={id}>
            <p>{name}</p>
            <p>{age}</p>
            <button onClick={() => deleteHandler(id)}>Delete</button>
            &nbsp;&nbsp;
            <button onClick={() => EditHandler(id)}>Edit</button>
          </div>
        );
      })}
    </div>
  );
}
