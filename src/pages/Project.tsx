import React from "react";
import { Element } from "react-scroll";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import saasDashboardImg from "../assets/img/saas-admin-dashboard.png";
import royalTouchImg from "../assets/img/royal-touch-salon.png";
import portfolioImg from "../assets/img/portfolio.png";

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
    y: 30,
  },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut",
    },
  },
};

interface ProjectType {
  id: number;
  title: string;
  category: string;
  description: string;
  technologies: string[];
  features: string[];
  image: string;
  liveLink: string;
  githubLink: string;
}

const Projects: React.FC = () => {
  const projectList: ProjectType[] = [
    {
      id: 1,
      title: "SaaS Admin Dashboard",
      category: "React + TypeScript",
      description:
        "A responsive admin dashboard focused on user management, analytics and reusable dashboard components.",
      technologies: [
        "React",
        "TypeScript",
        "MUI",
        "Tailwind CSS",
        "Recharts",
        "React Router",
      ],
      features: [
        "Protected Routes",
        "User CRUD",
        "Search & Pagination",
        "Analytics & Charts",
      ],
      image: saasDashboardImg,
      liveLink: "https://saas-admin-dashboard-pearl.vercel.app/",
      githubLink: "https://github.com/Pratibha-Gupta09/Saas-Admin-Dashboard",
    },

    {
      id: 2,
      title: "Royal Touch Salon",
      category: "Client Project",
      description:
        "A premium responsive salon website with online appointment booking and an admin system for managing appointments.",
      technologies: [
        "React",
        "JavaScript",
        "Tailwind CSS",
        "Framer Motion",
        "Node.js",
        "Express",
        "MongoDB",
      ],
      features: [
        "Online Appointment Booking",
        "Admin Authentication",
        "Appointment Management",
        "REST API Integration",
      ],
      image: royalTouchImg,
      liveLink: "https://royal-touch-salon-lilac.vercel.app/",
      githubLink: "https://github.com/Pratibha-Gupta09/Royal-Touch-Salon",
    },

    {
      id: 3,
      title: "Personal Portfolio",
      category: "React + TypeScript",
      description:
        "A responsive developer portfolio designed to showcase projects, technical skills and professional information.",
      technologies: [
        "React",
        "TypeScript",
        "Tailwind CSS",
        "Framer Motion",
        "React Scroll",
      ],
      features: [
        "Responsive Design",
        "Animated UI",
        "Project Showcase",
        "Resume & Contact",
      ],
      image: portfolioImg,
      liveLink: "#",
      githubLink: "https://github.com/Pratibha-Gupta09/my-portfolio",
    },
  ];

  return (
    <Element name="projects">
      <section className="py-24 text-white sm:py-28">
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{
            once: true,
            amount: 0.1,
          }}
          variants={containerVariants}
          className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10"
        >
          {/* ================= HEADING ================= */}

          <motion.div
            variants={fadeUp}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              My Work
            </p>

            <h2 className="text-4xl font-extrabold sm:text-5xl">
              Featured <span className="text-cyan-400">Projects</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base">
              A selection of projects that demonstrate my experience with React,
              TypeScript, responsive UI development and modern web technologies.
            </p>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-cyan-400" />
          </motion.div>

          {/* ================= PROJECT GRID ================= */}

          <motion.div
            variants={containerVariants}
            className="
              mt-14
              grid
              grid-cols-1
              gap-6
              md:grid-cols-2
              lg:grid-cols-3
            "
          >
            {projectList.map((project) => (
              <motion.article
                key={project.id}
                variants={fadeUp}
                className="
                  group
                  flex
                  flex-col
                  overflow-hidden
                  rounded-2xl
                  border
                  border-white/10
                  bg-[#0d0d0d]
                  transition-all
                  duration-300
                  hover:-translate-y-1
                  hover:border-cyan-400/30
                "
              >
                {/* ================= IMAGE ================= */}

                <div className="relative h-52 overflow-hidden">
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    loading="lazy"
                    className="
                      h-full
                      w-full
                      object-cover
                      transition-transform
                      duration-500
                      group-hover:scale-[1.03]
                    "
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                  <span
                    className="
                      absolute
                      bottom-4
                      left-4
                      rounded-md
                      border
                      border-white/10
                      bg-black/70
                      px-3
                      py-1.5
                      text-xs
                      font-medium
                      text-gray-200
                      backdrop-blur-sm
                    "
                  >
                    {project.category}
                  </span>
                </div>

                {/* ================= CONTENT ================= */}

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-xl font-bold text-white transition-colors duration-300 group-hover:text-cyan-400">
                    {project.title}
                  </h3>

                  <p className="mt-3 text-sm leading-6 text-gray-400">
                    {project.description}
                  </p>

                  {/* ================= TECHNOLOGIES ================= */}

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="
                          rounded-md
                          border
                          border-white/10
                          bg-white/[0.03]
                          px-2.5
                          py-1
                          text-[11px]
                          font-medium
                          text-gray-300
                        "
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  {/* ================= FEATURES ================= */}

                  <div className="mt-6">
                    <h4 className="text-xs font-semibold uppercase tracking-wider text-gray-300">
                      Key Features
                    </h4>

                    <ul className="mt-3 space-y-2">
                      {project.features.map((feature) => (
                        <li
                          key={feature}
                          className="flex items-start gap-2 text-xs leading-5 text-gray-400"
                        >
                          <span className="mt-0.5 text-cyan-400">✓</span>

                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* ================= BUTTONS ================= */}

                  <div className="mt-auto flex flex-wrap gap-3 pt-7">
                    {project.liveLink !== "#" && (
                      <a
                        href={project.liveLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex
                          items-center
                          gap-2
                          rounded-lg
                          bg-cyan-400
                          px-4
                          py-2.5
                          text-xs
                          font-bold
                          text-black
                          transition
                          duration-300
                          hover:bg-cyan-300
                        "
                      >
                        <FaExternalLinkAlt size={12} />
                        Live Demo
                      </a>
                    )}

                    {project.githubLink !== "#" && (
                      <a
                        href={project.githubLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="
                          inline-flex
                          items-center
                          gap-2
                          rounded-lg
                          border
                          border-gray-700
                          px-4
                          py-2.5
                          text-xs
                          font-semibold
                          text-gray-300
                          transition
                          duration-300
                          hover:border-cyan-400
                          hover:text-cyan-400
                        "
                      >
                        <FaGithub size={15} />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </motion.div>
      </section>
    </Element>
  );
};

export default Projects;
