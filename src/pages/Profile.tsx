import React, { useState } from "react";

export default function Profile() {
  const [imageError, setImageError] = useState(false);
  const skills = [
    { name: "React", level: 90 },
    { name: "JavaScript", level: 85 },
    { name: "TypeScript", level: 80 },
    { name: "Node.js", level: 75 },
    { name: "Python", level: 70 },
    { name: "HTML/CSS", level: 95 },
    { name: "Tailwind CSS", level: 90 },
    { name: "Git", level: 85 },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-cyan-100 pt-20 pb-20 px-4">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header Section */}
        <div className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl text-center animate-slide-in border-2 border-blue-200">
          <div className="mb-6 animate-float">
            <div className="w-32 h-32 mx-auto rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 p-1">
              {!imageError ? (
                <img 
                  src="/profile-photo.jpg" 
                  alt="Khadar Handule" 
                  className="w-full h-full rounded-full object-cover border-2 border-white"
                  onError={() => setImageError(true)}
                />
              ) : (
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center text-4xl font-bold text-blue-600">
                  KH
                </div>
              )}
            </div>
          </div>
          <h2 className="text-5xl font-bold text-blue-800 mb-4 animate-slide-in">My Profile</h2>
          <p className="text-xl text-gray-700 mb-6">
            Hi, I'm <span className="font-bold text-blue-600">mr Khadar Abdilahi Handule</span>, a passionate Software Developer.
          </p>
          <div className="mt-8 space-y-3">
            <div className="flex items-center justify-center gap-2 text-gray-700">
              <span className="text-2xl">💻</span>
              <span>Full Stack Developer</span>
            </div>
            <div className="flex items-center justify-center gap-2 text-gray-700">
              <span className="text-2xl">🚀</span>
              <span>Building Amazing Web Applications</span>
            </div>
          </div>
        </div>

        {/* About Section */}
        <div className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl animate-slide-in border-2 border-blue-200">
          <h3 className="text-3xl font-bold text-blue-800 mb-4">About Me</h3>
          <p className="text-gray-700 leading-relaxed mb-4">
            I am a dedicated software developer with a passion for creating innovative web applications. 
            My journey in technology has been driven by curiosity and a desire to solve complex problems 
            through elegant code solutions.
          </p>
          <p className="text-gray-700 leading-relaxed">
            I enjoy working with modern technologies and continuously learning new skills to stay at the 
            forefront of web development. My goal is to build applications that not only function flawlessly 
            but also provide exceptional user experiences.
          </p>
        </div>

        {/* Skills Section */}
        <div className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl animate-slide-in border-2 border-blue-200">
          <h3 className="text-3xl font-bold text-blue-800 mb-6">My Skills</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="animate-slide-in" style={{ animationDelay: `${index * 0.1}s` } as React.CSSProperties}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-gray-700 font-semibold">{skill.name}</span>
                  <span className="text-blue-600 font-bold">{skill.level}%</span>
                </div>
                <div className="w-full bg-blue-100 rounded-full h-3 overflow-hidden">
                  <div 
                    className="bg-gradient-to-r from-blue-400 to-cyan-400 h-3 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.level}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Contact Section */}
        <div className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl animate-slide-in border-2 border-blue-200">
          <h3 className="text-3xl font-bold text-blue-800 mb-6 text-center">Contact Me</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Email */}
            <a 
              href="mailto:khadarxamdule807@gmail.com" 
              className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-all duration-300 transform hover:scale-105 border border-blue-200"
            >
              <div className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center text-2xl">
                📧
              </div>
              <div>
                <p className="text-sm text-gray-600">Email</p>
                <p className="text-blue-700 font-semibold">khadar@example.com</p>
              </div>
            </a>

            {/* Phone */}
            <a 
              href="tel:+447961433511" 
              className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-all duration-300 transform hover:scale-105 border border-blue-200"
            >
              <div className="w-12 h-12 bg-blue-400 rounded-full flex items-center justify-center text-2xl">
                📞
              </div>
              <div>
                <p className="text-sm text-gray-600">Call Me</p>
                <p className="text-blue-700 font-semibold">+1 (234) 567-890</p>
              </div>
            </a>

            {/* Facebook */}
            <a 
              href="https://facebook.com/khadar Abdilahi Handule" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-all duration-300 transform hover:scale-105 border border-blue-200"
            >
              <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center text-2xl">
                📘
              </div>
              <div>
                <p className="text-sm text-gray-600">Facebook</p>
                <p className="text-blue-700 font-semibold">facebook.com/khadar</p>
              </div>
            </a>

            {/* Pages/Website */}
            <a 
              href="https://khadarportfolio.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-all duration-300 transform hover:scale-105 border border-blue-200"
            >
              <div className="w-12 h-12 bg-cyan-400 rounded-full flex items-center justify-center text-2xl">
                🌐
              </div>
              <div>
                <p className="text-sm text-gray-600">Website</p>
                <p className="text-blue-700 font-semibold">khadarportfolio.com</p>
              </div>
            </a>
          </div>
        </div>

        {/* Additional Info Section */}
        <div className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-xl animate-slide-in border-2 border-blue-200">
          <h3 className="text-3xl font-bold text-blue-800 mb-4">Experience</h3>
          <div className="space-y-4">
            <div className="border-l-4 border-blue-400 pl-4">
              <h4 className="text-xl font-semibold text-gray-800">Software Developer</h4>
              <p className="text-gray-600">Developing and maintaining web applications</p>
              <p className="text-sm text-gray-500 mt-1">2020 - Present</p>
            </div>
            <div className="border-l-4 border-cyan-400 pl-4">
              <h4 className="text-xl font-semibold text-gray-800">Frontend Developer</h4>
              <p className="text-gray-600">Creating responsive and interactive user interfaces</p>
              <p className="text-sm text-gray-500 mt-1">2018 - 2020</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
 