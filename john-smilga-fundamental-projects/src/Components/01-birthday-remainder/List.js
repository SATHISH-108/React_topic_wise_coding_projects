import { useState } from "react";
import usersData from "./data";
// import Person from "./Person";
const List = () => {
  //   console.log(usersData);
  const [users, setUsers] = useState(usersData);
  return (
    <div
      style={{
        backgroundColor: "skyblue",
        padding: "10px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {users.length} birthdays today
      {users.map((eachUser) => {
        const { id, name, age, image } = eachUser;
        return (
          <div
            key={id}
            style={{
              display: "flex",
              justifyContent: "space-around",
              alignItems: "center",
              backgroundColor: "white",
              margin: "10px",
              width: "80%",
            }}
          >
            <p>{name}</p>
            <p>{age}</p>
            <img
              src={image}
              style={{ width: "60px", height: "50px", borderRadius: "300px" }}
            />
          </div>
        );
      })}
      {/* passing data to Person Component through props */}
      {/* {users.map((eachPerson) => (
        <Person eachPerson={eachPerson} />
      ))} */}
      <button onClick={() => setUsers([])}>ClearList</button>
    </div>
  );
};
export default List;
