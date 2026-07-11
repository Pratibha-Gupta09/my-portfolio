import { FaBars, FaTimes } from "react-icons/fa";
import { useState, useEffect } from "react";
import { Link } from "react-scroll";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll background change logic
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) setScrolled(true);
      else setScrolled(false);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`w-full mx-auto fixed top-0 left-0 right-0 flex items-center justify-between 
      py-2 px-4 z-50 transition-all duration-300
      ${
        scrolled
          ? "bg-black/70 backdrop-blur-md shadow-[0_0_25px_rgba(0,255,255,0.3)]"
          : "bg-transparent"
      }`}
    >
      <div className="container mx-auto flex  items-center justify-between">
      {/* Logo */}
      <Link
        to="home"
        smooth={true}
        duration={500}
        className="md:text-6xl text-4xl text-cyan-400 font-bold cursor-pointer"
      >
        Pratibha
      </Link>

      {/* Desktop Menu */}
      <nav className="space-x-6 hidden md:flex text-xl font-semibold items-center">
        <Link to="home" smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400 ">
          Home
        </Link>
        <Link to="about" smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400 ">
          About
        </Link>
        <Link to="skills" smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400 ">
          Skills
        </Link>
        <Link to="projects" smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400 ">
          Projects
        </Link>
        <Link to="contact" smooth={true} duration={500} className="cursor-pointer hover:text-cyan-400 ">
          Contact
        </Link>

        <a
          href="/Pratibha_Gupta_Resume.pdf"
          download="Pratibha_Gupta_Resume.pdf"
          className="ml-4 px-4 py-2 rounded-md text-black text-xl font-bold bg-cyan-400
          shadow-[0_0_20px_#15e0e0] hover:shadow-[0_0_35px_#15e0e0] transition"
        >
          Download CV
        </a>
      </nav>

      {/* Hamburger */}
      <div className="md:hidden text-3xl text-cyan-400" onClick={() => setOpen(true)}>
        <FaBars />
      </div>

      {/* Mobile Menu */}
      <div
        className={`fixed top-0 right-0 w-64 h-full bg-[#0d0d0d] text-white shadow-xl transform 
        ${open ? "translate-x-0" : "translate-x-full"} transition-transform duration-300 md:hidden`}
      >
        <div className="flex justify-end p-5 text-3xl" onClick={() => setOpen(false)}>
          <FaTimes />
        </div>

        <nav className="flex flex-col items-start gap-6 px-8 text-lg font-semibold">
          <Link onClick={() => setOpen(false)} to="home" smooth duration={500}>
            Home
          </Link>
          <Link onClick={() => setOpen(false)} to="about" smooth duration={500}>
            About
          </Link>
          <Link onClick={() => setOpen(false)} to="skills" smooth duration={500}>
            Skills
          </Link>
          <Link onClick={() => setOpen(false)} to="projects" smooth duration={500}>
            Projects
          </Link>
          <Link onClick={() => setOpen(false)} to="contact" smooth duration={500}>
            Contact
          </Link>

          <button className="mt-4 px-4 py-2 rounded-md text-black text-xl font-bold bg-cyan-400
            shadow-[0_0_20px_#15e0e0] hover:shadow-[0_0_35px_#15e0e0] transition w-full text-center">
            Download CV
          </button>
        </nav>
      </div>
      </div>
    </header>
  );
};

export default Navbar;
