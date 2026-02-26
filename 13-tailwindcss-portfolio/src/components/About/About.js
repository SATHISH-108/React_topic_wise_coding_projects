import aboutImage from "../../assets/about_image.jpeg";
import SectionTitle from "../SectionTitle/SectionTitle";
const About = () => {
  return (
    <div id="about" className="bg-white py-20">
      <div className="align-element grid md:grid-cols-2 items-center gap-16">
        <img src={aboutImage} alt="About_Image" />
        <article>
          <SectionTitle text="code and Coffe" />
          <p className="text-slate-600 mt-8 leading-loose">
            t is a long established fact that a reader will be distracted by the
            readable content of a page when looking at its layout. The point of
            using Lorem Ipsum is that it has a more-or-less normal distribution
            of letters, as opposed to using 'Content here, content here', making
            it look like readable English. Many desktop publishing packages and
            web page editors now use Lorem Ipsum as their default model text,
            and a search for 'lorem ipsum' will uncover many web sites still in
            their infancy.
          </p>
        </article>
      </div>
    </div>
  );
};
export default About;
