import React from "react";
import { Element, Link } from "react-scroll";
import pratibha from "../assets/img/Pratibha.jpeg";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

/* ================= VARIANTS ================= */

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const imageReveal: Variants = {
  hidden: { opacity: 0, scale: 0.85 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.8, ease: "easeOut" },
  },
};

/* ================= COMPONENT ================= */

const About: React.FC = () => {
  return (
    <Element name="about">
      <section className="flex text-white px-6 md:min-h-screen justify-center items-center">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12"
        >
          {/* ================= IMAGE ================= */}
          <motion.div
            variants={imageReveal}
            animate={{
              y: [0, -12, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="w-full mt-10 md:w-1/2 flex justify-center md:justify-start"
          >
            <motion.img
              src={pratibha}
              alt="Pratibha Gupta"
              className="w-64 h-64 md:w-96 md:h-96 object-cover rounded-full
              border-4 border-cyan-400
              shadow-[0_0_25px_#00FFFF]
              hover:shadow-[0_0_50px_#00FFFF]
              transition"
            />
          </motion.div>

          {/* ================= TEXT ================= */}
          <motion.div
            variants={containerVariants}
            className="w-full md:w-1/2"
          >
            <motion.h2 variants={fadeUp} className="text-4xl font-bold mb-6">
              About <span className="text-cyan-400">Me</span>
            </motion.h2>

            <motion.p
              variants={fadeUp}
              className="text-gray-300 leading-relaxed mb-6"
            >
              Hi! I'm{" "}
              <span className="text-cyan-400 font-semibold">
                Pratibha Gupta
              </span>
              , a passionate Frontend Developer from Uttar Pradesh. I specialize
              in building modern and responsive web applications using{" "}
              <span className="text-cyan-400">
                React, Tailwind CSS, JavaScript, Node.js
              </span>
              .
            </motion.p>

            <motion.p
              variants={fadeUp}
              className="text-gray-300 leading-relaxed mb-6"
            >
              I love creating visually appealing user interfaces and smooth user
              experiences, turning ideas into real functional products.
            </motion.p>

            {/* ================= INFO BOXES ================= */}
            <motion.div
              variants={containerVariants}
              className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6"
            >
              {[
                { title: "Experience", value: "Fresher / Beginner" },
                { title: "Projects", value: "10+ Completed" },
                { title: "Location", value: "Maharajganj, UP" },
                { title: "Role", value: "Frontend Developer" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={fadeUp}
                  whileHover={{ scale: 1.05 }}
                  className="p-4 border border-cyan-400 rounded-lg text-center
                  hover:bg-cyan-400 hover:text-black transition"
                >
                  <h3 className="text-xl font-semibold">{item.title}</h3>
                  <p className="text-sm opacity-80">{item.value}</p>
                </motion.div>
              ))}
            </motion.div>

            {/* ================= BUTTON ================= */}
            <motion.div variants={fadeUp}>
              <Link
                to="contact"
                smooth
                duration={600}
                className="inline-block mt-8 px-6 py-3 border border-cyan-400
                text-cyan-400 rounded-lg cursor-pointer
                hover:bg-cyan-400 hover:text-black transition"
              >
                Contact Me
              </Link>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>
    </Element>
  );
};

export default About;
