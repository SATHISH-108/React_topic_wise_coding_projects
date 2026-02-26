import "./TagsList.css";

import TagsData from "../TagsData/TagsData";
import TagsFilter from "../TagsFilter/TagsFilter";

function TagsList(props) {
  const { value } = props;
  const { activeTag, setActiveTag, todos } = value;
  const tagButtonHandler = (tagId) => {
    setActiveTag(tagId === activeTag ? null : tagId);
    console.log(tagId);
  };
  const filteredItems = activeTag
    ? todos.filter((item) => item.tag === activeTag)
    : todos;
  console.log(filteredItems);
  return (
    <div className="tags-list-container">
      <h1>Tags</h1>
      <ul className="un-ordered-list-container">
        {TagsData.map((item) => {
          const { optionId, displayText } = item;
          return (
            <li className="list-item-button">
              <button
                type="button"
                key={optionId}
                value={optionId}
                onClick={() => tagButtonHandler(optionId)}
                className={optionId === activeTag ? "active" : "inactive"}
              >
                {displayText}
              </button>
            </li>
          );
        })}
      </ul>

      <div>
        <h1>Tasks</h1>
        {todos.length < 1 ? (
          <center>
            <h1>No Tasks Added Yet</h1>
          </center>
        ) : (
          <ul>
            {filteredItems.map((item) => (
              <TagsFilter item={item} key={item.id} />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
export default TagsList;
