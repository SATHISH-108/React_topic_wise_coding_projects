import React from "react";
import { Link } from "react-router-dom";
import users from "../UsersData/UsersData";
export default function Users() {
  //   console.log(users);
  return (
    <center>
      <h3>Users</h3>
      <hr />
      <hr />
      {users.map((eachUser) => {
        const { id, name, email } = eachUser;
        return (
          <Link to={`/users/${id}`} key={id}>
            <div>
              <p>{name}</p>
              <p>{email}</p>
              <hr />
            </div>
          </Link>
        );
      })}
    </center>
  );
}
