import React from "react";
import { motion } from "framer-motion";
import { Element } from "react-scroll";
import {
  FaEnvelope,
  FaGithub,
  FaLinkedinIn,
  FaPaperPlane,
} from "react-icons/fa";

const Contact: React.FC = () => {
  return (
    <Element name="contact">
      <section className="py-24 text-white sm:py-28">
        <div className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">
          {/* ================= HEADING ================= */}

          <motion.div
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-cyan-400">
              Get In Touch
            </p>

            <h2 className="text-4xl font-extrabold sm:text-5xl">
              Let's <span className="text-cyan-400">Connect</span>
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-400 sm:text-base">
              Have a project, opportunity or just want to connect? Feel free to
              reach out. I'd be happy to hear from you.
            </p>

            <div className="mx-auto mt-5 h-1 w-16 rounded-full bg-cyan-400" />
          </motion.div>

          {/* ================= MAIN CONTENT ================= */}

          <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-[0.8fr_1.2fr]">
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
              <h3 className="text-2xl font-bold">Let's talk</h3>

              <p className="mt-4 text-sm leading-7 text-gray-400">
                I'm currently open to frontend development opportunities,
                freelance projects and meaningful collaborations.
              </p>

              {/* Email */}

              <a
                href="mailto:pratibhaguptaa09@gmail.com"
                className="
                  mt-8
                  flex
                  items-center
                  gap-4
                  rounded-xl
                  border
                  border-white/10
                  bg-white/[0.02]
                  p-4
                  transition
                  duration-300
                  hover:border-cyan-400/30
                "
              >
                <span
                  className="
                    flex
                    h-11
                    w-11
                    shrink-0
                    items-center
                    justify-center
                    rounded-lg
                    bg-cyan-400/10
                    text-cyan-400
                  "
                >
                  <FaEnvelope />
                </span>

                <div className="min-w-0">
                  <p className="text-xs text-gray-500">Email</p>

                  <p className="mt-1 truncate text-sm text-gray-200">
                    pratibhaguptaa09@gmail.com
                  </p>
                </div>
              </a>

              {/* Social Links */}

              <div className="mt-6 flex gap-3">
                <a
                  href="https://github.com/Pratibha-Gupta09"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="
                    flex
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-lg
                    border
                    border-gray-700
                    text-lg
                    text-gray-300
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
                    h-11
                    w-11
                    items-center
                    justify-center
                    rounded-lg
                    border
                    border-gray-700
                    text-lg
                    text-gray-300
                    transition
                    duration-300
                    hover:border-cyan-400
                    hover:text-cyan-400
                  "
                >
                  <FaLinkedinIn />
                </a>
              </div>
            </motion.div>

            {/* ================= FORM ================= */}

            <motion.form
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6 }}
              onSubmit={(e) => e.preventDefault()}
              className="
                rounded-2xl
                border
                border-white/10
                bg-white/[0.02]
                p-7
                sm:p-8
              "
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Name */}

                <div>
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Your Name
                  </label>

                  <input
                    id="name"
                    type="text"
                    placeholder="Enter your name"
                    className="
                      w-full
                      rounded-lg
                      border
                      border-white/10
                      bg-black/20
                      px-4
                      py-3
                      text-sm
                      text-white
                      outline-none
                      placeholder:text-gray-600
                      transition
                      duration-300
                      focus:border-cyan-400/60
                    "
                  />
                </div>

                {/* Email */}

                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-medium text-gray-300"
                  >
                    Your Email
                  </label>

                  <input
                    id="email"
                    type="email"
                    placeholder="Enter your email"
                    className="
                      w-full
                      rounded-lg
                      border
                      border-white/10
                      bg-black/20
                      px-4
                      py-3
                      text-sm
                      text-white
                      outline-none
                      placeholder:text-gray-600
                      transition
                      duration-300
                      focus:border-cyan-400/60
                    "
                  />
                </div>
              </div>

              {/* Message */}

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium text-gray-300"
                >
                  Message
                </label>

                <textarea
                  id="message"
                  rows={6}
                  placeholder="Tell me about your project or opportunity..."
                  className="
                    w-full
                    resize-none
                    rounded-lg
                    border
                    border-white/10
                    bg-black/20
                    px-4
                    py-3
                    text-sm
                    text-white
                    outline-none
                    placeholder:text-gray-600
                    transition
                    duration-300
                    focus:border-cyan-400/60
                  "
                />
              </div>

              {/* Submit */}

              <button
                type="submit"
                className="
                  mt-6
                  inline-flex
                  items-center
                  gap-2
                  rounded-lg
                  bg-cyan-400
                  px-6
                  py-3
                  text-sm
                  font-bold
                  text-black
                  transition
                  duration-300
                  hover:bg-cyan-300
                "
              >
                <FaPaperPlane size={13} />
                Send Message
              </button>
            </motion.form>
          </div>
        </div>
      </section>
    </Element>
  );
};

export default Contact;
