//Post Method
//syntax:-
//axios.post(url, {data})

//axios.post(url, {name:name, email:email})

import React, { useState } from "react";
import axios from "axios";
const url = "https://www.course-api.com/axios-tutorial-post";
const PostMethod = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  console.log(name, email);
  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      let response = await axios.post(url, { name: name, email: email });
      //or you can write anything both are right.
      //   let response = await axios.post(url, { name, email });
      let data = response.data;
      console.log(data);
    } catch (error) {
      console.log(error.response);
    }
  };
  return (
    <div>
      <h1>Axios Tutorial</h1>
      <p>Post Request</p>
      <form onSubmit={submitHandler}>
        <div>
          <label>Name</label>
          <input
            type="text"
            placeholder="ENTER NAME"
            onChange={(e) => setName(e.target.value)}
          />
        </div>
        <div>
          <label>Email</label>
          <input
            type="email"
            placeholder="ENTER EMAIL"
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <input type="submit" value="Login" />
      </form>
    </div>
  );
};

export default PostMethod;
