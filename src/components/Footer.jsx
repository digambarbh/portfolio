export default function Footer() {
  return (
    <footer className="bg-white pt-16 pb-8 px-6 md:px-16 border-t border-gray-100">
      <div className="max-w-7xl mx-auto">
        
        {/* Top */}
        <div className="grid md:grid-cols-3 gap-10 lg:gap-16 items-start">
          
          {/* Left */}
          <div>
            <h2 className="text-3xl font-serif font-bold text-gray-900 tracking-tight">
              Digambar<span className="text-[#e85d3d]">.</span>
            </h2>

            <p className="mt-4 text-gray-500 leading-relaxed max-w-xs font-light">
              Building thoughtful web experiences with clean code, modern architecture, and a passion for design.
            </p>
          </div>

          {/* Center */}
          <div>
            <p className="uppercase tracking-widest text-xs text-gray-400 font-semibold mb-6">
              Navigation
            </p>

            <ul className="space-y-4 text-gray-600 font-medium">
              <li>
                <a href="#home" className="hover:text-[#e85d3d] transition-colors">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#e85d3d] transition-colors">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-[#e85d3d] transition-colors">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#e85d3d] transition-colors">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#e85d3d] transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Right */}
          <div>
            <p className="uppercase tracking-widest text-xs text-gray-400 font-semibold mb-6">
              Connect
            </p>

            <div className="space-y-4 text-gray-600 font-medium">
              <a
                href="mailto:digambarb18@gmail.com"
                className="block hover:text-[#e85d3d] transition-colors"
              >
                digambarb18@gmail.com
              </a>

              <a
                href="https://www.linkedin.com/in/digambar-bhujbal-797a77320"
                target="_blank"
                rel="noreferrer"
                className="block hover:text-[#e85d3d] transition-colors"
              >
                LinkedIn Profile
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-12 h-[1px] bg-gray-100"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-400 font-medium">
            © {new Date().getFullYear()} Digambar Bhujbal. All rights reserved.
          </p>

          <p className="text-sm text-gray-400 font-medium">
            Designed and built with precision.
          </p>
        </div>
      </div>
    </footer>
  );
}