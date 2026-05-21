import {
  FileCode2,
  Palette,
  Braces,
  Atom,
  Server,
  Database,
  GitBranch,
  ShieldCheck,
  Globe,
  Workflow,
} from "lucide-react";

const techStack = [
  { icon: FileCode2, name: "HTML" },
  { icon: Palette, name: "CSS" },
  { icon: Braces, name: "JavaScript" },
  { icon: Atom, name: "React" },
  { icon: Server, name: "Node" },
  { icon: Workflow, name: "Express" },
  { icon: Database, name: "MongoDB" },
  { icon: Globe, name: "REST API" },
  { icon: ShieldCheck, name: "JWT" },
  { icon: GitBranch, name: "Git" },
];

export default function TechStrip() {
  const loop = [...techStack, ...techStack];

  return (
    <section className="bg-[#f5efe2] py-1  overflow-hidden">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <p className="text-center uppercase tracking-[4px] text-xs text-gray-500 font-mono mb-10">
          FULL STACK TOOLKIT
        </p>

        {/* Floating strip */}
        <div className="overflow-hidden">
          <div className="flex w-max gap-5 marquee px-4">
            {loop.map((tech, index) => {
              const Icon = tech.icon;

              return (
                <div
                  key={index}
                  className="shrink-0 flex items-center gap-2 px-5 py-3 rounded-full bg-[#fffaf0] shadow-[0_4px_10px_rgba(0,0,0,0.06)] hover:-translate-y-1 hover:scale-105 transition duration-300"
                >
                  {/* Smaller Icon Circle */}
                  <div className="w-7 h-7 rounded-full bg-[#f7e7c6] flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5 text-[#e85d3d]" />
                  </div>

                  {/* Label */}
                  <span className="font-mono uppercase tracking-[2px] text-xs text-[#2b241b]">
                    {tech.name}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Handwritten note */}
        <p className="mt-10 text-center font-['Caveat'] text-3xl text-gray-600">
          building across the stack, from UI to logic.
        </p>
      </div>
    </section>
  );
}