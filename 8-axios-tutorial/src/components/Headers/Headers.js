//Coming to headers
//axios.post(url, {data})
//here we are adding headers
//let response= await axios(url, {headers:{Accept:"application/json"}})

import axios from "axios";
import React, { useState } from "react";

let url = "https://icanhazdadjoke.com/";
const Headers = () => {
  const [joke, setJoke] = useState("random dad joke");
  const randomJokeHandler = () => {
    getJokeData();
  };
  const getJokeData = async () => {
    try {
      let response = await axios(url, {
        headers: {
          Accept: "application/json",
        },
      });
      let data = await response.data;
      setJoke(data.joke);
    } catch (error) {
      console.log(error.response);
    }
  };
  return (
    <div>
      <h1>Axios Tutorial</h1>
      <button onClick={randomJokeHandler}>Random Joke</button>
      <p>{joke}</p>
    </div>
  );
};

export default Headers;
