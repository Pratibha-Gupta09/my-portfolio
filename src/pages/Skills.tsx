import React from "react";
import { FaHtml5, FaCss3Alt, FaReact, FaNodeJs } from "react-icons/fa";
import { SiJavascript, SiTailwindcss, SiExpress, SiMongodb,  SiTypescript } from "react-icons/si";
import { Element } from "react-scroll";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

const containerVariants: Variants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const progressVariants: Variants = {
  hidden: { width: "0%" },
  show: (level: number) => ({
    width: `${level}%`,
    transition: { duration: 1.2, ease: "easeOut" },
  }),
};


interface SkillType {
  id: number;
  name: string;
  icon: React.ReactNode;
  level: number;
}

const Skills: React.FC = () => {
  const skills: SkillType[] = [
    { id: 1, name: "HTML", icon: <FaHtml5 />, level: 90 },
    { id: 2, name: "CSS", icon: <FaCss3Alt />, level: 85 },
    { id: 3, name: "JavaScript", icon: <SiJavascript />, level: 80 },
    { id: 4, name: "React", icon: <FaReact />, level: 75 },
    { id: 5, name: "TypeScript", icon: <SiTypescript />, level: 50 },
    { id: 6, name: "Tailwind CSS", icon: <SiTailwindcss />, level: 85 },
    { id: 7, name: "Node.js", icon: <FaNodeJs />, level: 70 },
    { id: 8, name: "Express.js", icon: <SiExpress />, level: 65 },
    { id: 9, name: "MongoDB", icon: <SiMongodb />, level: 60 },
  ];

  return (
    <Element name="skills">
      <section className="min-h-screen text-white py-10 px-6 flex items-center">
        <div className="md:max-w-[80%] mx-auto w-full">

          {/* ================= HEADING ================= */}
          <motion.h2
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-4xl font-bold text-center mb-16"
          >
            My <span className="text-cyan-400">Skills</span>
          </motion.h2>

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="w-full flex flex-col md:flex-row gap-12 md:gap-20"
          >

            {/* ================= LEFT: ICONS ================= */}
            <motion.div
              variants={containerVariants}
              className="md:w-1/2 grid grid-cols-2  md:grid-cols-3 gap-10"
            >
              {skills.map((skill) => (
                <motion.div
                    key={skill.id}
                    variants={fadeUp}
                    whileHover={{ scale: 1.1 }}
                    transition={{ type: "spring", stiffness: 300, damping: 15 }}
                    className="flex flex-col items-center justify-center p-6 border border-cyan-400 rounded-xl
                  hover:bg-cyan-400 hover:text-black
                    shadow-[0_0_15px_#00FFFF]"
                  >
                  <div  aria-label={skill.name} className="text-4xl mb-3">{skill.icon}</div>
                  <p className="font-semibold">{skill.name}</p>
                </motion.div>

              ))}
            </motion.div>

            {/* ================= RIGHT: PROGRESS ================= */}
            <motion.div
              variants={containerVariants}
              className="md:w-1/2 space-y-6"
            >
              {skills.map((skill) => (
                <motion.div key={skill.id} variants={fadeUp}>
                  <div className="flex justify-between mb-1">
                    <span className="font-medium">{skill.name}</span>
                    <span className="text-cyan-400">{skill.level}%</span>
                  </div>

                  <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                    <motion.div
                      custom={skill.level}
                      variants={progressVariants}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true }}
                      className="bg-cyan-400 h-3 rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </motion.div>

          </motion.div>
        </div>
      </section>
    </Element>
  );
};

export default Skills;
