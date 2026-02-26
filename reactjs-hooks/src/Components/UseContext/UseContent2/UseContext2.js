//Instead of propdrilling we use useContext hook if your app is small and your data is simple then we can use useContext hook.
// By using useContext hook we can pass the data throughout application.
//useContext hook provide two properties 1)Provider 2)Consumer
//1) Provider is used to store the data of context
//2) Consumer is used to access the data of context
// insted of Consumer use Composition method it is the best practice.
// Composition method won't make any problem when we working with routes
// write Composition method in index.js it is the best approach instead of write in index.js

//Array of Objects
import React, { useState } from "react";
export let appContext = React.createContext();

const Display = () => {
  const [email, setEmail] = useState("");
  let users = [
    { id: 1, name: "sathish", age: 24, location: "Hyderabad" },
    { id: 2, name: "sathya", age: 25, location: "Nalgonda" },
    { id: 3, name: "harish", age: 20, location: "Secunderabad" },
    { id: 4, name: "Harsha", age: 19, location: "Valigonda" },
  ];
  return (
    <div>
      <appContext.Provider value={{ users, email, setEmail }}>
        <Message />
        <Chat />
      </appContext.Provider>
    </div>
  );
};
const Message = () => {
  return (
    <div>
      <appContext.Consumer>
        {(value) => {
          const { users } = value;
          return (
            <div>
              {users.map((eachUser) => {
                const { name, age, location, id } = eachUser;
                return (
                  <div
                    key={id}
                    style={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "space-round",
                    }}
                  >
                    <p>{name}</p>
                    <p>{age}</p>
                    <p>{location}</p>
                  </div>
                );
              })}
            </div>
          );
        }}
      </appContext.Consumer>
    </div>
  );
};
const Chat = () => {
  return (
    <div>
      <appContext.Consumer>
        {(value) => {
          const { email, setEmail } = value;
          return (
            <div>
              <p>{email}</p>
              <input
                type="email"
                placeholder="Enter Email"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          );
        }}
      </appContext.Consumer>
    </div>
  );
};
export default Display;
