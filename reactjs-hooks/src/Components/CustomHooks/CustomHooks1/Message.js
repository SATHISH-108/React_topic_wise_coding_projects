//Venkatesh Mogili Example

import React from "react";
import useFetch from "./useFetch";
export default function Message() {
  const users = useFetch("https://jsonplaceholder.typicode.com/users");
  const todos = useFetch("https://jsonplaceholder.typicode.com/todos");
  console.log(users);
  return (
    <>
      <div>
        <h4>USER</h4>
        <hr />
        <hr />
        {users.map((eachUser) => {
          const { id, name, username, email } = eachUser;
          return (
            <div key={id}>
              <p>{name}</p>
              <p>{username}</p>
              <p>{email}</p>
            </div>
          );
        })}
      </div>
      <div>
        <h4>TODOS</h4>
        <hr />
        <hr />
        {todos.map((eachTodo) => {
          const { id, title } = eachTodo;
          return (
            <div key={id}>
              <p>{title}</p>
            </div>
          );
        })}
      </div>
    </>
  );
}
