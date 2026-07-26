import { motion } from "framer-motion";

function CoffeeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-gray-700">
      <path d="M17 8h1a4 4 0 1 1 0 8h-1"></path>
      <path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"></path>
      <line x1="6" y1="2" x2="6" y2="4"></line>
      <line x1="10" y1="2" x2="10" y2="4"></line>
      <line x1="14" y1="2" x2="14" y2="4"></line>
    </svg>
  );
}

function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-8 h-8 text-gray-700">
      <polyline points="16 18 22 12 16 6"></polyline>
      <polyline points="8 6 2 12 8 18"></polyline>
    </svg>
  );
}

export default function About() {
  return (
    <section className="relative py-16 md:py-20 px-6 md:px-16 z-10 bg-[#fcfaf8]" id="about">
      
      {/* Background divider line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* Left Side: Typography & Heading */}
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-gray-200 shadow-sm"
          >
            <span className="w-2 h-2 rounded-full bg-[#e85d3d]"></span>
            <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">About Me</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 font-bold leading-tight"
          >
            Bridging the gap between <span className="text-[#e85d3d] italic font-light">design</span> and <span className="text-gray-500 italic font-light">logic</span>.
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="flex gap-6 pt-4 text-gray-600"
          >
            <div className="p-3 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <CoffeeIcon />
            </div>
            <div className="p-3 bg-white rounded-xl border border-gray-200 shadow-sm hover:shadow-md transition-shadow">
              <CodeIcon />
            </div>
          </motion.div>
        </div>

        {/* Right Side: Content Box */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center lg:justify-end w-full"
        >
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-8 md:p-12 shadow-xl border border-gray-100 overflow-hidden">
            
            <div className="space-y-6 text-gray-600 leading-relaxed text-lg font-light relative z-10">
              <p className="text-xl font-medium text-gray-900">
                I started writing code to understand how complex systems work and to build tools that solve real problems.
              </p>

              <p>
                Currently, I am deep into the MERN ecosystem. I build scalable React interfaces on the frontend, and robust Node.js/Express APIs powered by MongoDB on the backend.
              </p>

              <p>
                When I’m not debugging code or architecting a new database schema, you can usually find me drinking chai, playing cricket, or exploring new web technologies.
              </p>
            </div>
            
            {/* Decorative bottom element */}
            <div className="mt-10 pt-8 border-t border-gray-100 flex justify-between items-center text-sm font-semibold text-gray-400 uppercase tracking-widest relative z-10">
              <span className="hover:text-gray-600 transition-colors cursor-default">BSc CS '26</span>
              <span className="hover:text-gray-600 transition-colors cursor-default">Based in India</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}