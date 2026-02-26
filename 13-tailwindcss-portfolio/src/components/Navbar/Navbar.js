import { links } from "../../Data/Data";
const Navbar = () => {
  return (
    <nav className="bg-emerald-100">
      <div className="align-element y-4 flex flex-col sm:flex-row sm:items-center sm:gap-x-12 sm:py-8">
        <h1 className="text-3xl font-bold">
          Web<span className="text-emerald-600">Dev</span>
        </h1>
        <div className="flex gap-x-3">
          {links.map((item) => {
            const { id, href, text } = item;
            return (
              <a
                key={id}
                href={href}
                className="capitalize text-lg tracking-wide hover:text-emerald-600 duration-300"
              >
                {text}
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
export default Navbar;
