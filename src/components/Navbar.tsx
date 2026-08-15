import { FaBars, FaTimes } from "react-icons/fa";
import { useEffect, useState } from "react";
import { Link } from "react-scroll";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const closeMenu = () => {
    setOpen(false);
  };

  const navItems = [
    { label: "Home", target: "home" },
    { label: "About", target: "about" },
    { label: "Skills", target: "skills" },
    { label: "Projects", target: "projects" },
    { label: "Contact", target: "contact" },
  ];

  return (
    <header
      className={`
        fixed
        top-0
        left-0
        right-0
        z-50
        transition-all
        duration-300
        ${
          scrolled
            ? "bg-black/90 backdrop-blur-md border-b border-white/10"
            : "bg-black/70 backdrop-blur-sm"
        }
      `}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between">
          {/* ================= LOGO ================= */}

          <Link
            to="home"
            smooth
            duration={600}
            className="
              cursor-pointer
              text-3xl
              sm:text-4xl
              font-extrabold
              tracking-tight
              text-cyan-400
            "
          >
            Pratibha
          </Link>

          {/* ================= DESKTOP NAV ================= */}

          <nav className="hidden md:flex items-center gap-8">
            {navItems.map((item) => (
              <Link
                key={item.target}
                to={item.target}
                spy
                smooth
                duration={600}
                offset={-70}
                activeClass="text-cyan-400"
                className="
                  relative
                  cursor-pointer
                  text-[15px]
                  font-medium
                  text-gray-300
                  transition-colors
                  duration-300
                  hover:text-white
                "
              >
                {item.label}
              </Link>
            ))}

            {/* ================= RESUME ================= */}

            <a
              href="/Pratibha_Gupta_Resume.pdf"
              download="Pratibha_Gupta_Resume.pdf"
              className="
                ml-2
                px-5
                py-2.5
                rounded-lg
                bg-cyan-400
                text-black
                text-sm
                font-bold
                transition-all
                duration-300
                hover:bg-cyan-300
                hover:-translate-y-0.5
              "
            >
              Resume
            </a>
          </nav>

          {/* ================= MOBILE BUTTON ================= */}

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((prev) => !prev)}
            className="
              md:hidden
              w-10
              h-10
              rounded-lg
              border
              border-white/10
              text-cyan-400
              flex
              items-center
              justify-center
              text-xl
              hover:border-cyan-400
              transition
            "
          >
            {open ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* ================= MOBILE OVERLAY ================= */}

      {open && (
        <div
          className="
            fixed
            inset-0
            top-20
            bg-black/60
            backdrop-blur-sm
            md:hidden
          "
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      {/* ================= MOBILE MENU ================= */}

      <div
        className={`
          fixed
          top-20
          right-0
          bottom-0
          w-[280px]
          bg-[#0b0b0b]
          border-l
          border-white/10
          md:hidden
          transition-transform
          duration-300
          ${open ? "translate-x-0" : "translate-x-full"}
        `}
      >
        <nav className="flex flex-col px-7 py-8">
          {navItems.map((item) => (
            <Link
              key={item.target}
              to={item.target}
              spy
              smooth
              duration={600}
              offset={-70}
              activeClass="text-cyan-400"
              onClick={closeMenu}
              className="
                py-4
                border-b
                border-white/5
                cursor-pointer
                text-base
                font-medium
                text-gray-300
                hover:text-cyan-400
                transition
              "
            >
              {item.label}
            </Link>
          ))}

          {/* ================= MOBILE RESUME ================= */}

          <a
            href="/Pratibha_Gupta_Resume.pdf"
            download="Pratibha_Gupta_Resume.pdf"
            onClick={closeMenu}
            className="
              mt-7
              w-full
              py-3
              rounded-lg
              bg-cyan-400
              text-black
              text-center
              font-bold
              hover:bg-cyan-300
              transition
            "
          >
            Download Resume
          </a>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
