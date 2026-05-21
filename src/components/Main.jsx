import profileImage from "../assets/profile.jpeg";

function SocialIcon({ href, label, children }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="text-[#2b241b] hover:text-[#e85d3d] hover:scale-110 transition"
    >
      {children}
    </a>
  );
}

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49v-1.9c-2.78.62-3.37-1.22-3.37-1.22-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.25 9.25 0 0 1 12 6.94c.85 0 1.7.12 2.5.34 1.9-1.33 2.74-1.05 2.74-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.79-4.57 5.05.36.32.68.94.68 1.9v2.82c0 .27.18.59.69.49A10.15 10.15 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
    </svg>
  );
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
      <path d="M5.33 3.5a2.33 2.33 0 1 1 0 4.66 2.33 2.33 0 0 1 0-4.66ZM3.5 9.25h3.66V20.5H3.5V9.25Zm6.13 0h3.5v1.54h.05c.49-.92 1.68-1.9 3.46-1.9 3.7 0 4.38 2.43 4.38 5.6v6.01h-3.65v-5.33c0-1.27-.02-2.9-1.77-2.9-1.77 0-2.04 1.38-2.04 2.8v5.43H9.63V9.25Z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
      <path d="M22 5.89c-.74.33-1.53.55-2.36.65a4.12 4.12 0 0 0 1.8-2.27 8.21 8.21 0 0 1-2.6.99A4.1 4.1 0 0 0 11.75 8.06c0 .32.04.64.1.94a11.64 11.64 0 0 1-8.45-4.28 4.1 4.1 0 0 0 1.27 5.47 4.08 4.08 0 0 1-1.86-.51v.05a4.1 4.1 0 0 0 3.29 4.02 4.1 4.1 0 0 1-1.85.07 4.11 4.11 0 0 0 3.83 2.85A8.23 8.23 0 0 1 2 18.37a11.6 11.6 0 0 0 6.29 1.84c7.55 0 11.68-6.25 11.68-11.68v-.53A8.35 8.35 0 0 0 22 5.89Z" />
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current" aria-hidden="true">
      <path d="M3 6.5A2.5 2.5 0 0 1 5.5 4h13A2.5 2.5 0 0 1 21 6.5v11a2.5 2.5 0 0 1-2.5 2.5h-13A2.5 2.5 0 0 1 3 17.5v-11Zm2.4-.5 6.6 5.1L18.6 6H5.4Zm13.6 2.1-6.39 4.93a1 1 0 0 1-1.22 0L5 8.1v9.4c0 .28.22.5.5.5h13c.28 0 .5-.22.5-.5V8.1Z" />
    </svg>
  );
}

export default function Main() {
  return (
    <main>
      <section className="min-h-screen px-6 pt-15 pb-4 md:px-16 flex items-center" id="home">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-14 items-center">
          <div className="space-y-6">
            <p className="text-orange-400 font-['Caveat'] m-0 text-3xl">
              hi there
            </p>
            <h1 className="text-5xl md:text-7xl font-serif leading-tight text-[#1b1b1b]">
              I'm Digambar <br />
              <span className="bg-yellow-300 px-2">Bhujbal</span>,
            </h1>

            <p className="text-2xl md:text-4xl text-gray-500 font-['Caveat']">
             crafting scalable web apps with curiosity & code.
            </p>

            <p className="max-w-lg text-gray-700 leading-8 text-lg">
              Final-year BSc Computer Science student. I spend most evenings
              building little full-stack things with the MERN stack. Sometimes
              they work, sometimes they teach me why they don't.
            </p>

            <p className="max-w-md text-gray-600">
              Currently looking for an internship where I can ship real code and
              learn from experienced engineers.
            </p>

            <div className="flex flex-wrap gap-4">
              <button className="px-6 py-3 bg-[#e85d3d] text-white shadow-md hover:scale-105 transition rounded-sm">
                View My Work
              </button>

              <button className="px-6 py-3 border border-black text-black hover:bg-black hover:text-white transition rounded-sm">
                Contact Me
              </button>
            </div>

            <div className="flex gap-5 pt-2">
              <SocialIcon href="#" label="GitHub">
                <GithubIcon />
              </SocialIcon>
              <SocialIcon href="#" label="LinkedIn">
                <LinkedinIcon />
              </SocialIcon>
              <SocialIcon href="#" label="Twitter">
                <TwitterIcon />
              </SocialIcon>
              <SocialIcon href="mailto:" label="Email">
                <MailIcon />
              </SocialIcon>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="bg-white p-5 shadow-xl rotate-1 relative">
              <img
                src={profileImage}
                alt="Profile portrait"
                className="block aspect-square w-[300px] md:w-[380px] h-auto rounded-sm object-scale-down"
              />

              <p className="font-['Caveat'] text-2xl text-gray-700 mt-3 shadow-lg">
                building things. breaking things.
                <br />
                learning, repeating.
              </p>

              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 w-20 h-5 bg-yellow-100 rotate-2 opacity-90" />
            </div>

            <div className="absolute bottom-10 right-0 md:-right-10 bg-[#e85d3d] text-white px-5 py-4 rotate-6 shadow-lg">
              <p className="font-['Caveat'] text-xl">currently</p>
              <p className="uppercase text-xs tracking-widest leading-5">
                Open To Intern <br /> Roles - 2026
              </p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
