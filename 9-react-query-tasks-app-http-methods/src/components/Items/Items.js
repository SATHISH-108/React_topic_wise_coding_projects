import React from "react";
import { SingleItem } from "../index";
// const Items = (props) => {
//   const { items } = props;
//   console.log(items);
//   const { id, title, isDone } = items;

//or
const Items = ({ items }) => {
  return (
    <div>
      {items.map((item) => (
        <SingleItem key={item.id} item={item} />
      ))}
    </div>
  );
};

export default Items;
