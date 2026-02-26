import { useLoaderData, Link} from "react-router-dom"

const ProductsList=()=>{
    const {data, meta}= useLoaderData()
    return (
        <div>
            {data.map((item)=>{
                const {id}=item;
                const {title, image, price, company}= item.attributes
                return (
                    <Link to={`/products/{id}`} key={id} className="flex items-center justify-around bg-base-300 m-2 p-2 rounded-box">
                        <img src={image} alt={title} className="h-20 w-20 rounded-box"/>
                        <h1>{title}</h1>
                        <p>{price}</p>
                        <p>{company}</p>
                        </Link>
                )
            })}
        </div>
    )
}
export default ProductsList