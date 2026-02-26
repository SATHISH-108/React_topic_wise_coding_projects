import { useState } from "react";
import Products from "./components/JsonData/JsonData";
const App = () => {
  const [searchItem, setSearchItem] = useState("");
  return (
    <center>
      <input
        type="search"
        placeholder="Searching..."
        onChange={(e) => setSearchItem(e.target.value)}
      />
      <hr />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-around",
        }}
      >
        {Products.filter((item) => {
          if (searchItem === "") {
            return item;
          } else if (
            item.title.toLowerCase().includes(searchItem.toLowerCase())
          ) {
            return item;
          }
        }).map((item) => {
          const { title, image, id, price } = item;
          return (
            <div key={id}>
              <img
                src={image}
                alt={title}
                style={{ height: "250px", width: "250px" }}
              />
              <p>{title}</p>
              <p>{price}</p>
            </div>
          );
        })}
      </div>
    </center>
  );
};
export default App;
