function Cart({ data, cartIndex }) {
  const { title, name } = data;
  return (
    <div>
      {data[cartIndex].map((item) => {
        const { title, name } = item;
        return (
          <div>
            <br />
            <br />
            <p>{title}</p>
            <p>{name}</p>
          </div>
        );
      })}
    </div>
  );
}
export default Cart;
