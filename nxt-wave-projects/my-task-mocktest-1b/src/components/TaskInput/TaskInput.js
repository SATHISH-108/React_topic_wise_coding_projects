import { v4 as uuidv4 } from "uuid";
import "./TaskInput.css";
import TagsData from "../TagsData/TagsData";

function TaskInput(props) {
  const { value } = props;
  const { task, setTask, setSelectedTag, selectedTag, todos, setTodos } = value;
  const submitHandler = (e) => {
    e.preventDefault();
    if (task && selectedTag) {
      setTodos([
        ...todos,
        {
          //   id: new Date().getTime().toString(),
          id: uuidv4(),
          taskInput: task,
          tag: selectedTag,
        },
      ]);
    }
    console.log(todos);
  };
  return (
    <div className="task-input-container">
      <h1> Create a task</h1>
      <form onSubmit={submitHandler}>
        <label htmlFor="task">Task</label>
        <br />
        <br />
        <input
          type="text"
          placeholder="Enter the task here"
          onChange={(e) => setTask(e.target.value)}
          className="input-name"
        />
        <br />
        <br />
        <label htmlFor="tags">Tags</label>
        <br />
        <br />
        {/* <ul> */}
        <select
          onChange={(e) => setSelectedTag(e.target.value)}
          className="select-tag"
        >
          {TagsData.map((item) => {
            const { optionId, displayText } = item;
            return (
              <option key={optionId} value={optionId}>
                {displayText}
              </option>
            );
          })}
        </select>
        {/* </ul> */}
        <br />
        <br />
        <input type="submit" value="Add Task" className="add-button" />
      </form>
    </div>
  );
}
export default TaskInput;
