import Hero1 from "../assets/hero1.webp"
import Hero2 from "../assets/hero2.webp"
import Hero3 from "../assets/hero3.webp"
import Hero4 from "../assets/hero4.webp"
const carouselImages=[Hero1, Hero2, Hero3, Hero4];
const Hero=()=>{
    return (
        <div className="lg:grid grid-cols-2 mt-4">
            <div>
                <h1 className="text-4xl">We are changing the way people shop</h1>
                <p className="text-lg mt-4">Lorem ipsum dolor sit amet consectetur adipisicing elit. Odit, eveniet? Fugit dolorum molestiae earum sint totam itaque similique temporibus pariatur facilis maxime cupiditate delectus inventore, voluptatem, at repellat magnam ab consectetur magni autem, incidunt vero. Repellat quisquam commodi,</p>
                <button className="btn btn-primary btn-md mt-4">our products</button>
            </div>
            {/* carousel image */}
            <div className="carousel hidden lg:flex items-center border border-box bg-black hidden">
                {carouselImages.map((image)=>{
                    return(
                    <div key={image} className="object-cover carousel-item">
                    <img src={image} alt="carousel-image" className="h-80 w-90 "/>
                    </div>
                    )
                })
                }
            </div>
        </div>
    )
}
export default Hero;