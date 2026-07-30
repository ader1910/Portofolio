import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import TechStack from './components/TechStack';
import Projects from './components/Projects';
import InteractiveSandboxes from './components/InteractiveSandboxes';
import Experience from './components/Experience';
import Research from './components/Research';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ResumeModal from './components/ResumeModal';

export default function App() {
  const [isResumeOpen, setIsResumeOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#050816] text-white selection:bg-blue-600 selection:text-white font-sans relative overflow-x-hidden">
      
      {/* Floating Navbar */}
      <Navbar onOpenResume={() => setIsResumeOpen(true)} />

      {/* Main Content Sections */}
      <main className="space-y-0">
        <Hero onOpenResume={() => setIsResumeOpen(true)} />
        <About />
        <TechStack />
        <Projects />
        <div className="max-w-7xl mx-auto px-4 sm:px-8">
          <InteractiveSandboxes />
        </div>
        <Experience />
        <Research />
        <Certificates />
        <Contact onOpenResume={() => setIsResumeOpen(true)} />
      </main>

      {/* Minimal Footer */}
      <Footer />

      {/* Resume Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={() => setIsResumeOpen(false)}
      />

    </div>
  );
}
