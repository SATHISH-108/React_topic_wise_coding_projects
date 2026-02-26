import { useState } from "react";
import { ToastContainer } from "react-toastify";
import { Form, Items } from "./components/index";
import { nanoid } from "nanoid";
const defaultItems = [
  { id: nanoid(), title: "walk the dog", isDone: false },
  { id: nanoid(), title: "wash dishes", isDone: false },
  { id: nanoid(), title: "drink coffe", isDone: true },
  { id: nanoid(), title: "take a nap", isDone: false },
];
function App() {
  const [items, setItems] = useState(defaultItems);
  return (
    <div>
      <ToastContainer position="top-center" />
      <Form />
      <Items items={items} />
    </div>
  );
}

export default App;
