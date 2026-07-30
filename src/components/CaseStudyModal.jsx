import React, { useEffect } from 'react';
import { X, ExternalLink, CheckCircle2, Layers, Cpu, Clock, Award, Terminal, ArrowRight } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'auto';
    };
  }, [onClose]);

  if (!project) return null;
  const cs = project.caseStudy;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      
      {/* Modal Container */}
      <div 
        className="relative w-full max-w-5xl bg-[#0B1220] border border-white/10 rounded-[32px] shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Bar */}
        <div className="sticky top-0 z-20 px-6 sm:px-8 py-4 bg-[#0B1220]/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="px-3 py-1 rounded-full text-xs font-mono bg-blue-600/20 text-blue-400 border border-blue-500/30">
              {project.category}
            </span>
            <span className="text-xs font-mono text-gray-400 hidden sm:inline">
              Engineering Case Study
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Content */}
        <div className="p-6 sm:p-10 space-y-12 overflow-y-auto custom-scrollbar">
          
          {/* Hero Section */}
          <div className="space-y-6">
            <div className="space-y-2">
              <h1 className="text-3xl sm:text-5xl font-bold text-white tracking-tight leading-tight">
                {project.title}
              </h1>
              <p className="text-lg text-blue-400 font-medium">
                {project.subtitle}
              </p>
            </div>

            {/* Metrics Bar */}
            {project.metrics && (
              <div className="grid grid-cols-3 gap-4 p-5 rounded-2xl bg-[#111827] border border-white/[0.08]">
                {project.metrics.map((m, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="text-xs text-gray-400 font-mono">{m.label}</div>
                    <div className="text-xl sm:text-2xl font-bold text-white font-mono text-blue-400">
                      {m.value}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Main Cover Image */}
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-white/10 bg-[#111827]">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Key Links */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3 rounded-full bg-white/10 hover:bg-white/15 text-white font-medium text-xs flex items-center gap-2 border border-white/10 transition-all"
              >
                <GithubIcon className="w-4 h-4" />
                <span>View GitHub Repository</span>
              </a>
            )}

            {project.liveDemo && (
              <a
                href={project.liveDemo}
                onClick={() => onClose()}
                className="px-6 py-3 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs flex items-center gap-2 shadow-lg shadow-blue-600/30 transition-all"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Interactive Live Demo / Sandbox</span>
              </a>
            )}
          </div>

          {/* Editorial Case Study Content */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            
            {/* Left Main Stream */}
            <div className="lg:col-span-8 space-y-10">
              
              {/* Executive Overview */}
              <div className="space-y-3">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Terminal className="w-4 h-4 text-blue-400" />
                  Executive Overview
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed font-light">
                  {cs.overview}
                </p>
              </div>

              {/* Problem & Solution */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-[#111827] border border-rose-500/20 space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-rose-400">
                    The Problem & Challenge
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed font-light">
                    {cs.problem}
                  </p>
                </div>

                <div className="p-6 rounded-2xl bg-[#111827] border border-emerald-500/20 space-y-2">
                  <h4 className="text-xs font-mono uppercase tracking-widest text-emerald-400">
                    The Engineering Solution
                  </h4>
                  <p className="text-xs text-gray-300 leading-relaxed font-light">
                    {cs.solution}
                  </p>
                </div>
              </div>

              {/* Architecture Diagram Nodes */}
              {cs.architecture && (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-blue-400" />
                    System Architecture & Flow Pipeline
                  </h3>
                  <div className="p-6 rounded-2xl bg-[#111827] border border-white/10 space-y-3">
                    {cs.architecture.map((node, idx) => (
                      <div key={idx} className="flex items-center gap-3 text-xs text-gray-300">
                        <div className="w-6 h-6 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-mono font-bold text-[10px]">
                          {idx + 1}
                        </div>
                        <span>{node}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Lessons Learned & Results */}
              <div className="space-y-4">
                <h3 className="text-lg font-bold text-white flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  Key Lessons Learned & Engineering Tradeoffs
                </h3>
                <p className="text-sm text-gray-300 leading-relaxed font-light p-5 rounded-2xl bg-[#111827] border border-white/[0.08]">
                  {cs.lessonsLearned}
                </p>
              </div>

            </div>

            {/* Right Sidebar Details */}
            <div className="lg:col-span-4 space-y-6">
              
              {/* Technologies Badges */}
              <div className="p-6 rounded-2xl bg-[#111827] border border-white/[0.08] space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400">
                  Technologies Used
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((t, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-300 border border-blue-500/20 text-xs font-mono"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Impact & Results */}
              <div className="p-6 rounded-2xl bg-[#111827] border border-white/[0.08] space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400">
                  Quantifiable Impact
                </h4>
                <p className="text-xs text-gray-300 font-light leading-relaxed">
                  {cs.results}
                </p>
              </div>

              {/* Timeline */}
              <div className="p-6 rounded-2xl bg-[#111827] border border-white/[0.08] space-y-3">
                <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400">
                  Project Timeline
                </h4>
                <div className="flex items-center gap-2 text-xs text-gray-300 font-mono">
                  <Clock className="w-4 h-4 text-blue-400" />
                  <span>{cs.timeline}</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>

    </div>
  );
}
