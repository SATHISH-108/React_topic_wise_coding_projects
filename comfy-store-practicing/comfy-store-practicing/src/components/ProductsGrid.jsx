import { useLoaderData , Link} from "react-router-dom"

const ProductsGrid=()=>{
    const {data, meta}=useLoaderData()
    return (
        <div className="flex items-center justify-around flex-wrap mt-12">
            {data.map((item)=>{
                const {id}= item;
                const { title, image, company}= item.attributes
                return (
                    <Link to={`/products/${id}`} key={id} className="bg-base-300 p-2 rounded-box">
                        <img src={image} alt={title} className="h-72 w-72 rounded-box"/>
                        <h1>{title}</h1>
                        <p>{company}</p>
                    </Link>
                )
            })}
        </div>
    )
}
export default ProductsGrid