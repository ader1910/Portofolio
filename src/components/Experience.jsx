import React from 'react';
import { Briefcase, Building, ShoppingBag, Factory, Calendar, CheckCircle2, ChevronRight } from 'lucide-react';
import { experiences } from '../data/portfolioData';

export default function Experience() {
  const getIcon = (role) => {
    if (role.includes('Intern')) return Building;
    if (role.includes('Entrepreneur')) return ShoppingBag;
    return Factory;
  };

  return (
    <section id="experience" className="py-28 px-4 sm:px-8 bg-[#0B1220] relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
              04 // Professional Track
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Work & <span className="text-gradient">Industry Experience</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-xl font-light">
              Demonstrated track record of technical execution, digitization leadership, business acumen, and operational excellence.
            </p>
          </div>
        </div>

        {/* Vertical Timeline */}
        <div className="relative pl-6 sm:pl-8 border-l border-white/10 space-y-12 max-w-4xl">
          {experiences.map((exp, idx) => {
            const Icon = getIcon(exp.role);
            return (
              <div key={idx} className="relative group">
                
                {/* Timeline Dot Indicator */}
                <div className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-[#0B1220] border-2 border-blue-500 flex items-center justify-center text-blue-400 shadow-md group-hover:scale-110 transition-transform">
                  <Icon className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                </div>

                {/* Experience Card */}
                <div className="p-7 rounded-[28px] bg-[#111827] border border-white/[0.08] hover:border-blue-500/40 transition-all duration-300 shadow-xl space-y-6">
                  
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/[0.06] pb-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                        {exp.role}
                      </h3>
                      <p className="text-sm font-medium text-blue-400 mt-0.5">
                        {exp.company}
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1 rounded-full text-xs font-mono bg-white/[0.04] border border-white/10 text-gray-300">
                        {exp.type}
                      </span>
                    </div>
                  </div>

                  <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                    {exp.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <div className="space-y-2">
                    <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400">
                      Key Accomplishments & Deliverables
                    </h4>
                    <ul className="space-y-2">
                      {exp.highlights.map((hl, hIdx) => (
                        <li key={hIdx} className="flex items-start gap-2.5 text-xs text-gray-300 font-light">
                          <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0 mt-0.5" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Tags */}
                  <div className="pt-3 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                    {exp.tech.map((t, tIdx) => (
                      <span
                        key={tIdx}
                        className="px-2.5 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-[11px] font-mono text-blue-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
