import { Link } from "react-router-dom";
import { Hero , FeaturedProducts} from "../components/index";
import { customFetch } from "../Utilies/index";
let url="/products?featured=true"
export const loader= async ({request})=>{
    let response= await customFetch(url)
    return {data:response.data.data, meta:response.data.meta}
}
const Landing=()=>{
    return (
        <div className="pr-24 pl-24">
        <Hero/>
        <FeaturedProducts/>
        </div>
    )
}
export default Landing;