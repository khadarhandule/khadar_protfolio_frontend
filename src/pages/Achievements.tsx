import React from "react";

export default function Achievements() {
  const achievements = [
    { id: 1, title: "Code Master", icon: "🏆", description: "Completed 100+ coding challenges" },
    { id: 2, title: "Innovation Award", icon: "⭐", description: "Best project of the year" },
    { id: 3, title: "Team Leader", icon: "👥", description: "Led successful team projects" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-cyan-100 pt-20 pb-20 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-blue-800 text-center mb-12 animate-slide-in">
          Achievements
        </h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {achievements.map((achievement, index) => (
            <div
              key={achievement.id}
              className="bg-white/80 backdrop-blur-lg p-8 rounded-2xl shadow-2xl border-2 border-blue-200 text-center transform hover:scale-110 transition-all duration-300 animate-slide-in"
              style={{ animationDelay: `${index * 0.2}s` } as React.CSSProperties}
            >
              <div className="text-6xl mb-4 animate-float">{achievement.icon}</div>
              <h3 className="text-2xl font-bold text-blue-800 mb-3">{achievement.title}</h3>
              <p className="text-gray-700">{achievement.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
