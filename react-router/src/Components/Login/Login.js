import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
// useNavigate is the hook for programmatically navigate we use useNavigate hook
import Dashboard from "../Dashboard/Dashboard";
// import { Navigate } from "react-router-dom"; dont use for login page
export default function Login({ setUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [list, setList] = useState([]);
  const navigate = useNavigate();
  //calling the useNavigate() hook and storing in some variable
  // useNavigate() returns a function i am storing the fun in a variable
  //   console.log(list);
  const submitHandler = (e) => {
    e.preventDefault();
    setList([
      ...list,
      { id: new Date().getTime().toString(), name: name, email: email },
    ]);
    // console.log(list);
    setUser({ name, email });
    navigate("/dashboard");
    //  <Navigate to="/dashboard" />; dont use for login page use in protectedRoute only
    // if you use Navigate  for login page its wont navigate to Dashboard
  };

  return (
    <center>
      <h3>Login Component</h3>
      <hr />
      <form onSubmit={submitHandler}>
        <label htmlFor="name">NAME</label> &nbsp; &nbsp;
        <input
          type="text"
          placeholder="ENTER NAME"
          id="name"
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <br />
        <label id="name">EMAIL</label> &nbsp; &nbsp;
        <input
          type="email"
          placeholder="ENTER EMAIL"
          id="email"
          onChange={(e) => setEmail(e.target.value)}
        />
        <br />
        <br />
        <input type="submit" />
      </form>
    </center>
  );
}
