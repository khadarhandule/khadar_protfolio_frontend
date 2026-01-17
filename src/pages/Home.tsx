import React from "react";

export default function Home() {
  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-cyan-100 flex flex-col items-center justify-center pt-24 pb-24 px-4">
      <div className="max-w-5xl mx-auto text-center animate-slide-in">

        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold text-black mb-6 leading-tight">
          Hi, I’m <span className="text-cyan-700">Khadar Handule</span>
        </h1>

        <h2 className="text-2xl md:text-4xl font-semibold text-black/90 mb-10">
          Full Stack Software Developer
        </h2>

        {/* Glass Card */}
        <div className="bg-white/40 backdrop-blur-xl p-10 rounded-3xl shadow-2xl border border-black/10 mb-10">
          <p className="text-lg md:text-xl text-black leading-relaxed mb-6">
            I design and build modern, scalable, and user-friendly web
            applications using <span className="text-cyan-700 font-semibold">React</span>,{" "}
            <span className="text-cyan-700 font-semibold">TypeScript</span>,{" "}
            <span className="text-cyan-700 font-semibold">Node.js</span>, and{" "}
            <span className="text-cyan-700 font-semibold">Tailwind CSS</span>.
          </p>

          <p className="text-lg md:text-xl text-black leading-relaxed">
            I’m passionate about clean code, performance, and creating digital
            experiences that solve real-world problems and deliver value to
            users and businesses.
          </p>
        </div>

        {/* Call to Actions */}
        <div className="flex flex-col sm:flex-row justify-center gap-6 mb-12">
          <a
            href="/projects"
            className="px-8 py-4 bg-cyan-700 text-white font-bold rounded-xl shadow-lg hover:scale-105 transition-transform"
          >
            View Projects
          </a>

          <a
            href="/Khadar_Handule_CV.pdf"
            download
            className="px-8 py-4 bg-cyan-300 text-black font-bold rounded-xl shadow-lg hover:scale-105 transition-transform"
          >
            Download CV
          </a>
        </div>

        {/* Footer Text */}
        <p className="text-black/90 text-lg font-medium mb-10">
          Open to opportunities · Freelance · Full-time · Remote 🚀
        </p>

        {/* Animated Dots */}
        <div className="flex justify-center gap-3">
          <span className="w-3 h-3 bg-black rounded-full animate-pulse"></span>
          <span
            className="w-3 h-3 bg-cyan-700 rounded-full animate-pulse"
            style={{ animationDelay: "0.2s" }}
          ></span>
          <span
            className="w-3 h-3 bg-black rounded-full animate-pulse"
            style={{ animationDelay: "0.4s" }}
          ></span>
        </div>

      </div>
    </section>
  );
}
