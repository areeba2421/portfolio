export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      desc: "Personal portfolio built with Next.js and TailwindCSS.",
      link: "https://your-portfolio.vercel.app",
      github: "https://github.com/yourgithub/portfolio",
    },
    {
      title: "E-commerce App",
      desc: "Online store with cart, payment and admin panel.",
      link: "https://your-ecommerce.vercel.app",
      github: "https://github.com/yourgithub/ecommerce",
    },
  ];

  return (
    <section id="projects" className="min-h-screen flex flex-col items-center justify-center px-6 py-16">
      <h1 className="text-4xl font-bold mb-10">My Projects</h1>
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((proj) => (
          <div key={proj.title} className="bg-white shadow-md rounded-xl p-6 hover:shadow-lg transition">
            <h2 className="text-2xl font-semibold mb-2">{proj.title}</h2>
            <p className="text-gray-600 mb-4">{proj.desc}</p>
            <div className="flex space-x-4">
              <a href={proj.link} target="_blank" className="text-blue-500 hover:underline">Live Demo</a>
              <a href={proj.github} target="_blank" className="text-gray-700 hover:underline">GitHub</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
