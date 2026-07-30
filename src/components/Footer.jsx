import React from 'react';
import { personalInfo } from '../data/portfolioData';

export default function Footer() {
  return (
    <footer className="py-12 px-4 sm:px-8 bg-[#050816] border-t border-white/[0.06] text-center">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-gray-400">
        
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          <span className="text-white font-medium">Building Technology That Creates Real Impact.</span>
        </div>

        <div>
          © {new Date().getFullYear()} {personalInfo.name}. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
