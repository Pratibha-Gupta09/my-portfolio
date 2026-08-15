import React from "react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import { Element, Link } from "react-scroll";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

import girl from "../assets/img/pratibha_gupta.jpeg";

interface SocialIcon {
  icon: React.ReactNode;
  url: string;
  label: string;
}

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const fadeUp: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: "easeOut",
    },
  },
};

const PortfolioHero: React.FC = () => {
  const socialIcons: SocialIcon[] = [
    {
      icon: <FaGithub />,
      url: "https://github.com/Pratibha-Gupta09",
      label: "GitHub",
    },
    {
      icon: <FaLinkedinIn />,
      url: "https://www.linkedin.com/in/pratibha-gupta-36b724274/",
      label: "LinkedIn",
    },
    {
      icon: <BiLogoGmail />,
      url: "mailto:pratibhaguptaa09@gmail.com",
      label: "Email",
    },
  ];

  return (
    <Element name="home">
      <section className="relative min-h-screen overflow-hidden text-white">
        {/* ================= BACKGROUND DECORATION ================= */}

        <div className="pointer-events-none absolute right-0 top-1/4 h-72 w-72 rounded-full bg-cyan-400/5 blur-3xl" />

        <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-cyan-400/5 blur-3xl" />

        {/* ================= MAIN CONTAINER ================= */}

        <div className="relative z-10 mx-auto flex min-h-screen max-w-7xl items-center px-6 py-24 sm:px-8 lg:px-10">
          <div
            className="
              grid
              w-full
              grid-cols-1
              items-center
              gap-12
              pt-16
              lg:grid-cols-[1.15fr_0.85fr]
              lg:gap-16
              lg:pt-20
            "
          >
            {/* ==================================================
                PHOTO
                Mobile: FIRST
                Desktop: SECOND
            ================================================== */}

            <motion.div
              initial={{
                opacity: 0,
                y: -25,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.7,
                ease: "easeOut",
              }}
              className="
                order-1
                flex
                justify-center
                lg:order-2
                lg:justify-end
              "
            >
              <div
                className="
                  relative
                  w-[270px]
                  sm:w-[310px]
                  lg:w-[370px]
                "
              >
                {/* Back Decorative Frame */}

                <div
                  className="
                    absolute
                    inset-0
                    translate-x-3
                    translate-y-3
                    rounded-[1.75rem]
                    border
                    border-cyan-400/20
                    bg-cyan-400/5
                  "
                />

                {/* Main Photo Frame */}

                <div
                  className="
                    relative
                    overflow-hidden
                    rounded-[1.75rem]
                    border
                    border-cyan-400/30
                    bg-[#0b0b0b]
                  "
                >
                  {/* Top Accent */}

                  <div
                    className="
                      absolute
                      left-0
                      top-0
                      z-10
                      h-1
                      w-20
                      bg-cyan-400
                    "
                  />

                  {/* Photo */}

                  <img
                    src={girl}
                    alt="Pratibha Gupta - React Frontend Developer"
                    className="
                      h-[350px]
                      w-full
                      object-cover
                      object-top
                      sm:h-[400px]
                      lg:h-[460px]
                    "
                  />

                  {/* Bottom Gradient */}

                  <div
                    className="
                      absolute
                      bottom-0
                      left-0
                      right-0
                      h-32
                      bg-gradient-to-t
                      from-black
                      via-black/80
                      to-transparent
                    "
                  />

                  {/* Photo Label */}

                  <div
                    className="
                      absolute
                      bottom-0
                      left-0
                      z-10
                      px-5
                      py-5
                    "
                  >
                    <p
                      className="
                        text-xs
                        font-semibold
                        uppercase
                        tracking-[0.2em]
                        text-cyan-400
                      "
                    >
                      Frontend Developer
                    </p>

                    <p className="mt-1 text-sm text-gray-300">
                      React • TypeScript • JavaScript
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* ==================================================
                CONTENT
                Mobile: SECOND
                Desktop: FIRST
            ================================================== */}

            <motion.div
              variants={containerVariants}
              initial="hidden"
              animate="show"
              className="
                order-2
                text-center
                lg:order-1
                lg:text-left
              "
            >
              {/* Intro */}

              <motion.p
                variants={fadeUp}
                className="
                  mb-4
                  text-sm
                  font-semibold
                  uppercase
                  tracking-[0.25em]
                  text-cyan-400
                "
              >
                Hello, I'm
              </motion.p>

              {/* Name */}

              <motion.h1
                variants={fadeUp}
                className="
                  text-5xl
                  font-extrabold
                  leading-[1.05]
                  tracking-tight
                  sm:text-6xl
                  lg:text-[4.5rem]
                "
              >
                Pratibha <span className="text-cyan-400">Gupta</span>
              </motion.h1>

              {/* Role */}

              <motion.h2
                variants={fadeUp}
                className="
                  mt-5
                  text-2xl
                  font-bold
                  text-gray-100
                  sm:text-3xl
                  lg:text-[2rem]
                "
              >
                React Frontend Developer
              </motion.h2>

              {/* Description */}

              <motion.p
                variants={fadeUp}
                className="
                  mx-auto
                  mt-5
                  max-w-xl
                  text-base
                  leading-7
                  text-gray-400
                  lg:mx-0
                "
              >
                I build responsive and user-focused web applications using
                React, TypeScript and modern UI technologies, with a strong
                focus on clean interfaces and reusable components.
              </motion.p>

              {/* ================= BUTTONS ================= */}

              <motion.div
                variants={fadeUp}
                className="
                  mt-8
                  flex
                  flex-wrap
                  justify-center
                  gap-4
                  lg:justify-start
                "
              >
                {/* View Projects */}

                <Link
                  to="projects"
                  smooth
                  duration={600}
                  offset={-70}
                  className="
                    cursor-pointer
                    rounded-lg
                    bg-cyan-400
                    px-6
                    py-3
                    text-sm
                    font-bold
                    text-black
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:bg-cyan-300
                  "
                >
                  View My Work
                </Link>

                {/* Resume */}

                <a
                  href="/Pratibha_Gupta_Resume.pdf"
                  download="Pratibha_Gupta_Resume.pdf"
                  className="
                    rounded-lg
                    border
                    border-cyan-400
                    px-6
                    py-3
                    text-sm
                    font-bold
                    text-cyan-400
                    transition-all
                    duration-300
                    hover:-translate-y-0.5
                    hover:bg-cyan-400
                    hover:text-black
                  "
                >
                  Download Resume
                </a>
              </motion.div>

              {/* ================= SOCIAL LINKS ================= */}

              <motion.div
                variants={fadeUp}
                className="
                  mt-7
                  flex
                  justify-center
                  gap-3
                  lg:justify-start
                "
              >
                {socialIcons.map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target={item.url.startsWith("http") ? "_blank" : undefined}
                    rel={
                      item.url.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    aria-label={item.label}
                    className="
                      flex
                      h-10
                      w-10
                      items-center
                      justify-center
                      rounded-lg
                      border
                      border-gray-700
                      text-lg
                      text-gray-300
                      transition-all
                      duration-300
                      hover:-translate-y-1
                      hover:border-cyan-400
                      hover:text-cyan-400
                    "
                  >
                    {item.icon}
                  </a>
                ))}
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>
    </Element>
  );
};

export default PortfolioHero;
