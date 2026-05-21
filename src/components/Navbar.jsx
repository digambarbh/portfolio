import { useState } from "react";
import { Download, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import tornBtn from "../assets/image.png";

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);

  const navLinks = ["About", "Skills", "Projects", "Contact"];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (!section) return;

    section.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });

    setActive(id);
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="w-full sticky top-0 z-50 bg-[#F7F2E8]/95 backdrop-blur-md border-b border-[#ddd4c5] shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <motion.button
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          onClick={() => scrollToSection("home")}
          className="relative cursor-pointer"
        >
          <h1 className="text-5xl font-['Kaushan_Script'] text-[#1c1c1c]">
            DB
          </h1>
          <div className="absolute left-0 -bottom-1 w-10 h-[3px] bg-[#E8B325] rounded-full" />
        </motion.button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-10 text-[17px] font-medium">
          {["Home", ...navLinks].map((item) => {
            const id = item.toLowerCase();

            return (
              <li key={item}>
                <motion.button
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => scrollToSection(id)}
                  className={`relative transition duration-300 ${
                    active === id
                      ? "text-[#E56A43]"
                      : "text-[#1c1c1c] hover:text-[#E56A43]"
                  }`}
                >
                  {item}

                  {/* Animated underline */}
                  {active === id && (
                    <motion.span
                      layoutId="underline"
                      className="absolute left-0 -bottom-2 w-full h-[2px] bg-[#E56A43] rounded-full"
                    />
                  )}
                </motion.button>
              </li>
            );
          })}
        </ul>

        {/* Resume */}
        <motion.a
          whileHover={{ scale: 1.04, rotate: -2 }}
          whileTap={{ scale: 0.96 }}
          href="/resume.pdf"
          download
          className="relative hidden md:flex w-[170px] h-[58px] items-center justify-center rotate-[-2deg]"
        >
          <img
            src={tornBtn}
            alt="resume"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <span className="relative z-10 flex items-center gap-2 text-[#1c1c1c] font-semibold">
            
          </span>
        </motion.a>

        {/* Mobile Toggle */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
          className="md:hidden text-[#1c1c1c]"
        >
          {open ? <X size={30} /> : <Menu size={30} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden overflow-hidden bg-[#F7F2E8] border-t border-[#ddd4c5]"
          >
            <ul className="flex flex-col items-center gap-6 py-6 text-lg font-medium">
              {["Home", ...navLinks].map((item) => {
                const id = item.toLowerCase();

                return (
                  <li key={item}>
                    <motion.button
                      whileHover={{ x: 4 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => scrollToSection(id)}
                      className={`${
                        active === id
                          ? "text-[#E56A43]"
                          : "text-[#1c1c1c]"
                      }`}
                    >
                      {item}
                    </motion.button>
                  </li>
                );
              })}

              <motion.a
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                href="/resume.pdf"
                download
                className="flex items-center gap-2 bg-[#E56A43] text-white px-6 py-3 rounded-md shadow-md"
              >
                Resume
                <Download size={18} />
              </motion.a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}