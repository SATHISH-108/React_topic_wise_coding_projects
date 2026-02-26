import { Link, useLoaderData } from "react-router-dom";
const ProductsGrid = () => {
  const { products } = useLoaderData();
  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 pt-12 gap-4">
      {products.map((product) => {
        // console.log(products) //products.length //3 (you can get 3 items only.) //22 (you can get no. of products)
        const { id } = product;
        const { title, price, image } = product.attributes;
        return (
          <Link
            to={`/products/${id}`}
            key={id}
            className="card w-full shadow-xl hover:shadow-2xl transition duration-300"
          >
            <figure className="pt-4 px-4">
              <img
                src={image}
                alt={title}
                className="rounded-xl w-full h-64 md:h-48 object-cover"
              />
            </figure>
            <div className="card-body items-center text-center">
              <h2 className=" card-title capitalize tracking-wider">{title}</h2>
              <span className="text-secondary">{price}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default ProductsGrid;


