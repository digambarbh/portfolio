
export default function Contact() {
    return (
        <section className="bg-[#f5efe2] py-20 px-6 md:px-16" id="contact">
            <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-14 items-center">

                {/* Left */}
                <div>
                    <p className="uppercase tracking-[4px] text-xs text-gray-500 font-mono mb-4">
                        CONTACT
                    </p>

                    <h2 className="text-5xl md:text-6xl font-serif text-[#1b1b1b]">
                        Let's Connect
                    </h2>

                    <p className="mt-4 text-2xl text-gray-500 italic">
                        internships, collaborations, or just a hello.
                    </p>

                    <p className="mt-6 max-w-md text-gray-700 leading-8 text-lg">
                        I'm open to internship opportunities, collaborations, and building
                        meaningful web products.
                    </p>

                    {/* Links */}
                    <div className="mt-8 space-y-4">
                        <a
                            href="mailto:digambarb18@gmail.com"
                            className="block text-lg text-[#e85d3d] hover:translate-x-1 transition"
                        >
                            → digambarb18@gmail.com
                        </a>

                        <a
                            href="https://www.linkedin.com/in/digambar-bhujbal-797a77320"
                            target="_blank"
                            rel="noreferrer"
                            className="block text-lg text-[#e85d3d] hover:translate-x-1 transition"
                        >
                            → www.linkedin.com/in/digambar-bhujbal-797a77320

                        </a>
                    </div>
                </div>

                {/* Right Card */}
                <div className="bg-[#fffaf0] p-8 md:p-10 shadow-[6px_6px_16px_rgba(0,0,0,0.08)] rotate-[-1deg]">
                    <h3 className="text-3xl font-serif text-[#1b1b1b] mb-4">
                        Reach Out
                    </h3>

                    <p className="text-gray-700 leading-8">
                        Whether it's an internship, freelance project, collaboration, or
                        just connecting with another developer, feel free to reach out.
                    </p>

                    <div className="mt-8 border-l-2 border-[#e85d3d] pl-5 space-y-4">
                        <p className="text-[#1b1b1b]">Email</p>
                        <a
                            href="mailto:digambarb18@gmail.com"
                            className="block text-[#e85d3d]"
                        >
                            digambarb18@gmail.com
                        </a>

                        <p className="pt-4 text-[#1b1b1b]">LinkedIn</p>
                        <a
                            href="https://www.linkedin.com/in/digambar-bhujbal-797a77320"
                            target="_blank"
                            rel="noreferrer"
                            className="block text-[#e85d3d]"
                        >
                            www.linkedin.com/in/digambar-bhujbal-797a77320
                        </a>
                    </div>
                </div>
            </div>

            <p className="mt-16 text-center font-['Caveat'] text-4xl text-gray-600">
                let's build something meaningful.
            </p>
        </section>
    )
}
