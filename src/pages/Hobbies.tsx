import React from "react";

export default function Hobbies() {
  const hobbies = [
    { id: 1, name: "Coding", icon: "💻" },
    { id: 2, name: "Reading", icon: "📚" },
    { id: 3, name: "Gaming", icon: "🎮" },
    { id: 4, name: "Music", icon: "🎵" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-cyan-100 pt-20 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-blue-800 text-center mb-12 animate-slide-in">
          My Hobbies
        </h1>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {hobbies.map((hobby, index) => (
            <div
              key={hobby.id}
              className="bg-white/80 backdrop-blur-lg p-6 rounded-xl shadow-xl border-2 border-blue-200 text-center transform hover:scale-110 transition-all duration-300 animate-slide-in animate-float"
              style={{ animationDelay: `${index * 0.15}s` } as React.CSSProperties}
            >
              <div className="text-5xl mb-4 animate-pulse">{hobby.icon}</div>
              <h3 className="text-xl font-bold text-blue-800">{hobby.name}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
