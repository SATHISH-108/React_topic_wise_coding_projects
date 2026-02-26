import React, { useCallback, useState } from "react";
import Title from "./Title";
import Count from "./Count";
import Button from "./Button";
export default function ParentComponent2() {
  const [age, setAge] = useState(20);
  const [salary, setSalary] = useState(7000);
  const ageIncrement = useCallback(() => {
    setAge(age + 1);
  }, [age]);
  const salaryIncrement = useCallback(() => {
    setSalary(salary + 1000);
  }, [salary]);
  return (
    <div>
      {/* <h4>ParentComponent</h4> */}
      <Title />
      <Count text={"age"} number={age} />
      <Button clickHandler={ageIncrement}>Increment Age</Button>
      <Count text={"salary"} number={salary} />
      <Button clickHandler={salaryIncrement}>Increment Salary</Button>
    </div>
  );
}
