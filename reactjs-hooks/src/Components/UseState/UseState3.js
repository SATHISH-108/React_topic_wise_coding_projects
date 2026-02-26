// ? Ternary Operator
// && Logical Operator

import React, { useState } from "react";

export default function UseState3() {
  const [show, setShow] = useState(true);
  return (
    <center>
      <div>
        <button onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>
        {show ? <p>paragraph</p> : <p>No Data</p>}
        {show && <p>HEADING</p>}
      </div>
    </center>
  );
}
