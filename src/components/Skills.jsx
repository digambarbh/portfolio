import {
  Code2,
  Monitor,
  Database,
  Layers3,
  GitBranch,
  CreditCard,
  Palette,
  Server,
} from "lucide-react";
import TechStrip from "./TechStrip";

const skills = [
  {
    icon: Code2,
    title: "Frontend",
    desc: "Building responsive interfaces using HTML, CSS, JavaScript, React, TailwindCSS, and Bootstrap.",
    color: "bg-[#f7b7a9]",
    underline: "bg-[#e87a5f]",
    rotate: "rotate-[-1deg]",
  },
  {
    icon: Server,
    title: "Backend",
    desc: "Creating APIs, authentication flows, and server-side logic using Node.js and Express.",
    color: "bg-[#f6d36b]",
    underline: "bg-[#e5b300]",
    rotate: "rotate-[1deg]",
  },
  {
    icon: Database,
    title: "Databases",
    desc: "Managing scalable data with MongoDB and PostgreSQL for full-stack applications.",
    color: "bg-[#b9d89d]",
    underline: "bg-[#8ab56c]",
    rotate: "rotate-[-1deg]",
  },
  {
    icon: Layers3,
    title: "Full Stack",
    desc: "Combining frontend, backend, auth, APIs, and real-world app architecture.",
    color: "bg-[#d4b8f4]",
    underline: "bg-[#a17fd6]",
    rotate: "rotate-[1deg]",
  },
  {
    icon: GitBranch,
    title: "Version Control",
    desc: "Git, GitHub workflows, branching, commits, and clean collaboration practices.",
    color: "bg-[#f6c3cf]",
    underline: "bg-[#e58ea4]",
    rotate: "rotate-[1deg]",
  },
  {
    icon: CreditCard,
    title: "Payment Integration",
    desc: "Handling payment flows and checkout integration in real-world applications.",
    color: "bg-[#f8c18b]",
    underline: "bg-[#e98c37]",
    rotate: "rotate-[-1deg]",
  },
  {
    icon: Palette,
    title: "Design Tools",
    desc: "Wireframing and UI design using Figma with clean product thinking.",
    color: "bg-[#b9d6f8]",
    underline: "bg-[#78aee8]",
    rotate: "rotate-[1deg]",
  },
  {
    icon: Monitor,
    title: "Responsive UI",
    desc: "Creating layouts that adapt beautifully across desktop, tablet, and mobile.",
    color: "bg-[#bce7dd]",
    underline: "bg-[#74c2b1]",
    rotate: "rotate-[-1deg]",
  },
];

const techStack = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "Express",
  "MongoDB",
  "PostgreSQL",
  "TailwindCSS",
  "Bootstrap",
  "Git",
  "GitHub",
  "Figma",
  "Payment Integration",
];

export default function Skills() {
  return (
    <section className="bg-[#f5efe2] pt-10 px-6 md:px-16 scroll-mt-20" id="skills">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <div className="mb-16 text-center">
          <p className="uppercase tracking-[4px] text-xs text-gray-500 font-mono">
            TECHNICAL SKILLS
          </p>

          <h2 className="text-5xl md:text-6xl font-serif text-[#1b1b1b] mt-4 leading-tight">
            building for the{" "}
            <span className="italic relative inline-block">
              web
              <span className="absolute -bottom-2 left-0 w-full h-[5px] bg-yellow-300 rotate-[-2deg] rounded-full" />
            </span>
            .
          </h2>

          <p className="mt-5 font-['Caveat'] text-3xl text-gray-500">
            frontend, backend, systems, and product thinking.
          </p>
        </div>

        {/* Skill Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {skills.map((skill, index) => {
            const Icon = skill.icon;

            return (
              <div
                key={index}
                className={`
                  bg-[#fffaf0] p-7
                  ${skill.rotate}
                  border border-black/5
                  shadow-[0_6px_14px_rgba(0,0,0,0.05)]
                  hover:-translate-y-2
                  hover:rotate-0
                  hover:shadow-[10px_10px_20px_rgba(0,0,0,0.08)]
                  transition duration-300
                `}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center ${skill.color}`}
                  >
                    <Icon className="w-5 h-5 text-[#1b1b1b]" />
                  </div>

                  <div>
                    <h3 className="text-xl font-serif text-[#1b1b1b]">
                      {skill.title}
                    </h3>

                    <div
                      className={`w-12 h-[4px] mt-2 rounded-full ${skill.underline}`}
                    />
                  </div>
                </div>

                <p className="mt-6 text-gray-700 leading-7 text-[15px]">
                  {skill.desc}
                </p>
              </div>
            );
          })}
        </div>

        {/* Tech Pills */}
        <div className="mt-16 text-center">
          <p className="uppercase tracking-[3px] text-xs text-gray-500 font-mono mb-6">
            STACK I WORK WITH
          </p>

          <div className="flex flex-wrap justify-center gap-3">
            {techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 bg-[#fffaf0] rounded-full border border-black/5 text-sm text-[#1b1b1b] hover:-translate-y-1 transition duration-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <p className="mt-16 text-center font-['Caveat'] text-4xl text-gray-600">
          always learning, always building.
        </p>
      </div>

      <div className="mt-14">
        <TechStrip />
      </div>
    </section>
  );
}