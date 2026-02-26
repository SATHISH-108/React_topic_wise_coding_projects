import "./TagsFilter.css";

function TagsFilter({ item, id }) {
  const { taskInput, tag } = item;
  return (
    <li key={id} className="tags-filter-container">
      <p>
        {taskInput.slice(0, 1).toUpperCase() + taskInput.slice(1).toLowerCase()}
      </p>
      <button type="button" className="list-button">
        {tag.slice(0, 1).toUpperCase() + tag.slice(1).toLowerCase()}
      </button>
    </li>
  );
}
export default TagsFilter;
