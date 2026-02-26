
import { useLoaderData } from "react-router-dom";
import { Hero, FeaturedProducts } from "../components/index"
import { customFetch } from "../utili"
let url="/products?featured=true"
export const loader=async({request})=>{
    let response= await customFetch(url);
    const products= response.data.data
    return {products}
}
const Landing = () => {
    return (
        <div>
            <Hero />
            <FeaturedProducts />
        </div>
    )
}
export default Landing;