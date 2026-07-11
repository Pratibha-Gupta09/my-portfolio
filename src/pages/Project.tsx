import React from "react";
import { Element } from "react-scroll";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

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

const imageHover: Variants = {
  hover: {
    scale: 1.1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};


interface ProjectType {
  id: number;
  title: string;
  description: string;
  image: string;
  link: string;
}

const Projects: React.FC = () => {
  const projectList: ProjectType[] = [
    {
      id: 1,
      title: "Shopping Cart App",
      description:
        "A modern shopping app built using React, React Router, and localStorage.",
      image:
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&w=800&q=80",
      link: "#",
    },
    {
      id: 2,
      title: "Blog Application",
      description:
        "Blog app created with Node.js, Express.js, and EJS — fully responsive UI.",
      image:
        "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&w=800&q=80",
      link: "#",
    },
    {
      id: 3,
      title: "Notes App",
      description:
        "React Notes app with CRUD functionality and localStorage support.",
     image:
      "https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&w=800&q=80",
       link: "#",
    },
  ];

  return (
    <Element name="projects">
      <section className="text-white flex justify-center items-center py-7 px-4 min-h-screen">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          variants={containerVariants}
          className="max-w-6xl mx-auto text-center"
        >
          {/* ================= HEADING ================= */}
          <motion.h2
            variants={fadeUp}
            className="text-4xl font-bold mb-16"
          >
            My <span className="text-cyan-400">Projects</span>
          </motion.h2>

          {/* ================= PROJECT CARDS ================= */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10"
          >
            {projectList.map((project) => (
              <motion.div
                key={project.id}
                variants={fadeUp}
                whileHover={{ y: -10, scale: 1.05 }}
                transition={{ type: "spring", stiffness: 200 }}
                className="bg-[#0e0e0e] border border-cyan-400 rounded-xl overflow-hidden
                shadow-lg hover:shadow-cyan-400 hover:border-white"
              >
                {/* Image */}
                <motion.div
                  variants={imageHover}
                  whileHover="hover"
                  className="overflow-hidden"
                >
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover"
                  />
                </motion.div>

                {/* Content */}
                <div className="p-6 text-left">
                  <h3 className="text-xl font-semibold mb-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-400 text-sm mb-4">
                    {project.description}
                  </p>

                  <motion.a
                    href={project.link}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="inline-block px-4 py-2 border border-cyan-400 text-cyan-400 rounded-lg
                    hover:bg-cyan-400 hover:text-black transition"
                  >
                    View Project
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </section>
    </Element>
  );
};

export default Projects;
