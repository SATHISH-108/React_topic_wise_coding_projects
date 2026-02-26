import { useState, useEffect } from "react";
const getData = async () => {
    const []
  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");
    let data= await response.json()
  } catch (error) {
    console.log(error);
  }
};
useEffect(() => {
  getData();
}, []);
const Todos = () => {
  const [todos, setTodos] = useState([]);
  return (
    <div>
      <p>Hello world</p>
    </div>
  );
};
export default Todos;
