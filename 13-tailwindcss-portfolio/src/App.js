import { Hero, Navbar, Skills , About, Projects} from "./components/index";
const App = () => {
  return (
    <div>
      <Navbar />
      <Hero />
      <Skills />
      <About />
      <Projects/>
    </div>
  );
};

export default App;
