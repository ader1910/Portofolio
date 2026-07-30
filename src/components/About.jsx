import React from 'react';
import { Brain, Cpu, Code2, Sun, TrendingUp, CheckCircle, Sparkles, Terminal } from 'lucide-react';

export default function About() {
  const pillars = [
    {
      icon: Brain,
      title: "Artificial Intelligence & Vision",
      tagline: "Biometric identification, deep learning, & touchless HCI",
      skills: ["Machine Learning", "Deep Learning", "Computer Vision", "Face Recognition", "Hand Gesture Mouse Control", "AI Voice Assistant"],
      gradient: "from-blue-500/20 to-indigo-500/10",
      accent: "text-blue-400"
    },
    {
      icon: Cpu,
      title: "Embedded Systems & IoT",
      tagline: "Microcontroller firmware, sensors, & industrial telemetries",
      skills: ["ESP32 Dual-Core", "Arduino Framework", "MQTT Protocol", "Modbus RTU / RS485", "Sensors Instrumentation", "IoT Telemetry Dashboards"],
      gradient: "from-emerald-500/20 to-teal-500/10",
      accent: "text-emerald-400"
    },
    {
      icon: Code2,
      title: "Full Stack & Digitization",
      tagline: "Enterprise web platforms, APIs, & AppSheet digitizing",
      skills: ["Laravel Framework", "PHP Scripting", "JavaScript ES6+", "RESTful API Architecture", "MySQL Schema", "Google AppSheet & Apps Script"],
      gradient: "from-purple-500/20 to-violet-500/10",
      accent: "text-purple-400"
    },
    {
      icon: Sun,
      title: "Renewable Energy Research",
      tagline: "Solar PV, Archimedes Screw hydro, & LSTM forecasting",
      skills: ["Solar Panel PV Arrays", "Archimedes Screw Hydro Turbine", "Hybrid Microgrid Modeling", "LSTM Time-Series Energy Prediction"],
      gradient: "from-amber-500/20 to-yellow-500/10",
      accent: "text-amber-400"
    },
    {
      icon: TrendingUp,
      title: "Tech Entrepreneurship",
      tagline: "Digital strategy, branding, content, & e-commerce",
      skills: ["Online Business Leadership", "TikTok Live Selling", "Digital Marketing & ROAS", "Content Creation & Video Editing", "UI/UX Product Design"],
      gradient: "from-pink-500/20 to-rose-500/10",
      accent: "text-pink-400"
    }
  ];

  return (
    <section id="about" className="py-28 px-4 sm:px-8 bg-[#050816] relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
              01 // Editorial Profile
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Engineering at the Intersection of <br className="hidden sm:inline" />
              <span className="text-gradient">Software, Hardware & AI</span>.
            </h2>
          </div>
          <p className="text-gray-400 max-w-md text-sm leading-relaxed font-light">
            I bridges the gap between digital intelligence and physical hardware—building everything from embedded microcontrollers to deep learning vision systems and clean energy predictors.
          </p>
        </div>

        {/* Editorial Narrative Split Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 p-8 sm:p-12 rounded-[32px] bg-[#0B1220] border border-white/[0.08] shadow-2xl relative overflow-hidden">
          
          {/* Subtle Background Circuit Effect */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] pointer-events-none" />

          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-600/10 border border-blue-500/30 text-blue-400 text-xs font-mono">
              <Terminal className="w-3.5 h-3.5" />
              <span>THE ENGINEERING MANIFESTO</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-semibold text-white tracking-tight leading-snug">
              "Technology reaches its ultimate power when intelligent software meets physical real-world hardware."
            </h3>

            <div className="space-y-4 text-gray-300 text-sm leading-relaxed font-light">
              <p>
                As an <strong className="text-white">Informatics Engineering student</strong>, my passion lies in crafting robust end-to-end systems. Whether it's training neural network face embeddings, polling Modbus energy meters over RS485, or predicting hydroelectric yield with PyTorch LSTM, I prioritize pixel-perfect engineering and measurable impact.
              </p>
              <p>
                Beyond code, my background as a <strong className="text-white">Tech Entrepreneur</strong> and <strong className="text-white">IT Intern at PT Arion Tech Indonesia</strong> has taught me product management, customer-first UI design, and operational discipline in digitized inventory workflows.
              </p>
            </div>
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between space-y-6 bg-[#111827]/70 p-6 sm:p-8 rounded-[24px] border border-white/[0.06]">
            <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 border-b border-white/10 pb-3">
              Core Engineering Philosophy
            </h4>

            <div className="space-y-4">
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 font-mono text-xs font-bold shrink-0">
                  01
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-white">Full Hardware-to-Cloud Integration</h5>
                  <p className="text-xs text-gray-400 mt-1">From raw C++ microcontroller firmware (ESP32/Arduino) up to cloud REST APIs and reactive web dashboards.</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 font-mono text-xs font-bold shrink-0">
                  02
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-white">Applied Research & Sustainability</h5>
                  <p className="text-xs text-gray-400 mt-1">Leveraging machine learning algorithms to improve clean energy reliability (Solar PV & Archimedes Screw Turbines).</p>
                </div>
              </div>

              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-lg bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400 font-mono text-xs font-bold shrink-0">
                  03
                </div>
                <div>
                  <h5 className="text-sm font-semibold text-white">Product-Driven Mentality</h5>
                  <p className="text-xs text-gray-400 mt-1">Building clean, recruiter-friendly, SaaS-grade interfaces with strict attention to performance and UX polish.</p>
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-gray-400">
              <span>ADE RAHMAN</span>
              <span className="text-blue-400">STATUS: OPEN FOR HIGHER IMPACT OPPORTUNITIES</span>
            </div>
          </div>

        </div>

        {/* 5 Core Pillars Grid */}
        <div className="space-y-6">
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Specialized Engineering Pillars
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pillars.map((p, idx) => {
              const Icon = p.icon;
              return (
                <div
                  key={idx}
                  className="group p-7 rounded-[24px] bg-[#111827] border border-white/[0.08] hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1 shadow-lg hover:shadow-2xl hover:shadow-blue-950/40 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${p.gradient} border border-white/10 flex items-center justify-center ${p.accent}`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="text-[10px] font-mono text-gray-500 uppercase tracking-widest">
                        Pillar 0{idx + 1}
                      </span>
                    </div>

                    <div>
                      <h4 className="text-lg font-bold text-white group-hover:text-blue-400 transition-colors">
                        {p.title}
                      </h4>
                      <p className="text-xs text-gray-400 mt-1 font-light">
                        {p.tagline}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {p.skills.map((sk, sIdx) => (
                        <span
                          key={sIdx}
                          className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-[11px] text-gray-300 font-medium group-hover:border-white/10 transition-colors"
                        >
                          {sk}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] text-gray-400 font-mono">
                    <span>Verified Skillset</span>
                    <CheckCircle className="w-3.5 h-3.5 text-blue-400" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
