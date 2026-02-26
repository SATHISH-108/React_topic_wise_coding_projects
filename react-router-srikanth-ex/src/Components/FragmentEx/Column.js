import React, { Component, Fragment } from "react";

export default function Column() {
  return (
    //  cannot appear as a child of <div>
    // td anedi child div ane parent Component kinda unnadi so cannot appear as a child of <div>
    // <div>
    //   <td>Name</td>
    //   <td>Sathish</td>
    // </div>
    // by using Fragment you can resolve this problem
    <>
      {/* or */}
      {/* <React.Fragment> */}
      <td>Name</td>
      <td>Sathish</td>
      {/* </React.Fragment> */}
      {/* or */}
    </>
  );
}
