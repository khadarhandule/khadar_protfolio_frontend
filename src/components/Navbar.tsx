import React, { useState } from "react";

export default function Header() {
  const [imageError, setImageError] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-black/60 backdrop-blur-xl border-b border-white/10">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Left: Profile */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full overflow-hidden border border-white/30 transition-all duration-300 hover:scale-110 hover:ring-2 hover:ring-cyan-400">
            {!imageError ? (
              <img
                src="/profile-photo.jpg"
                alt="Khadar Handule"
                className="w-full h-full object-cover"
                onError={() => setImageError(true)}
              />
            ) : (
              <div className="w-full h-full bg-white text-black flex items-center justify-center text-sm font-bold">
                KH
              </div>
            )}
          </div>

          <span className="text-sm md:text-base font-semibold text-white">
            Khadar Handule
          </span>
        </div>

        {/* Center: Navigation */}
        <nav className="hidden md:flex items-center gap-8 text-white/80 font-medium">
          <a href="/" className="hover:text-cyan-400 transition-colors">
            Home
          </a>
          <a href="/profile" className="hover:text-cyan-400 transition-colors">
            Profile
          </a>
          <a href="/projects" className="hover:text-cyan-400 transition-colors">
            Projects
          
          </a>
        </nav>

        {/* Right: Social Icons */}
        <div className="flex items-center gap-4">
          {/* GitHub */}
          <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/80 hover:text-cyan-400 transition-colors"
            aria-label="GitHub"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.09 3.29 9.41 7.86 10.94.57.1.78-.25.78-.55v-1.93c-3.2.7-3.88-1.38-3.88-1.38-.53-1.35-1.29-1.71-1.29-1.71-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.56-.29-5.26-1.28-5.26-5.7 0-1.26.45-2.29 1.19-3.1-.12-.3-.52-1.5.11-3.13 0 0 .97-.31 3.18 1.18a11.06 11.06 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.64 1.63.24 2.83.12 3.13.74.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.41-5.27 5.69.41.35.78 1.04.78 2.1v3.12c0 .3.2.66.79.55A10.51 10.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
            </svg>
          </a>

          {/* LinkedIn */}
          <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white/80 hover:text-cyan-400 transition-colors"
            aria-label="LinkedIn"
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M4.98 3.5C4.98 5 3.87 6.1 2.5 6.1S0 5 0 3.5 1.11.9 2.48.9c1.37 0 2.5 1.1 2.5 2.6zM.4 23.5h4.1V7.9H.4v15.6zM8.3 7.9h3.9v2.1h.1c.5-1 1.8-2.1 3.8-2.1 4.1 0 4.9 2.7 4.9 6.2v9.4h-4.1v-8.3c0-2-.1-4.6-2.8-4.6-2.8 0-3.2 2.2-3.2 4.5v8.4H8.3V7.9z" />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
