import { motion } from "framer-motion";
import profileImage from "../assets/profile.jpeg";

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"></path>
      <path d="M9 18c-4.51 2-5-2-7-2"></path>
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
      <rect x="2" y="9" width="4" height="12"></rect>
      <circle cx="4" cy="4" r="2"></circle>
    </svg>
  );
}

function ArrowRightIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4 group-hover:translate-x-1 transition-transform">
      <line x1="5" y1="12" x2="19" y2="12"></line>
      <polyline points="12 5 19 12 12 19"></polyline>
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
      <polyline points="7 10 12 15 17 10"></polyline>
      <line x1="12" y1="15" x2="12" y2="3"></line>
    </svg>
  );
}

function SocialLink({ href, children, label }) {
  return (
    <motion.a
      href={href}
      aria-label={label}
      whileHover={{ y: -3, scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="flex items-center justify-center w-12 h-12 rounded-full bg-white border border-gray-200 text-gray-600 hover:text-[#e85d3d] hover:border-[#e85d3d] hover:shadow-md transition-all duration-300"
    >
      {children}
    </motion.a>
  );
}

export default function Main() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1, y: 0,
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
    },
  };

  return (
    <main className="relative w-full min-h-screen flex items-center justify-center pt-20 overflow-hidden" id="home">
      <section className="px-6 py-8 md:py-12 md:px-16 lg:px-24 max-w-7xl mx-auto w-full z-10">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          
          <motion.div 
            className="lg:col-span-7 space-y-6 md:space-y-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {/* Status Pill */}
            <motion.div variants={itemVariants} className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white border border-gray-200 shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
              </span>
              <span className="text-sm font-medium text-gray-600 uppercase tracking-widest">Available for work</span>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold leading-[1.1] tracking-tight text-gray-900">
                Hi, I'm Digambar.<br className="hidden md:block" />
                <span className="text-gray-400 font-light italic">Full Stack Developer.</span>
              </h1>
            </motion.div>

            <motion.p variants={itemVariants} className="text-lg text-gray-500 max-w-2xl leading-relaxed font-light">
              I’m a final-year BSc Computer Science student specializing in building high-performance, immersive web applications using the modern MERN stack.
            </motion.p>

            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pt-2">
              <div className="flex flex-wrap items-center gap-3">
                <a href="#projects" className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-gray-900 text-white rounded-xl font-medium overflow-hidden transition-all hover:bg-[#e85d3d] hover:shadow-lg active:scale-95">
                  <span>View My Work</span>
                  <ArrowRightIcon />
                </a>

                <a href="/resume.pdf" download className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-white border border-gray-200 text-gray-800 rounded-xl transition-all hover:border-gray-300 hover:bg-gray-50 hover:shadow-sm font-medium active:scale-95">
                  <DownloadIcon />
                  <span>Resume</span>
                </a>
              </div>

              <div className="flex items-center gap-3 sm:ml-auto pt-4 sm:pt-0">
                <SocialLink href="https://github.com" label="GitHub Profile">
                  <GithubIcon />
                </SocialLink>
                <SocialLink href="https://twitter.com" label="Twitter Profile">
                  <TwitterIcon />
                </SocialLink>
                <SocialLink href="https://linkedin.com" label="LinkedIn Profile">
                  <LinkedinIcon />
                </SocialLink>
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="lg:col-span-5 flex justify-center lg:justify-end mt-4 lg:mt-0"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            <div className="relative w-full max-w-[280px] md:max-w-[320px] lg:max-w-[340px]">
              {/* Clean geometric accents */}
              <div className="absolute inset-0 bg-[#e85d3d] rounded-2xl transform translate-x-3 translate-y-3 -z-10 opacity-10"></div>
              <div className="absolute inset-0 border border-gray-300 rounded-2xl transform translate-x-1.5 translate-y-1.5 -z-10 bg-white/50"></div>
              
              <div className="bg-white p-2 rounded-2xl shadow-xl border border-gray-100 relative group">
                <div className="overflow-hidden rounded-xl bg-gray-50">
                  <img
                    src={profileImage}
                    alt="Digambar Bhujbal"
                    className="w-full h-auto aspect-[4/5] object-cover group-hover:scale-105 transition-transform duration-700 ease-in-out"
                  />
                </div>
                
                <div className="absolute -bottom-5 -left-3 md:-left-6 bg-white px-4 py-3 rounded-xl shadow-xl border border-gray-100 flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-orange-50 border border-orange-100 flex items-center justify-center text-lg">
                    💻
                  </div>
                  <div>
                    <p className="text-[9px] text-gray-400 font-bold uppercase tracking-wider mb-0.5">Stack</p>
                    <p className="text-xs font-bold text-gray-800 leading-none">MongoDB, Express, React, Node</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </section>

      {/* Decorative Bottom Line */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-gray-200 to-transparent"></div>
    </main>
  );
}
