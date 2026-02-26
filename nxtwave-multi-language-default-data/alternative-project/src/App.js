// if we dont have id in the default Data we use cartIndex={0}
// then data[cartIndex]
import { useState } from "react";
import "./App.css";
import data from "./components/Data/Data";
import Cart from "./components/Cart/Cart";
function App() {
  const [status, setStatus] = useState("Second");
  return (
    <div className="App">
      <div>
        <button onClick={() => setStatus("One")}>One</button>
        <button onClick={() => setStatus("Second")}>Second</button>
        <button onClick={() => setStatus("Three")}>Three</button>
      </div>
      {status === "One" && <Cart data={data} status={status} cartIndex={0} />}
      {status === "Second" && (
        <Cart data={data} status={status} cartIndex={1} />
      )}
      {status === "Three" && <Cart data={data} cartIndex={2} />}
    </div>
  );
}

export default App;
