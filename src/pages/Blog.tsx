import React from "react";

export default function Blog() {
  const blogPosts = [
    { id: 1, title: "Getting Started with React", date: "Dec 2024", excerpt: "Learn the basics of React..." },
    { id: 2, title: "TypeScript Best Practices", date: "Nov 2024", excerpt: "Tips for writing better TypeScript..." },
    { id: 3, title: "Modern Web Development", date: "Oct 2024", excerpt: "Exploring the latest web technologies..." },
  ];

  return (
    <section className="min-h-screen bg-gradient-to-br from-blue-100 via-blue-50 to-cyan-100 pt-20 pb-20 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl md:text-6xl font-bold text-blue-800 text-center mb-12 animate-slide-in">
          Blog Posts
        </h1>
        <div className="space-y-6">
          {blogPosts.map((post, index) => (
            <div
              key={post.id}
              className="bg-white/80 backdrop-blur-lg p-6 rounded-xl shadow-xl border-2 border-blue-200 hover:border-blue-400 transition-all duration-300 transform hover:scale-105 animate-slide-in"
              style={{ animationDelay: `${index * 0.2}s` } as React.CSSProperties}
            >
              <div className="flex items-center gap-3 mb-3">
                <span className="text-2xl animate-float">📝</span>
                <span className="text-gray-600 text-sm">{post.date}</span>
              </div>
              <h2 className="text-2xl font-bold text-blue-800 mb-2">{post.title}</h2>
              <p className="text-gray-700">{post.excerpt}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
