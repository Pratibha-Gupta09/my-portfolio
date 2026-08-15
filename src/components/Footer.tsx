import React from "react";
import { FaGithub, FaLinkedinIn, FaHeart } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import { Link } from "react-scroll";

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 text-white">
      <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
        {/* ================= MAIN FOOTER ================= */}

        <div className="flex flex-col gap-8 py-10 md:flex-row md:items-center md:justify-between">
          {/* ================= BRAND ================= */}

          <div className="text-center md:text-left">
            <Link
              to="home"
              smooth
              duration={600}
              className="cursor-pointer text-xl font-bold"
            >
              Pratibha
              <span className="text-cyan-400">.</span>
            </Link>

            <p className="mt-2 text-sm text-gray-500">
              React Frontend Developer
            </p>
          </div>

          {/* ================= NAVIGATION ================= */}

          <nav className="flex flex-wrap justify-center gap-x-6 gap-y-3">
            {[
              { name: "Home", to: "home" },
              { name: "About", to: "about" },
              { name: "Skills", to: "skills" },
              { name: "Projects", to: "projects" },
              { name: "Contact", to: "contact" },
            ].map((item) => (
              <Link
                key={item.name}
                to={item.to}
                smooth
                duration={600}
                offset={-70}
                className="
                  cursor-pointer
                  text-sm
                  text-gray-500
                  transition
                  duration-300
                  hover:text-cyan-400
                "
              >
                {item.name}
              </Link>
            ))}
          </nav>

          {/* ================= SOCIAL LINKS ================= */}

          <div className="flex justify-center gap-3 md:justify-end">
            <a
              href="https://github.com/Pratibha-Gupta09"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-lg
                border
                border-white/10
                text-gray-400
                transition
                duration-300
                hover:border-cyan-400
                hover:text-cyan-400
              "
            >
              <FaGithub />
            </a>

            <a
              href="https://www.linkedin.com/in/pratibha-gupta-36b724274/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-lg
                border
                border-white/10
                text-gray-400
                transition
                duration-300
                hover:border-cyan-400
                hover:text-cyan-400
              "
            >
              <FaLinkedinIn />
            </a>

            <a
              href="mailto:pratibhaguptaa09@gmail.com"
              aria-label="Email"
              className="
                flex
                h-10
                w-10
                items-center
                justify-center
                rounded-lg
                border
                border-white/10
                text-gray-400
                transition
                duration-300
                hover:border-cyan-400
                hover:text-cyan-400
              "
            >
              <BiLogoGmail />
            </a>
          </div>
        </div>

        {/* ================= BOTTOM ================= */}

        <div
          className="
            flex
            flex-col
            gap-3
            border-t
            border-white/10
            py-5
            text-center
            text-xs
            text-gray-600
            sm:flex-row
            sm:items-center
            sm:justify-between
          "
        >
          <p>© {currentYear} Pratibha Gupta. All rights reserved.</p>

          <p className="flex items-center justify-center gap-1">
            Built with
            <FaHeart className="text-cyan-400" size={11} />
            using React
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
