import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import Home from "./components/Home"
import About from "./pages/Abouts";
import SkillsSection from "./pages/Skills";
import Projects from "./pages/Project";
import Contact from "./pages/Contact";

const App = () => {
  return (
    <div className="bg-black text-white " >
      <Navbar />
      <Home />
      <About />
      <SkillsSection />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
};

export default App;
