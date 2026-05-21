export default function Footer() {
  return (
    <footer className="bg-[#efe7d7] pt-16 pb-8 px-6 md:px-16 border-t border-black/5">
      <div className="max-w-6xl mx-auto">
        
        {/* Top */}
        <div className="grid md:grid-cols-3 gap-10 items-start">
          
          {/* Left */}
          <div>
            <h2 className="text-4xl font-serif text-[#1b1b1b]">
              Digambar
            </h2>

            <p className="mt-3 text-gray-600 leading-7 max-w-xs">
              Building thoughtful web experiences with clean code,
              curiosity, and coffee.
            </p>
          </div>

          {/* Center */}
          <div>
            <p className="uppercase tracking-[4px] text-xs text-gray-500 font-mono mb-4">
              NAVIGATION
            </p>

            <ul className="space-y-3 text-[#1b1b1b]">
              <li>
                <a href="#home" className="hover:text-[#e85d3d] transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[#e85d3d] transition">
                  About
                </a>
              </li>
              <li>
                <a href="#skills" className="hover:text-[#e85d3d] transition">
                  Skills
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[#e85d3d] transition">
                  Projects
                </a>
              </li>
              <li>
                <a href="#contact" className="hover:text-[#e85d3d] transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Right */}
          <div>
            <p className="uppercase tracking-[4px] text-xs text-gray-500 font-mono mb-4">
              CONNECT
            </p>

            <div className="space-y-3">
              <a
                href="mailto:digambarb18@gmail.com"
                className="block text-[#1b1b1b] hover:text-[#e85d3d] transition"
              >
                digambarb18@gmail.com
              </a>

              <a
                href="https://www.linkedin.com/in/digambar-bhujbal-797a77320"
                target="_blank"
                rel="noreferrer"
                className="block text-[#1b1b1b] hover:text-[#e85d3d] transition"
              >
                https://www.linkedin.com/in/digambar-bhujbal-797a77320
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="my-10 h-[1px] bg-black/10"></div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-gray-500">
            © 2026 Digambar Bhujbal. All rights reserved.
          </p>

          <p className="font-['Caveat'] text-3xl text-gray-600">
            built with code & curiosity.
          </p>
        </div>
      </div>
    </footer>
  );
}