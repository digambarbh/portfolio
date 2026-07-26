import { motion } from "framer-motion";

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <line x1="22" y1="2" x2="11" y2="13"></line>
      <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
    </svg>
  );
}

export default function Contact() {
  return (
    <section className="relative py-16 md:py-20 px-6 md:px-16 z-10 bg-white border-t border-gray-100" id="contact">
      
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">

        {/* Left Side */}
        <div className="space-y-8">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-200"
          >
            <span className="w-2 h-2 rounded-full bg-[#e85d3d]"></span>
            <span className="text-xs font-semibold text-gray-600 uppercase tracking-wider">Contact</span>
          </motion.div>

          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif text-gray-900 font-bold leading-tight"
          >
            Let's build something <span className="text-[#e85d3d] italic font-light">together</span>.
          </motion.h2>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-6 max-w-md text-gray-600 leading-relaxed text-lg md:text-xl font-light"
          >
            I'm currently looking for new opportunities, internships, and exciting collaborations. Whether you have a question or just want to say hi, my inbox is always open!
          </motion.p>

          {/* Direct Links */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="pt-4 space-y-4"
          >
            <a
              href="mailto:digambarb18@gmail.com"
              className="group inline-flex items-center gap-4 text-lg font-medium text-gray-800 hover:text-[#e85d3d] transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center group-hover:border-[#e85d3d] group-hover:shadow-sm transition-all shadow-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-gray-500 group-hover:text-[#e85d3d]">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              digambarb18@gmail.com
            </a>

            <a
              href="https://www.linkedin.com/in/digambar-bhujbal-797a77320"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center gap-4 text-lg font-medium text-gray-800 hover:text-[#e85d3d] transition-colors"
            >
              <div className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center group-hover:border-[#e85d3d] group-hover:shadow-sm transition-all shadow-sm">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5 text-gray-500 group-hover:text-[#e85d3d]">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </div>
              LinkedIn Profile
            </a>
          </motion.div>
        </div>

        {/* Right Side Card */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="w-full max-w-lg mx-auto lg:ml-auto"
        >
          <div className="bg-[#fcfaf8] p-8 md:p-12 rounded-3xl shadow-xl border border-gray-200 relative overflow-hidden">
            
            <h3 className="text-2xl font-serif font-bold text-gray-900 mb-6 relative z-10">
              Drop a Message
            </h3>

            <form className="space-y-5 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
                <input 
                  type="text" 
                  placeholder="John Doe"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder-gray-400 focus:bg-white focus:ring-2 focus:ring-[#e85d3d]/20 focus:border-[#e85d3d] transition-colors outline-none shadow-sm"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder-gray-400 focus:bg-white focus:ring-2 focus:ring-[#e85d3d]/20 focus:border-[#e85d3d] transition-colors outline-none shadow-sm"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea 
                  rows="4"
                  placeholder="How can we help each other?"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-gray-900 placeholder-gray-400 focus:bg-white focus:ring-2 focus:ring-[#e85d3d]/20 focus:border-[#e85d3d] transition-colors outline-none resize-none shadow-sm"
                ></textarea>
              </div>

              <button className="w-full py-4 bg-gray-900 text-white rounded-xl font-medium hover:bg-gray-800 transition-colors shadow-md flex items-center justify-center gap-2 group/btn">
                <span>Send Message</span>
                <span className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform">
                  <SendIcon />
                </span>
              </button>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
