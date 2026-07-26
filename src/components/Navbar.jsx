import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="7 10 12 15 17 10"></polyline>
      <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <line x1="4" y1="12" x2="20" y2="12"></line>
      <line x1="4" y1="6" x2="20" y2="6"></line>
      <line x1="4" y1="18" x2="20" y2="18"></line>
    </svg>
  );
}

function XIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <line x1="18" y1="6" x2="6" y2="18"></line>
      <line x1="6" y1="6" x2="18" y2="18"></line>
    </svg>
  );
}

export default function Navbar() {
  const [active, setActive] = useState("home");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = ["About", "Skills", "Projects", "Contact"];

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (!section) return;
    section.scrollIntoView({ behavior: "smooth", block: "start" });
    setActive(id);
    setOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className={`w-full fixed top-0 z-50 transition-all duration-300 ${
        scrolled ? "bg-[#fcfaf8]/90 backdrop-blur-xl border-b border-gray-200 py-4 shadow-sm" : "bg-transparent py-6"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        
        {/* Logo */}
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => scrollToSection("home")}
          className="relative cursor-pointer flex items-center group"
        >
          <span className="text-2xl font-serif font-bold tracking-tight text-gray-900 transition-colors">
            Digambar<span className="text-[#e85d3d]">.</span>
          </span>
        </motion.button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-8 text-[15px] font-medium">
          {["Home", ...navLinks].map((item) => {
            const id = item.toLowerCase();
            return (
              <li key={item}>
                <motion.button
                  whileHover={{ y: -1 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => scrollToSection(id)}
                  className={`relative transition-colors duration-300 py-2 px-1 ${
                    active === id
                      ? "text-gray-900 font-semibold"
                      : "text-gray-500 hover:text-gray-900"
                  }`}
                >
                  {item}
                  {/* Animated minimal underline */}
                  {active === id && (
                    <motion.span
                      layoutId="underline"
                      className="absolute left-0 -bottom-1 w-full h-[2px] bg-[#e85d3d] rounded-full"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                </motion.button>
              </li>
            );
          })}
        </ul>

        {/* Resume Button Desktop */}
        <motion.a
          whileHover={{ scale: 1.02, y: -1 }}
          whileTap={{ scale: 0.98 }}
          href="/resume.pdf"
          download
          className="hidden md:flex items-center gap-2 px-5 py-2.5 bg-white border border-gray-200 text-gray-800 rounded-xl shadow-sm hover:border-gray-300 hover:bg-gray-50 hover:shadow transition-all font-medium text-sm"
        >
          <DownloadIcon />
          <span>Resume</span>
        </motion.a>

        {/* Mobile Toggle */}
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 text-gray-600 hover:text-gray-900 transition-colors"
        >
          {open ? <XIcon /> : <MenuIcon />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: "easeInOut" }}
            className="md:hidden overflow-hidden bg-[#fcfaf8]/95 backdrop-blur-2xl border-b border-gray-200 absolute top-full left-0 w-full shadow-xl"
          >
            <div className="flex flex-col items-center gap-6 py-8">
              {["Home", ...navLinks].map((item) => {
                const id = item.toLowerCase();
                return (
                  <motion.button
                    key={item}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => scrollToSection(id)}
                    className={`text-lg font-medium transition-colors ${
                      active === id ? "text-[#e85d3d]" : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {item}
                  </motion.button>
                );
              })}

              <motion.a
                whileTap={{ scale: 0.96 }}
                href="/resume.pdf"
                download
                className="flex items-center gap-2 mt-4 bg-gray-900 text-white px-8 py-3 rounded-xl font-medium shadow-md"
              >
                <DownloadIcon />
                <span>Resume</span>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}