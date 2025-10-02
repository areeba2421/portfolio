export default function Skills() {
  const skills = ["Next.js", "TypeScript", "TailwindCSS", "React", "Node.js", "MongoDB"];

  return (
    <section id="skills" className="min-h-screen flex flex-col items-center justify-center bg-gray-100 px-6 py-16">
      <h1 className="text-4xl font-bold mb-10">My Skills</h1>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
        {skills.map((skill) => (
          <div key={skill} className="bg-white shadow-md rounded-xl p-6 text-center hover:shadow-lg transition">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}
