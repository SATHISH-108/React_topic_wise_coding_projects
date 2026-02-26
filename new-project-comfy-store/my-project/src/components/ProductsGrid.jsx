import { useLoaderData, Link } from "react-router-dom"

const ProductsGrid=()=>{
    const {products, meta}= useLoaderData();
    return (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 mt-4 mb-4 rounded-box mt-2 ">
            {products.map((item)=>{
                const {id}=item;
              const {title, company, image, price}=item.attributes
                return (
                    <div className="flex flex-column bg-base-300 w-80 rounded-box items-center justify-center mt-3 mb-3 p-1" key={id}>
                    <Link to={`/products/${id}`}  key={id} className=" rounded-box">
                        <img src={image} alt={title} className="h-40 w-80 rounded-box object-cover"/>
                        <h1 className="text-xl">Title : {title}</h1>
                        <p>Company : {company}</p>
                        <p>Price : {price}</p>
                        </Link>
                        </div>
                )
            })}
        </div>
    )
}
export default ProductsGrid