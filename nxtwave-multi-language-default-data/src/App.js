import { useState } from "react";
import "./App.css";
import Data from "./components/Data/Data";
import ListItems from "./components/ListItems/ListItems";
function App() {
  const [language, setLanguage] = useState("English");
  return (
    <div className="language-container">
      <h1>Multilingual Greeting</h1>
      <div className="language-button-container">
        <button onClick={() => setLanguage("English")} className="language-btn">
          English
        </button>
        <button onClick={() => setLanguage("Tamil")} className="language-btn">
          Tamil
        </button>
        <button onClick={() => setLanguage("Telugu")} className="language-btn">
          Telugu
        </button>
      </div>
      {Data.map((item) => (
        <ListItems item={item} language={language} />
      ))}
    </div>
  );
}

export default App;
