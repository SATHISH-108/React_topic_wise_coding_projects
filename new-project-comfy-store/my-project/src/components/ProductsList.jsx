import { useLoaderData, Link } from "react-router-dom"

const ProductsList = () => {
    const { products } = useLoaderData()
    return (
        <div className="">
            {products.map((item) => {
                const { id } = item;
                const { title, company, image, price } = item.attributes
                return (
                    <div key={id} className=" mt-3 mb-3 bg-base-300 rounded-box p-2">
                        <Link to={`/products/${id}`} className="flex items-center justify-around">
                        <img src={image} alt={title} className="h-28 w-36 rounded-box"/>
                        <h1>{title}</h1>
                        <p>{company}</p>
                        <p>{price}</p>
                        </Link>
                        </div>
                )
            })}
        </div>
    )
}
export default ProductsList