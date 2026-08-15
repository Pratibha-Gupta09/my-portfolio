import { motion } from "framer-motion";
import { FaCode, FaReact } from "react-icons/fa";
import { SiTypescript, SiTailwindcss } from "react-icons/si";
import { Element } from "react-scroll";

const About = () => {
  const highlights = [
    {
      icon: <FaReact />,
      title: "React Development",
      description:
        "Building component-based and responsive interfaces with React.",
    },
    {
      icon: <SiTypescript />,
      title: "TypeScript",
      description:
        "Writing structured and maintainable frontend code with TypeScript.",
    },
    {
      icon: <SiTailwindcss />,
      title: "Modern UI",
      description:
        "Creating clean responsive layouts using Tailwind CSS and modern UI patterns.",
    },
  ];

  return (
    <Element name="about">
      <section className="relative py-24 sm:py-28 text-white">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          {/* ================= SECTION HEADING ================= */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Get to know me
            </p>

            <h2 className="text-4xl font-extrabold sm:text-5xl">
              About <span className="text-cyan-400">Me</span>
            </h2>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-cyan-400" />
          </motion.div>

          {/* ================= MAIN CONTENT ================= */}

          <div className="mt-16 grid grid-cols-1 items-start gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            {/* ================= LEFT ================= */}

            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/[0.02]
                p-7
                sm:p-8
              "
            >
              <div className="mb-6 flex items-center gap-4">
                <div
                  className="
                    flex
                    h-12
                    w-12
                    items-center
                    justify-center
                    rounded-xl
                    bg-cyan-400/10
                    text-xl
                    text-cyan-400
                  "
                >
                  <FaCode />
                </div>

                <div>
                  <p className="text-sm text-gray-500">My focus</p>

                  <h3 className="text-xl font-bold text-white">
                    Frontend Development
                  </h3>
                </div>
              </div>

              <p className="text-base leading-8 text-gray-400">
                I'm a React Frontend Developer focused on building responsive,
                accessible and user-friendly web interfaces. I enjoy turning
                designs and ideas into practical, well-structured React
                applications.
              </p>

              <p className="mt-5 text-base leading-8 text-gray-400">
                My core frontend stack includes React, JavaScript, TypeScript,
                Tailwind CSS and modern UI libraries. I also work with REST APIs
                and have explored full-stack integration through real-world
                projects.
              </p>

              <p className="mt-5 text-base leading-8 text-gray-400">
                I'm currently focused on strengthening my React development
                skills and building production-style projects that demonstrate
                clean UI, responsive design and reusable components.
              </p>
            </motion.div>

            {/* ================= RIGHT ================= */}

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
            >
              <h3 className="text-2xl font-bold sm:text-3xl">
                What I <span className="text-cyan-400">Work With</span>
              </h3>

              <p className="mt-4 max-w-2xl leading-7 text-gray-400">
                I focus primarily on frontend development and use modern tools
                to create responsive and maintainable web applications.
              </p>

              {/* ================= HIGHLIGHTS ================= */}

              <div className="mt-8 space-y-4">
                {highlights.map((item, index) => (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.1,
                    }}
                    className="
                      flex
                      gap-4
                      rounded-xl
                      border
                      border-white/10
                      bg-white/[0.02]
                      p-5
                      transition
                      duration-300
                      hover:border-cyan-400/30
                    "
                  >
                    <div
                      className="
                        flex
                        h-11
                        w-11
                        shrink-0
                        items-center
                        justify-center
                        rounded-lg
                        bg-cyan-400/10
                        text-lg
                        text-cyan-400
                      "
                    >
                      {item.icon}
                    </div>

                    <div>
                      <h4 className="font-semibold text-white">{item.title}</h4>

                      <p className="mt-1 text-sm leading-6 text-gray-400">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* ================= SMALL STATS ================= */}

              <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
                <div className="rounded-xl border border-white/10 p-5 text-center">
                  <p className="text-2xl font-bold text-cyan-400">React</p>
                  <p className="mt-1 text-xs text-gray-500">Primary Focus</p>
                </div>

                <div className="rounded-xl border border-white/10 p-5 text-center">
                  <p className="text-2xl font-bold text-cyan-400">TS</p>
                  <p className="mt-1 text-xs text-gray-500">TypeScript</p>
                </div>

                <div className="col-span-2 rounded-xl border border-white/10 p-5 text-center sm:col-span-1">
                  <p className="text-2xl font-bold text-cyan-400">UI</p>
                  <p className="mt-1 text-xs text-gray-500">
                    Responsive Design
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </Element>
  );
};

export default About;
