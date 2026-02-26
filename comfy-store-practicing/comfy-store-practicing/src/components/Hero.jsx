import { Link } from "react-router-dom";
import Hero1 from "../assets/hero1.webp"
import Hero2 from "../assets/hero2.webp"
import Hero3 from "../assets/hero3.webp"
import Hero4 from "../assets/hero4.webp"
const Hero=()=>{
    const HeroImages=[Hero1, Hero2, Hero3, Hero4]
    return (
        <div className="flex ">
        <div>
          <h1>we are changing the way people shop</h1>
          <p>Lorem ipsum dolor sit, amet consectetur adipisicing elit. Mollitia nihil tempore sunt, nulla assumenda harum omnis cum enim corrupti architecto odit, nam, reiciendis adipisci iusto minima voluptatum quo itaque commodi. Aliquid nisi commodi vitae excepturi beatae, voluptas ducimus saepe nesciunt modi pariatur, ratione odio accusantium quia assumenda dolorem numquam, doloremque perspiciatis soluta eos. Provident ex aliquid expedita fugit explicabo dolore minus. Quos aperiam eligendi quasi</p>
          <Link to="/products" className="btn btn-primary">Our Products</Link>
        </div>
        <div className="carousel">
            {HeroImages.map((image)=>{
                return (
                    <div className="carousel-item card rounded-md" key={image}>
                <img src={image} alt="Hero-image" className="w-44 h-44"/>
                </div>
                )
            })}
        </div>
        </div>
    )
}
export default Hero;