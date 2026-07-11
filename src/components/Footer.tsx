import React from "react";
import { FaWhatsapp, FaLinkedinIn, FaGithub, } from "react-icons/fa";
import { BiLogoGmail } from "react-icons/bi";
import { motion } from "framer-motion";
import type { Variants } from "framer-motion";

interface SocialIcon {
  icon: React.ReactNode;
  url: string;
  label: string;
}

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


const Footer: React.FC = () => {
 const socialIcons: SocialIcon[] = [
   { icon: <FaGithub />, url: "https://github.com/Pratibha-Gupta09", label: "GitHub" },
   { icon: <FaLinkedinIn />, url: "https://www.linkedin.com/in/pratibha-gupta-36b724274/", label: "LinkedIn" },
   { icon: <FaWhatsapp />, url: "https://wa.me/917398661842", label: "WhatsApp" },
   { icon: <BiLogoGmail />, url: "mailto:pratibhaguptaa09@gmail.com", label: "Email" },
 ];

  const menuItems = ["Home", "Skills", "About Me", "Projects", "Contact"];

  return (
    <footer className="dark:bg-gray-900 text-white py-8">
      <motion.div
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={containerVariants}
        className="max-w-5xl mx-auto flex flex-col items-center gap-8"
      >
        {/* ================= SOCIAL ICONS ================= */}
        <motion.div variants={containerVariants} className="flex gap-6">
          {socialIcons.map((item, index) => (
            <motion.a
              key={index}
              href={item.url}
              variants={fadeUp}
              whileHover={{ scale: 1.15, y: -6 }}
              transition={{ type: "spring", stiffness: 300 }}
              className="p-3 rounded-full border border-cyan-400 text-cyan-400 text-xl
              flex items-center justify-center
              hover:bg-cyan-400 hover:text-black
              hover:shadow-[0_0_35px_#15e0e0]"
            >
              {item.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* ================= MENU LINKS ================= */}
        <motion.ul
          variants={containerVariants}
          className="flex flex-wrap justify-center gap-8 text-gray-300 text-sm"
        >
          {menuItems.map((item, index) => (
            <motion.li
              key={index}
              variants={fadeUp}
              whileHover={{ y: -3, color: "#22d3ee" }}
              className="cursor-pointer"
            >
              {item}
            </motion.li>
          ))}
        </motion.ul>

        {/* ================= COPYRIGHT ================= */}
        <motion.p variants={fadeUp} className="text-gray-400 text-sm">
          © Pratibha Gupta | All Rights Reserved
        </motion.p>
      </motion.div>
    </footer>
  );
};

export default Footer;
