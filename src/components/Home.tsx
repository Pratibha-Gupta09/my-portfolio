import React from "react";
import girl from "../assets/img/Pratibha-removebg-preview.png";
import { FaWhatsapp, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import { Element, Link } from "react-scroll";
import { ReactTyped } from "react-typed";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

/* ================== TYPES ================== */

interface SocialIcon {
  icon: React.ReactNode;
  url: string;
  label: string;
}

/* ================== ANIMATIONS ================== */

const containerVariants: Variants = {
  hidden: { opacity: 1 },
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const textVariants: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

/* ================== COMPONENT ================== */

const PortfolioHero: React.FC = () => {
 const socialIcons: SocialIcon[] = [
  { icon: <FaGithub />, url: "https://github.com/Pratibha-Gupta09", label: "GitHub" },
  { icon: <FaLinkedinIn />, url: "https://www.linkedin.com/in/pratibha-gupta-36b724274/", label: "LinkedIn" },
  { icon: <FaWhatsapp />, url: "https://wa.me/917398661842", label: "WhatsApp" },
  { icon: <BiLogoGmail />, url: "mailto:pratibhaguptaa09@gmail.com", label: "Email" },
];

  return (
    <Element name="home">
      <section className="min-h-screen flex items-center text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col-reverse md:flex-row items-center gap-10">

            {/* ================= LEFT CONTENT ================= */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="w-full md:w-2/3"
            >
              <motion.p variants={textVariants} className="text-xl font-semibold">
                Hello, I'm
              </motion.p>

              <motion.h1
                variants={textVariants}
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="text-4xl md:text-6xl font-extrabold leading-tight
                hover:text-cyan-400 transition"
              >
                Pratibha Gupta
              </motion.h1>

              <motion.div
                variants={textVariants}
                className="mt-2 text-lg md:text-2xl font-semibold flex gap-2"
              >
                <span>And I'm a</span>
                <span className="text-cyan-400">
                  <ReactTyped
                    strings={[
                      "Web Developer",
                      "Frontend Developer",
                      "React Developer",
                    ]}
                    typeSpeed={60}
                    backSpeed={40}
                    loop
                  />
                </span>
              </motion.div>

              <motion.p
                variants={textVariants}
                className="mt-4 max-w-xl text-sm md:text-lg opacity-80"
              >
                I create beautiful and responsive websites using modern web
                technologies. Focused on performance and user experience —
                building pixel-perfect interfaces.
              </motion.p>

              {/* ================= BUTTONS ================= */}
              <motion.div
                variants={textVariants}
                className="mt-6 flex flex-wrap gap-4"
              >
                <Link
                  to="contact"
                  smooth
                  duration={600}
                  className="md:w-30 md:h-15 w-18 h-10 rounded-md text-black md:text-lg text-sm flex items-center justify-center font-bold
                  bg-cyan-400 shadow-[0_0_20px_#15e0e0]
                  hover:shadow-[0_0_35px_#15e0e0] cursor-pointer"
                >
                  Hire Me
                </Link>

                <a
                  href="https://wa.me/917398661842" 
                  className="md:w-35 md:h-15 w-25 h-10 flex items-center justify-center border border-cyan-400 rounded-md
                  md:text-lg  text-sm font-bold cursor-pointer
                  hover:bg-cyan-400 hover:text-black
                  hover:shadow-[0_0_30px_#15e0e0] transition"
                >
                  Contact Me
                </a>
              </motion.div>

              {/* ================= SOCIAL ICONS ================= */}
              <motion.div
                variants={textVariants}
                className="flex gap-6 mt-6"
              >
                {socialIcons.map((item, index) => (
                  <motion.a
                    key={index}
                    href={item.url}
                    aria-label={item.label}
                    whileHover={{ y: -6, scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="md:p-3 p-2 rounded-full border border-cyan-400
                    text-cyan-400 md:text-2xl  text-sm flex items-center justify-center
                    hover:bg-cyan-400 hover:text-black
                    hover:shadow-[0_0_35px_#15e0e0]"
                  >
                    {item.icon}
                  </motion.a>
                ))}
              </motion.div>
            </motion.div>

            {/* ================= RIGHT IMAGE ================= */}
            <motion.div
              className="w-full mt-25 md:w-1/2 flex justify-center items-center"
              initial={{ opacity: 1 }}
              animate={{ y: [0, -14, 0] }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
             <motion.img
  src={girl}
  alt="Pratibha Profile"
  initial={{ opacity: 0, scale: 0.8 }}
  animate={{
    opacity: 1,
    scale: 1,
    y: [0, -14, 0],
  }}
  transition={{
    opacity: { duration: 0.6 },
    scale: { duration: 0.6 },
    y: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  }}
  whileHover={{ scale: 1.05 }}
  className="
    w-60 h-60 md:w-96 md:h-96
    object-cover rounded-full
    border-4 border-cyan-400
    shadow-[0_0_50px_#00FFFF]
  "
/>

            </motion.div>

          </div>
        </div>
      </section>
    </Element>
  );
};

export default PortfolioHero;
