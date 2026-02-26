//MY CODE (WORKING)

import React, { useReducer, useEffect } from "react";
import axios from "axios";

let url = "https://jsonplaceholder.typicode.com/users";
const reducer = (state, action) => {
  console.log(action);
  switch (action.type) {
    case "LOADING":
      return { ...state, isLoading: action.payload };
    case "USERS_DATA":
      return { ...state, usersData: action.payload };
    case "ERROR":
      return {
        ...state,
        isError: {
          ...state.isError,
          status: action.payload.status,
          msg: action.payload.msg,
        },
      };
    default:
      return state;
  }
};
const initialState = {
  usersData: [],
  isLoading: false,
  isError: { status: false, msg: "" },
};
const UseReducer6APIFetch = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const getData = async () => {
    try {
      dispatch({ type: "LOADING", payload: true });
      let response = await axios(url);
      let data = await response.data;
      console.log(data);
      dispatch({ type: "LOADING", payload: false });
      dispatch({ type: "USERS_DATA", payload: data });
    } catch (error) {
      dispatch({ type: "LOADING", payload: false });
      dispatch({
        type: "ERROR",
        payload: {
          //   status: !state.isError.status,
          //OR
          status: true,
          msg: "Something went wrong...",
        },
      });
      console.log(error);
    }
  };
  useEffect(() => {
    getData();
  }, []);
  return (
    <center>
      {state.isError && <h4>{state.isError.msg}</h4>}
      {state.isLoading && (
        <center>
          <h4>Loading...</h4>
        </center>
      )}
      {state.usersData.map((item) => {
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
          </div>
        );
      })}
    </center>
  );
};

export default UseReducer6APIFetch;
