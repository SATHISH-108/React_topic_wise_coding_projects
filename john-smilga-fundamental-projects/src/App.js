import Cart from "./Components/14-cart-useReducer/Cart";
import { useGlobalContext } from "./Components/14-cart-useReducer/Context";
function App() {
  const { loading } = useGlobalContext();
  if (loading) {
    return (
      <center>
        <h2>Loading ...</h2>
      </center>
    );
  }
  return (
    <div className="App">
      <Cart />
    </div>
  );
}

export default App;
