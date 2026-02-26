const About = () => {
  return (
    <>
      <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-x-6">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">We love</h1>
        <div className="stats bg-primary shadow">
          <div className="stat">
            <div className="stat-title text-4xl text-primary-content font-bold tracking-widest">comfy</div>
          </div>
        </div>
      </div>
      <p className="mt-6 text-lg leading-8 mx-auto max-w-2xl">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Minima,
        cupiditate obcaecati labore ipsum dolor harum, porro fuga, magni
        assumenda qui hic dicta. Laudantium assumenda aperiam dolorum ipsa,
        error et repudiandae placeat quae ipsam officia, nam at dolores officiis
        impedit totam?
      </p>
    </>
  );
};

export default About;
