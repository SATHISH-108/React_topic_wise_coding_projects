import React, { useEffect } from "react";

let url = "https://jsonplaceholder.typicode.com/users";
const NormalFetching = () => {
  useEffect(() => {
    fetch(url)
      .then((resp) => resp.json())
      .then((data) => console.log(data));
  }, []);
  return (
    <div>
      <h1>NormalFetching </h1>
      <p>You can see the data in the console.</p>
    </div>
  );
};

export default NormalFetching;
