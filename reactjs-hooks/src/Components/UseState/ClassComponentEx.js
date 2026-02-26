import { Component } from "react";
class Display extends Component {
  state = {
    name: "Sathish",
  };
  //   changeName = () => {
  //     this.setState({ name: "Harish" });
  // updating the state value this.setState({})
  //   };
  // changeName = () => {
  //   this.setState({ name: "Harish", age: 24 });
  // };
  //or
  // changeName = () => {
  //   this.setState({ age: 24 });
  // };
  // 2) In the class component this.setState({})method will merger the new value and old value together.

  changeName = () => {
    if (this.state.name === "Sathish") {
      this.setState({ name: "Harish" });
    } else {
      this.setState({ name: "Sathish" });
    }
  };
  //write changeName don't write const changeName (function declaration)

  render() {
    console.log(this.state);
    return (
      <div>
        <p>My name is {this.state.name}</p>
        {/* Accessing the state values {this.state.name} */}
        {/* <button onClick={this.setState({ name: "sathya" })}>Change Name</button> */}
        {/* can not update state directley */}
        <button onClick={this.changeName}>Click</button>
        {/* for the function we write this.changeName 
        don't write this.changeName() */}
      </div>
    );
  }
}
export default Display;
