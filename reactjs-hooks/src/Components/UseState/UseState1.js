// 1) useState returns two values
// . current state value
// . function that is updates the state value

// 2) It's similar to this.setState
// 2) In the class component this.setState({})method will merger the new value and old value together.
// 3) useState won't do the merge it just replace the old value with new value .
// 4) we can use single and many(multiple) useState hooks
// 5) Hooks execute in a sequence like one after another (or ) one by one.

import React, { useState } from "react";

export default function UseState1() {
  const [name, setName] = useState("Sathish");
  const [user, setUser] = useState({ name: "sathish" });
  console.log(name);
  console.log(user);
  return (
    <center>
      <p>{name}</p>
      <button onClick={() => setName("Harish")}>Change Name</button>
      <p>{user.name}</p>
      <button onClick={() => setUser({ age: 24 })}>Change Name</button>
    </center>
  );
}

// Class Components
// import React, { Component } from "react";

// export default class UseState1 extends Component {
//   state = {
//     name: "sathish",
//   };
//   render() {
//     return (
//       <center>

//         <p>{this.state.name}</p>
//         <button
//           onClick={() => {
//             this.setState({ age: 24 });
//             console.log(this.state);
//           }}
//         >
//           Click
//         </button>
//       </center>
//     );
//   }
// }

//Functional Component

// import React, { useState } from "react";

// export default function UseState1() {
//   const [user, setUser] = useState({ name: "sathish" });
//   console.log(user);
//   const [count, setCount] = useState(0);

//   return (
//     <center>
//       <p>You have recieved {count} Messages</p>
//       <button onClick={() => setCount(count + 1)}>send Message</button>
//       <hr />
//       <hr />
//       <p>{user.name}</p>
//       <button onClick={() => setUser({ age: 24 })}>Click</button>
//     </center>
//   );
// }
