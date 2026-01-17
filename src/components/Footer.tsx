import React from "react";

export default function Footer() {
  return (
    <footer className="bg-black text-white py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <p className="text-sm opacity-80">
          © {new Date().getFullYear()} Khadar Portfolio. All rights reserved.
        </p>
        <p className="text-xs mt-2 opacity-60">
          Built with React & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}
