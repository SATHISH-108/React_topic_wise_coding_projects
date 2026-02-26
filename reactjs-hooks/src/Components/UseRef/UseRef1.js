//Component (UI) will re-render with updated state value when we update the state value.
// if you don't want to render the component with updated state value in that scenario we use useRef Hook
// By using useRef we can do the AutoFocusing
// Instead of onChange we can use useRef hook for reading the input element.
//useRef() returns an object in that object there is a one property it is called current.

// import React, { useState, useEffect } from "react";
// export default function UseRef1() {
//   const [name, setName] = useState("");
//   const [renderCount, setRenderCount] = useState(1);
//   useEffect(() => {
//     setRenderCount(() => renderCount + 1);
//   });
//   return (
//     <div>
//       <input
//         type="text"
//         placeholder="ENTER NAME"
//         onChange={(e) => setName(e.target.value)}
//       />
//       <hr />
//       <hr />
//       <h5>Typing : {name}</h5>
//       <h5>Component rendered {renderCount} times</h5>
//     </div>
//   );
// }

import React, { useState, useRef, useEffect } from "react";
export default function UseRef1() {
  const [name, setName] = useState("");
  const renderCount = useRef(1);
  useEffect(() => {
    console.log(renderCount);
    renderCount.current = renderCount.current + 1;
  });
  return (
    <div>
      <input
        type="text"
        placeholder="ENTER NAME"
        onChange={(e) => setName(e.target.value)}
      />
      <hr />
      <hr />
      <h5>Typing : {name}</h5>
      <h5>component rendered {renderCount.current} times</h5>
    </div>
  );
}
