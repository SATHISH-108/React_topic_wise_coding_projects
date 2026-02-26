// import { Component } from "react";

// class Display extends Component {
//   state = {
//     name: "sathish",
//   };
//   changeHandler = () => {
//     this.setState({ age: 24 });
//   };
//   render() {
//     console.log(this.state);
//     return (
//       <div>
//         <p>{this.state.name}</p>
//         <button onClick={this.changeHandler}>Change Name</button>
//       </div>
//     );
//   }
// }
// export default Display;

import { useState } from "react";
const Display = () => {
  const [user, setUser] = useState({ name: "sathish" });
  console.log(user);
  return (
    <div>
      <p>{user.name}</p>
      <button onClick={() => setUser({ age: 24 })}>changeName</button>
    </div>
  );
};
export default Display;
