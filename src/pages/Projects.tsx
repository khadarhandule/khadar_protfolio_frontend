import React from "react";

export default function Projects() {
  const projects = [
    {
      id: 1,
      name: "Portfolio Website",
      description:
        "Personal portfolio built with React and Tailwind CSS featuring animations, glassmorphism UI, and responsive design.",
      tech: ["React", "Tailwind CSS", "Animations", "Responsive"],
    },
    {
      id: 2,
      name: "REST API System",
      description:
        "Backend API using Node.js, Express, TypeScript, and MySQL with authentication and Swagger documentation.",
      tech: ["Node.js", "Express", "TypeScript", "MySQL", "Swagger"],
    },
    {
      id: 3,
      name: "Next.js Web App",
      description:
        "Modern web application built with Next.js and MongoDB focusing on performance and SEO optimization.",
      tech: ["Next.js", "MongoDB", "SEO", "Performance"],
    },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-cyan-100 pt-28 pb-20 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Title */}
        <h1 className="text-5xl md:text-6xl font-bold text-blue-800 text-center mb-16 animate-slide-in">
          My Projects
        </h1>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div
              key={project.id}
              className="group bg-white/40 backdrop-blur-xl p-8 rounded-3xl shadow-xl border border-white/20 hover:shadow-2xl hover:scale-105 transform transition-all duration-500 cursor-pointer"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {/* Emoji / Icon */}
              <div className="text-5xl mb-4 animate-float">{index === 0 ? "💻" : index === 1 ? "🛠️" : "🚀"}</div>

              {/* Project Name */}
              <h3 className="text-2xl font-bold text-blue-800 mb-3 group-hover:text-cyan-500 transition-colors">
                {project.name}
              </h3>

              {/* Description */}
              <p className="text-gray-700 mb-5 leading-relaxed">
                {project.description}
              </p>

              {/* Tech Badges */}
              <div className="flex flex-wrap gap-2">
                {project.tech.map((tech, i) => (
                  <span
                    key={i}
                    className="bg-blue-100/70 text-blue-800 px-3 py-1 rounded-full text-sm font-medium shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
