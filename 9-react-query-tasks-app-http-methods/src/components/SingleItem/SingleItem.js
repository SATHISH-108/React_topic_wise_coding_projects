import React from "react";

const SingleItem = (props) => {
  const { item } = props;
  const { id, isDone, title } = item;
  const deleteHandler = (id) => {
    console.log("delete");
  };
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-evenly",
      }}
    >
      <input
        type="checkbox"
        checked={isDone}
        onChange={() => console.log("edit")}
      />
      <p
        style={{
          textTransform: "capitalize",
          textDecoration: isDone ? "line-through" : "none",
        }}
      >
        {title}
      </p>
      <button onClick={() => deleteHandler(id)}>Delete</button>
    </div>
  );
};

export default SingleItem;
