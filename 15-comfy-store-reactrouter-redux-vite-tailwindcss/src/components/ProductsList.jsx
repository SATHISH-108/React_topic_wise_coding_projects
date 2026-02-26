import { useLoaderData } from "react-router-dom";
import { Link } from "react-router-dom";
const ProductsList = () => {
  const { products } = useLoaderData();

  return (
    // <div className="grid md:grid-cols-2 lg:grid-cols-3 pt-12 gap-4">
    <div className="grid gap-y-8 mt-12">
      {products.map((product) => {
        const { id } = product;
        const { title, price, image, company } = product.attributes;
        return (
          <Link
            to={`/products/${id}`}
            key={id}
            className="bg-base-100 shadow-xl hover:shadow-2xl duration-300 group p-8 rounded-lg flex flex-col gap-y-4 sm:flex-row flex-wrap"
          >
            <img
              src={image}
              alt={title}
              className="h-24 w-24 object-cover rounded-lg sm:h-32 sm:w-32 group-hover:scale-105 transition duration-300"
            />
            <div className="ml-0 sm:ml-16">
              <h3 className="capitalize font-medium text-lg">{title}</h3>
              <h4 className="capitalize text-md text-neutral-content">
                {company}
              </h4>
              <p className="font-medium ml-0 sm:ml-auto text-lg">${price/100}</p>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default ProductsList;
