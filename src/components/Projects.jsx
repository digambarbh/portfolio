const projects = [
  {
    image:
      "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80",
    title: "StayEase",
    desc: "A MERN booking app with auth, payments, reviews, and route protection.",
    link: "#",
    rotate: "rotate-[-1deg]",
  },
  {
    image:
      "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80",
    title: "Analytics Dashboard",
    desc: "A responsive dashboard for tracking insights and performance.",
    link: "#",
    rotate: "rotate-[1deg]",
  },
  {
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80",
    title: "E-Commerce Store",
    desc: "An online store with product listing, cart, and payment workflow.",
    link: "#",
    rotate: "rotate-[-1deg]",
  },
];

export default function Projects() {
  return (
    <section className="bg-[#f5efe2] pt-15 px-6 md:px-16" id="projects">
      <div className="max-w-6xl mx-auto">
        
        {/* Heading */}
        <div className="mb-14">
          <p className="uppercase tracking-[4px] text-xs text-gray-500 font-mono">
            FEATURED PROJECTS
          </p>

          <h2 className="text-5xl md:text-6xl font-serif text-[#1b1b1b] mt-4">
            things I’ve been{" "}
            <span className="italic relative inline-block">
              building
              <span className="absolute -bottom-2 left-0 w-full h-[5px] bg-yellow-300 rotate-[-2deg] rounded-full"></span>
            </span>
            .
          </h2>

          <p className="mt-4 font-['Caveat'] text-3xl text-gray-500">
            code, experiments, and products that taught me something.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <a
              key={index}
              href={project.link}
              className={`
                block bg-[#fffaf0] p-4
                ${project.rotate}
                border border-black/5
                shadow-[0_5px_12px_rgba(0,0,0,0.05)]
                hover:-translate-y-2
                hover:rotate-0
                hover:shadow-[8px_8px_16px_rgba(0,0,0,0.08)]
                transition duration-300
              `}
            >
              {/* Image */}
              <div className="overflow-hidden rounded-sm">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-40 object-cover hover:scale-105 transition duration-500"
                />
              </div>

              {/* Content */}
              <div className="mt-4">
                <h3 className="text-2xl font-serif text-[#1b1b1b]">
                  {project.title}
                </h3>

                <p className="mt-3 text-gray-700 text-[15px] leading-7">
                  {project.desc}
                </p>

                <p className="mt-4 text-[#e85d3d] text-sm font-mono uppercase tracking-[2px]">
                  View Project →
                </p>
              </div>
            </a>
          ))}
        </div>

        {/* Footer */}
        <p className="mt-16 text-center font-['Caveat'] text-4xl text-gray-600">
          shipping ideas, one project at a time.
        </p>
      </div>
    </section>
  );
}