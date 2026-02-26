// All Components (childComponents) are be in the one component (Parent Component)
import React, { useCallback, useState } from "react";
const Title = () => {
  console.log("title rendered");
  return <h4>Title Component</h4>;
};
// const Count = (props) => {
//   console.log(props);
// or
const Count = ({ text, number }) => {
  console.log(`${text} rendered`);
  return (
    <div>
      <h4>
        {text} : {number}
      </h4>
    </div>
  );
};

const Button = ({ children, clickHandler }) => {
  console.log(`${children} rendred`);
  return <button onClick={clickHandler}>{children}</button>;
};
const ParentComponent = () => {
  const [age, setAge] = useState(20);
  const [salary, setSalary] = useState(7000);
  const ageIncrement = () => {
    setAge(age + 1);
  };
  const salaryIncrement = () => {
    setSalary(salary + 1000);
  };
  return (
    <div>
      <h4>ParentComponent</h4>
      <Title />
      <Count text={"age"} number={age} />
      <Button clickHandler={ageIncrement}>Increment Age</Button>
      <Count text={"salary"} number={salary} />
      <Button clickHandler={salaryIncrement}>Increment Salary</Button>
    </div>
  );
};
export default ParentComponent;
