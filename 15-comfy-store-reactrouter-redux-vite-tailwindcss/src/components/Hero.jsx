import { Link } from "react-router-dom";
import Hero1 from "../assets/hero1.webp";
import Hero2 from "../assets/hero2.webp";
import Hero3 from "../assets/hero3.webp";
import Hero4 from "../assets/hero4.webp";

const carouselImages = [Hero1, Hero2, Hero3, Hero4];

const Hero = () => {
  return (
    <div className="grid lg:grid-cols-2 gap-24 items-center">
      <div>
        <h1 className="text-4xl font-bold max-w-2xl tracking-tight sm:text-6xl">
          we are changing the way people shop
        </h1>
        <p className="mt-8 max-w-xl text-lg leading-8">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Sit esse
          asperiores, veniam reiciendis illum quibusdam natus commodi expedita
          obcaecati pariatur veritatis provident culpa nobis voluptatibus
          excepturi voluptates ut facere voluptate assumenda molestiae quaerat
          quod. Saepe possimus dolorem amet doloremque placeat.
        </p>
        <div className="mt-10">
          <Link to="/products" className="btn btn-primary">
            Our Products
          </Link>
        </div>
      </div>
      <div className="hidden h-[28rem] lg:carousel carousel-center p-4 space-x-4 rounded-box bg-neutral">
        {carouselImages.map((image) => {
          return (
            <div key={image} className="carousel-item">
              <img
                src={image}
                className="rounded-box w-80 h-full object-cover"
              />
            </div>
          );

        })}
      </div>
    </div>
  );
};

export default Hero;
