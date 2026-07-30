import React, { useState } from 'react';
import { Search, Brain, Code, Cpu, Sun, Wrench, Sparkles, CheckCircle2, ChevronRight } from 'lucide-react';
import { techStackCategories } from '../data/portfolioData';

export default function TechStack() {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const allSkills = techStackCategories.flatMap(cat => 
    cat.skills.map(skill => ({ ...skill, categoryId: cat.id, categoryName: cat.name }))
  );

  const filteredCategories = techStackCategories.filter(cat => {
    if (selectedCategory !== 'all' && cat.id !== selectedCategory) return false;
    if (searchQuery.trim() === '') return true;
    return cat.skills.some(sk => 
      sk.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      sk.desc.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <section id="tech-stack" className="py-28 px-4 sm:px-8 bg-[#0B1220] relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
              02 // Technology Matrix
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Tech Stack & <span className="text-gradient">Engineering Tools</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-xl font-light">
              Carefully selected toolsets spanning artificial intelligence, embedded microcontrollers, enterprise backend frameworks, and clean energy modeling.
            </p>
          </div>

          {/* Search Filter Bar */}
          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search tech stack..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-[#111827] border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
          <button
            onClick={() => setSelectedCategory('all')}
            className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
              selectedCategory === 'all'
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400/40'
                : 'bg-white/[0.03] text-gray-400 hover:text-white border border-white/[0.06]'
            }`}
          >
            All Disciplines ({allSkills.length})
          </button>
          {techStackCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 border border-blue-400/40'
                  : 'bg-white/[0.03] text-gray-400 hover:text-white border border-white/[0.06]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        {/* Categorized Cards Grid */}
        <div className="space-y-10">
          {filteredCategories.map((cat) => {
            const matchingSkills = cat.skills.filter(sk => 
              searchQuery === '' || 
              sk.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
              sk.desc.toLowerCase().includes(searchQuery.toLowerCase())
            );

            if (matchingSkills.length === 0) return null;

            return (
              <div key={cat.id} className="space-y-4">
                <div className="flex items-center justify-between border-b border-white/[0.06] pb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
                    <h3 className="text-xl font-bold text-white tracking-tight">{cat.name}</h3>
                  </div>
                  <span className="text-xs font-mono text-gray-400">{cat.description}</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {matchingSkills.map((sk, idx) => (
                    <div
                      key={idx}
                      className="group p-5 rounded-[20px] bg-[#111827] border border-white/[0.08] hover:border-blue-500/40 hover:shadow-xl hover:shadow-blue-950/30 transition-all duration-300 flex flex-col justify-between"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-bold text-white group-hover:text-blue-400 transition-colors">
                            {sk.name}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-blue-500/10 text-blue-300 border border-blue-500/20">
                            {sk.level}
                          </span>
                        </div>

                        <p className="text-xs text-gray-400 leading-relaxed font-light">
                          {sk.desc}
                        </p>
                      </div>

                      <div className="mt-4 pt-3 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-gray-500">
                        <span>Production Ready</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400" />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
