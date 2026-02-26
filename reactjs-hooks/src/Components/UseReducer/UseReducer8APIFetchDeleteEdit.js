//My Code Edit function is pending you can see UseReducer2

import React, { useEffect, useReducer } from "react";
import axios from "axios";
const reducer = (state, action) => {
  switch (action.type) {
    case "USERS_LIST":
      return { ...state, usersList: action.payload };
    case "DELETE_ITEM":
      let filteredItems = state.usersList.filter(
        (item) => item.id !== action.payload
      );

      return { ...state, usersList: filteredItems };
    case "EDIT_ITEM":
      const editableItem = state.usersList.find(
        (item) => item.id !== action.payload.id
      );
      return { ...state };
    default:
      return state;
  }
};
const initialState = {
  isLoading: false,
  usersList: [],
  edit: { id: "", status: false },
  error: { msg: "", status: false },
};
let URL = "https://jsonplaceholder.typicode.com/users";
const UseReducer8APIFetchDeleteEdit = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const getData = async () => {
    try {
      dispatch({ type: "LOADING", payload: true });
      dispatch({ type: "ERROR", payload: false });
      let response = await axios(URL);
      //   console.log(response);
      let data = await response.data;
      dispatch({ type: "LOADING", payload: false });
      dispatch({ type: "ERROR", payload: false });
      dispatch({ type: "USERS_LIST", payload: data });
      console.log(data);
    } catch (error) {
      dispatch({ type: "LOADING", payload: false });
      dispatch({ type: "ERROR", payload: false });
      console.log(error);
    }
  };
  useEffect(() => {
    getData();
  }, []);
  return (
    <div>
      {state.usersList.map((item) => {
        const { id, name, email } = item;
        return (
          <div
            key={id}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-evenly",
            }}
          >
            <p>{name}</p>
            <p>{email}</p>
            <button
              onClick={() => dispatch({ type: "DELETE_ITEM", payload: id })}
            >
              DELETE
            </button>
            <button
              onClick={() =>
                dispatch({ type: "EDIT_ITEM", payload: { id, name, email } })
              }
            >
              EDIT
            </button>
          </div>
        );
      })}
    </div>
  );
};
export default UseReducer8APIFetchDeleteEdit;
