import { motion } from "framer-motion";

function CodeIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <polyline points="16 18 22 12 16 6"></polyline>
      <polyline points="8 6 2 12 8 18"></polyline>
    </svg>
  );
}

function ServerIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect>
      <rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect>
      <line x1="6" y1="6" x2="6.01" y2="6"></line>
      <line x1="6" y1="18" x2="6.01" y2="18"></line>
    </svg>
  );
}

function DatabaseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <ellipse cx="12" cy="5" rx="9" ry="3"></ellipse>
      <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"></path>
      <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path>
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
      <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
      <polyline points="2 17 12 22 22 17"></polyline>
      <polyline points="2 12 12 17 22 12"></polyline>
    </svg>
  );
}

const skills = [
  {
    icon: CodeIcon,
    title: "Frontend Development",
    desc: "Building responsive, accessible interfaces using React, TailwindCSS, and modern JavaScript.",
  },
  {
    icon: ServerIcon,
    title: "Backend Development",
    desc: "Creating robust APIs, authentication flows, and scalable server-side logic using Node.js and Express.",
  },
  {
    icon: DatabaseIcon,
    title: "Database Management",
    desc: "Designing and managing scalable data schemas with MongoDB and PostgreSQL.",
  },
  {
    icon: LayersIcon,
    title: "System Architecture",
    desc: "Combining frontend and backend services into cohesive, performant full-stack applications.",
  },
];

const techStack = [
  "HTML5", "CSS3", "JavaScript (ES6+)", "React.js", "Node.js", "Express.js", 
  "MongoDB", "PostgreSQL", "TailwindCSS", "Git", "GitHub", "Figma", "REST APIs"
];

export default function Skills() {
  return (
    <section className="relative py-16 md:py-20 px-6 md:px-16 scroll-mt-20 z-10 bg-white" id="skills">
      
      {/* Background divider line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="mb-10 md:mb-16 flex flex-col items-center text-center">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-200 mb-6"
          >
            <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Expertise</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 font-bold leading-tight"
          >
            Technical <span className="text-[#e85d3d] italic font-light">Skills</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl font-light leading-relaxed"
          >
            A comprehensive toolkit focused on building scalable, performant, and modern web applications from the ground up.
          </motion.p>
        </div>

        {/* Skill Cards Grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                key={index}
                className="group relative bg-[#fcfaf8] p-6 md:p-8 rounded-2xl border border-gray-200 hover:border-gray-300 hover:shadow-lg transition-all duration-300 flex flex-col sm:flex-row gap-5 items-start overflow-hidden"
              >
                <div className="w-12 h-12 md:w-14 md:h-14 rounded-xl bg-white flex items-center justify-center shrink-0 border border-gray-200 text-gray-700 group-hover:text-[#e85d3d] group-hover:border-[#e85d3d]/30 transition-colors duration-300 shadow-sm">
                  <Icon />
                </div>

                <div className="relative z-10">
                  <h3 className="text-xl font-serif font-bold text-gray-900 mb-2 group-hover:text-[#e85d3d] transition-colors">
                    {skill.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed font-light text-[14px] md:text-[15px]">
                    {skill.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Tech Pills */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative text-center bg-gray-50 p-6 md:p-10 rounded-3xl border border-gray-200 overflow-hidden"
        >
          <p className="uppercase tracking-widest text-sm text-gray-500 font-semibold mb-6">
            Technologies & Tools
          </p>

          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto relative z-10">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-white rounded-xl border border-gray-200 text-sm font-medium text-gray-700 hover:border-[#e85d3d] hover:text-[#e85d3d] hover:shadow-sm transition-all duration-300 cursor-default shadow-sm"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

      </div>

    </section>
  );
}