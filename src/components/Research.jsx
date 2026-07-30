import React from 'react';
import { Sun, Wind, Zap, Cpu, Activity, BarChart3, ChevronRight, Layers, FileCode } from 'lucide-react';
import { renewableResearch } from '../data/portfolioData';

export default function Research() {
  return (
    <section id="research" className="py-28 px-4 sm:px-8 bg-[#050816] relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-amber-400">
              05 // Academic & Applied Research
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Renewable Energy <span className="text-gradient">Research</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-xl font-light">
              Pioneering hybrid solar-hydro microgrid intelligence and low-head Archimedes Screw Hydro Turbine energy forecasting.
            </p>
          </div>
        </div>

        {/* Infographic Stats Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {renewableResearch.stats.map((st, idx) => (
            <div key={idx} className="p-6 rounded-[24px] bg-[#0B1220] border border-amber-500/20 shadow-xl space-y-2">
              <div className="text-3xl sm:text-4xl font-bold font-mono text-amber-400">
                {st.value}
              </div>
              <div className="text-sm font-semibold text-white">{st.label}</div>
              <div className="text-xs text-gray-400 font-light">{st.sub}</div>
            </div>
          ))}
        </div>

        {/* Research Topics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {renewableResearch.topics.map((tp, idx) => (
            <div
              key={tp.id}
              className="p-8 rounded-[28px] bg-[#0B1220] border border-white/[0.08] hover:border-amber-500/40 transition-all duration-300 shadow-xl space-y-5 group"
            >
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  {idx === 0 && <Sun className="w-6 h-6" />}
                  {idx === 1 && <Wind className="w-6 h-6" />}
                  {idx === 2 && <Zap className="w-6 h-6" />}
                  {idx === 3 && <Cpu className="w-6 h-6" />}
                </div>

                <span className="text-xs font-mono text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/20">
                  Topic 0{idx + 1}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors">
                  {tp.name}
                </h3>
                <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
                  {tp.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-xs font-mono text-gray-400">
                <span>Model Architecture: Multi-Variable LSTM</span>
                <span className="text-amber-400">Verified</span>
              </div>
            </div>
          ))}
        </div>

        {/* Technical Diagram Infographic Banner */}
        <div className="p-8 sm:p-12 rounded-[32px] bg-gradient-to-br from-[#0B1220] to-[#111827] border border-amber-500/30 shadow-2xl space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-mono text-amber-400 uppercase tracking-widest">
                Technical Diagram & Pipeline
              </span>
              <h3 className="text-2xl font-bold text-white">
                Archimedes Screw & Solar PV Microgrid Topology
              </h3>
            </div>
            <a
              href="#sandbox-energy"
              className="px-5 py-2.5 rounded-full bg-amber-500/20 text-amber-300 hover:bg-amber-500 hover:text-white border border-amber-500/40 text-xs font-mono transition-all flex items-center gap-2"
            >
              <span>Test Live LSTM Simulator</span>
              <ChevronRight className="w-4 h-4" />
            </a>
          </div>

          <div className="p-6 rounded-2xl bg-[#050816] border border-white/10 grid grid-cols-1 md:grid-cols-4 gap-4 text-xs font-mono text-gray-300">
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1">
              <div className="text-amber-400 font-bold">1. Microgrid Generation</div>
              <div className="text-[11px] text-gray-400">Solar PV Arrays (180 kW) + Archimedes Screw (90 kW)</div>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1">
              <div className="text-blue-400 font-bold">2. ESP32 Sensors & Modbus</div>
              <div className="text-[11px] text-gray-400">Water flow meters, voltage/current RS485 telemetry</div>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1">
              <div className="text-emerald-400 font-bold">3. Deep LSTM Model</div>
              <div className="text-[11px] text-gray-400">PyTorch recurrent neural network 48h output predictor</div>
            </div>
            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-1">
              <div className="text-purple-400 font-bold">4. Smart Grid Dispatch</div>
              <div className="text-[11px] text-gray-400">Automated battery storage management & load balancing</div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
