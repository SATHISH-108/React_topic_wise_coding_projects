import React, { useState } from "react";
// useGlobalContext is the NamedExport means
// (export default ani rayatlee just export const useGlobalContext() ani rasthunnam so it is the NamesExport should import like
//import {useGlobalContext} from "./UseContext1/Context";)
import { useGlobalContext } from "./UseContext1/Context";

const ParentComponent = () => {
  // console.log(useGlobalContext());
  const [userDetails, setUserDetails] = useState({
    name: "sathish",
    mobile: 7732059460,
    gmail: "Sathish@gmail.com",
  });
  return (
    <div>
      <h2>Parent Component</h2>
      <ChildComponent userDetails={userDetails} />
      {/* <SubChildComponent userDetails={userDetails} /> */}
    </div>
  );
};
const ChildComponent = (props) => {
  // console.log(props);
  return (
    <div>
      <h2>Child Component</h2>
      <SubChildComponent userDetails={props.userDetails} />
    </div>
  );
};
const SubChildComponent = ({ userDetails }) => {
  // console.log(userDetails);
  const { name, mobile, gmail } = userDetails;
  return (
    <div>
      <h2>Sub Child Component</h2>
      <p>NAME : {name}</p>
      <p>MOBILE : {mobile}</p>
      <p>GMAIL : {gmail}</p>
    </div>
  );
};
export default ParentComponent;
