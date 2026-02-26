import React from "react";

export default function Dashboard({ user }) {
  console.log(user);
  //   const { name, email } = user;
  return (
    <center>
      <h5>Dashboard</h5>
      <hr />
      {/* <h1>Welcome {user.name}</h1> user.name it gives an error if user is not login */}
      {/* ?. (symbol) it won't give an error  user login ainaa avvakunna won't give an error*/}
      <h1>Welcome {user?.name}</h1>
    </center>
  );
}
