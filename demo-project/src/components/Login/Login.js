import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Dashboard from "../Dashboard/Dashboard";
export default function Login({ setUser }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [list, setList] = useState([]);
  const navigate = useNavigate();
  const submitHandler = (e) => {
    e.preventDefault();
    setList([
      ...list,
      { id: new Date().getTime().toString(), name: name, email: email },
    ]);
    setUser({ name, email });
    navigate("/dashboard");
  };
  return (
    <center>
      <h3>Login User</h3>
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
