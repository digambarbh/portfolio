import { motion } from "framer-motion";

const projects = [
  {
    image: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    title: "StayEase",
    desc: "A full-stack booking application featuring secure authentication, payment processing, user reviews, and protected routes.",
    tech: ["MongoDB", "Express", "React", "Node.js"],
    link: "#",
  },
  {
    image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    title: "Analytics Dashboard",
    desc: "A responsive data visualization dashboard designed for tracking real-time insights and business performance metrics.",
    tech: ["React", "Tailwind CSS", "Recharts"],
    link: "#",
  },
  {
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    title: "E-Commerce Store",
    desc: "A modern online storefront complete with product filtering, cart management, and a seamless checkout workflow.",
    tech: ["Next.js", "Stripe", "Prisma"],
    link: "#",
  },
];

function ArrowUpRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <line x1="7" y1="17" x2="17" y2="7"></line>
      <polyline points="7 7 17 7 17 17"></polyline>
    </svg>
  );
}

export default function Projects() {
  return (
    <section className="relative py-16 md:py-20 px-6 md:px-16 z-10 bg-white" id="projects">
      
      {/* Background gradient divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>

      <div className="max-w-7xl mx-auto">
        
        {/* Heading */}
        <div className="mb-12 md:mb-16 flex flex-col items-start">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-200 mb-6"
          >
            <span className="w-2 h-2 rounded-full bg-[#e85d3d]"></span>
            <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Portfolio</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 font-bold leading-tight tracking-tight"
          >
            Selected <span className="text-[#e85d3d] italic font-light">Work</span>
          </motion.h2>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 text-lg md:text-xl text-gray-600 max-w-2xl font-light leading-relaxed"
          >
            A showcase of my recent full-stack applications, emphasizing clean architecture, modern design, and seamless user experiences.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid lg:grid-cols-3 gap-8 md:gap-10">
          {projects.map((project, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              key={index} 
              className="group relative h-full"
            >
              <div className="flex flex-col h-full bg-[#fcfaf8] rounded-2xl border border-gray-200 hover:border-gray-300 transition-all duration-500 hover:-translate-y-1 hover:shadow-xl">
                
                {/* Image Container */}
                <div className="relative h-60 overflow-hidden rounded-t-2xl border-b border-gray-200 bg-gray-100">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                  />
                </div>

                {/* Content Container */}
                <div className="flex flex-col flex-grow p-6 md:p-8 relative z-10">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-serif font-bold text-gray-900 group-hover:text-[#e85d3d] transition-colors duration-300">
                      {project.title}
                    </h3>
                    <a 
                      href={project.link}
                      className="p-2 rounded-full bg-white border border-gray-200 text-gray-500 group-hover:text-[#e85d3d] group-hover:border-[#e85d3d] transition-all shadow-sm"
                      aria-label={`View ${project.title}`}
                    >
                      <ArrowUpRightIcon />
                    </a>
                  </div>

                  <p className="text-gray-600 text-base leading-relaxed mb-6 flex-grow font-light">
                    {project.desc}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mt-auto">
                    {project.tech.map((tag, i) => (
                      <span 
                        key={i} 
                        className="px-3 py-1 bg-white border border-gray-200 text-gray-600 text-xs font-medium rounded-lg shadow-sm"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}