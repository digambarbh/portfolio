import { Coffee, Code2 } from "lucide-react";

export default function About() {
  return (
    <section className="bg-[#f5efe2] pt-15 pb-4 px-6 md:px-16" id="about">
      {/* centered container */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-[0.9fr_1.1fr] gap-20 items-center">

        {/* LEFT SIDE */}
        <div className="space-y-5">
          <p className="uppercase tracking-[4px] text-xs text-gray-500 font-mono">
            A QUICK NOTE.
          </p>

          <h2 className="text-5xl md:text-6xl font-serif text-[#1a1a1a] leading-tight">
            About <span className="italic">me</span>, roughly.
          </h2>

          <p className="font-['Caveat'] text-3xl text-[#d86c4a] relative w-fit">
            (the unfiltered version)
            <span className="absolute -bottom-1 left-0 w-full h-[3px] bg-yellow-300 rotate-[-2deg]"></span>
          </p>

          {/* doodles */}
          <div className="flex gap-6 pt-8 text-gray-600">
            <Coffee className="w-10 h-10 rotate-[-8deg]" />
            <Code2 className="w-10 h-10 rotate-[8deg]" />
          </div>
        </div>

        {/* RIGHT PAPER CARD */}
        <div className="flex justify-center">
          <div className="relative bg-[#fffaf0] shadow-[8px_8px_18px_rgba(0,0,0,0.12)] px-10 py-10 rotate-[-1deg] border border-black/5 max-w-[600px]">

            {/* Tape */}
            <div className="absolute top-0 right-10 -translate-y-3 w-20 h-5 bg-yellow-100 rotate-2 opacity-90"></div>

            {/* Notebook holes */}
            <div className="absolute left-0 top-8 flex flex-col gap-5 -translate-x-3">
              {[...Array(8)].map((_, i) => (
                <span
                  key={i}
                  className="w-5 h-5 rounded-full bg-[#f5efe2] shadow-inner"
                ></span>
              ))}
            </div>

            <div className="space-y-6 text-gray-700 leading-9 text-lg pl-4">
              <p className="text-2xl md:text-3xl font-serif leading-relaxed text-[#1b1b1b]">
                I started writing code because I wanted to understand how apps
                work and build things people actually use.
              </p>

              <p>
                Right now I’m deep into the MERN stack: React on the front,
                Node/Express in the middle, MongoDB at the back.
              </p>

              <p>
                When I’m not coding: chai, cricket, learning new tech, and
                improving projects one bug at a time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}