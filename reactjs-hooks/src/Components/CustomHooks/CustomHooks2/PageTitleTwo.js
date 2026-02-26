// import React, { useState, useEffect } from "react";

// export default function PageTitleTwo() {
//   const [count, setCount] = useState(0);
//   useEffect(() => {
//     document.title = `COUNT : ${count}`;
//   }, [count]);
//   return (
//     <div>
//       <button onClick={() => setCount(count + 1)}>COUNT : {count}</button>
//     </div>
//   );
// }

// or

import React, { useState } from "react";
import usePageTitle from "./usePageTitle";

export default function PageTitleTwo() {
  const [count, setCount] = useState(0);
  usePageTitle(count);
  return (
    <div>
      <button onClick={() => setCount(count + 1)}>COUNT : {count}</button>
    </div>
  );
}
