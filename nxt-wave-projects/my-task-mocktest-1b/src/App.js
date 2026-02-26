import { useState } from "react";
import "./App.css";
import tagsData from "./components/TagsData/TagsData";
import TaskInput from "./components/TaskInput/TaskInput";
import TagsList from "./components/TagsList/TagsList";

function App() {
  const [task, setTask] = useState("");
  const [selectedTag, setSelectedTag] = useState(tagsData[0].optionId);
  const [todos, setTodos] = useState([]);
  const [activeTag, setActiveTag] = useState(null);
  return (
    <div className="app-container">
      <TaskInput
        value={{ task, setTask, todos, setTodos, selectedTag, setSelectedTag }}
      />
      <TagsList value={{ todos, setTodos, activeTag, setActiveTag }} />
    </div>
  );
}

export default App;
