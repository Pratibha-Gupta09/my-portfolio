import { motion } from "framer-motion";
import {
  FaReact,
  FaJs,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
  FaGitAlt,
  FaGithub,
} from "react-icons/fa";

import {
  SiTypescript,
  SiTailwindcss,
  SiMui,
  SiVite,
  SiFramer,
  SiAxios,
} from "react-icons/si";

import { Element } from "react-scroll";
import type { ReactNode } from "react";

interface Skill {
  name: string;
  icon: ReactNode;
}

const coreSkills: Skill[] = [
  {
    name: "React",
    icon: <FaReact />,
  },
  {
    name: "JavaScript",
    icon: <FaJs />,
  },
  {
    name: "TypeScript",
    icon: <SiTypescript />,
  },
];

const uiSkills: Skill[] = [
  {
    name: "HTML5",
    icon: <FaHtml5 />,
  },
  {
    name: "CSS3",
    icon: <FaCss3Alt />,
  },
  {
    name: "Tailwind CSS",
    icon: <SiTailwindcss />,
  },
  {
    name: "Bootstrap",
    icon: <FaBootstrap />,
  },
  {
    name: "Material UI",
    icon: <SiMui />,
  },
];

const tools: Skill[] = [
  {
    name: "Git",
    icon: <FaGitAlt />,
  },
  {
    name: "GitHub",
    icon: <FaGithub />,
  },
  {
    name: "Vite",
    icon: <SiVite />,
  },
  {
    name: "Framer Motion",
    icon: <SiFramer />,
  },
  {
    name: "Axios",
    icon: <SiAxios />,
  },
];

const SkillItem = ({ skill }: { skill: Skill }) => {
  return (
    <motion.div
      whileHover={{
        y: -4,
      }}
      transition={{
        duration: 0.2,
      }}
      className="
        flex
        items-center
        gap-3
        rounded-xl
        border
        border-white/10
        bg-white/[0.02]
        px-4
        py-3
        transition-colors
        duration-300
        hover:border-cyan-400/30
      "
    >
      <span className="text-xl text-cyan-400">{skill.icon}</span>

      <span className="text-sm font-medium text-gray-200">{skill.name}</span>
    </motion.div>
  );
};

const SkillGroup = ({
  title,
  description,
  skills,
}: {
  title: string;
  description: string;
  skills: Skill[];
}) => {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 25,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
        amount: 0.2,
      }}
      transition={{
        duration: 0.5,
      }}
      className="
        rounded-2xl
        border
        border-white/10
        bg-white/[0.02]
        p-6
        sm:p-7
      "
    >
      <h3 className="text-xl font-bold text-white">{title}</h3>

      <p className="mt-2 text-sm leading-6 text-gray-500">{description}</p>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {skills.map((skill) => (
          <SkillItem key={skill.name} skill={skill} />
        ))}
      </div>
    </motion.div>
  );
};

const Skills = () => {
  return (
    <Element name="skills">
      <section className="relative py-24 sm:py-28 text-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          {/* ================= HEADING ================= */}

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.3,
            }}
            transition={{
              duration: 0.6,
            }}
            className="text-center"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              My toolkit
            </p>

            <h2 className="text-4xl font-extrabold sm:text-5xl">
              Skills & <span className="text-cyan-400">Technologies</span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-gray-400 sm:text-base">
              Technologies I use to build responsive interfaces, reusable React
              components and modern web applications.
            </p>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-cyan-400" />
          </motion.div>

          {/* ================= SKILL GROUPS ================= */}

          <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* CORE */}

            <SkillGroup
              title="Core Frontend"
              description="The technologies I focus on most in my frontend development work."
              skills={coreSkills}
            />

            {/* UI */}

            <SkillGroup
              title="UI & Styling"
              description="Tools I use to create responsive and polished user interfaces."
              skills={uiSkills}
            />
          </div>

          {/* ================= TOOLS ================= */}

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            viewport={{
              once: true,
              amount: 0.2,
            }}
            transition={{
              duration: 0.5,
              delay: 0.1,
            }}
            className="
              mt-6
              rounded-2xl
              border
              border-white/10
              bg-white/[0.02]
              p-6
              sm:p-7
            "
          >
            <h3 className="text-xl font-bold text-white">Tools & Libraries</h3>

            <p className="mt-2 text-sm leading-6 text-gray-500">
              Supporting tools and libraries I use across my projects.
            </p>

            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {tools.map((skill) => (
                <SkillItem key={skill.name} skill={skill} />
              ))}
            </div>
          </motion.div>

          {/* ================= API NOTE ================= */}

          <motion.p
            initial={{
              opacity: 0,
            }}
            whileInView={{
              opacity: 1,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 0.5,
              delay: 0.2,
            }}
            className="
              mx-auto
              mt-8
              max-w-2xl
              text-center
              text-xs
              leading-6
              text-gray-500
            "
          >
            I also have hands-on experience integrating REST APIs into React
            applications using Axios.
          </motion.p>
        </div>
      </section>
    </Element>
  );
};

export default Skills;
