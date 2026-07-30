import React, { useState } from "react";
import {
  ArrowRight,
  FileText,
  Cpu,
  Eye,
  Zap,
  Activity,
  Layers,
  Sun,
  CheckCircle2,
  Sparkles,
  Terminal,
} from "lucide-react";
import { personalInfo, stats } from "../data/portfolioData";

export default function Hero({ onOpenResume }) {
  const [hudMode, setHudMode] = useState("ai"); // 'ai', 'pcb', 'cv', 'energy'
  const [photoType, setPhotoType] = useState("real"); // 'real', 'ai'

  const activePhotoUrl =
    photoType === "real" ? personalInfo.avatarUrl : personalInfo.aiAvatarUrl;

  return (
    <section
      id="home"
      className="relative min-h-screen pt-32 pb-20 px-4 sm:px-8 flex flex-col justify-center bg-grid-pattern overflow-hidden"
    >
      {/* Background Soft Ambient Glows */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[400px] h-[400px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Column - Headline & Storytelling */}
        <div className="lg:col-span-7 space-y-8 z-10">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            <span className="text-xs font-mono tracking-wide text-gray-300 uppercase">
              Informatics Engineering • AI & Embedded Systems
            </span>
          </div>

          {/* Large Headline */}
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl xl:text-7xl font-bold tracking-tight text-white leading-[1.08]">
              Building{" "}
              <span className="text-gradient">Intelligent Systems</span> for
              Real-World Impact.
            </h1>
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl leading-relaxed font-light">
              I'm{" "}
              <strong className="text-white font-semibold">Ade Rahman</strong>,
              an Informatics Engineering student passionate about Artificial
              Intelligence, Machine Learning, Computer Vision, Embedded Systems,
              IoT, Renewable Energy Research, and Software Engineering.
            </p>
            <p className="text-sm sm:text-base text-gray-400 max-w-2xl leading-relaxed font-light">
              I build intelligent software and hardware solutions that solve
              real-world problems through innovation, research, and continuous
              learning.
            </p>
          </div>

          {/* Call to Actions */}
          <div className="flex flex-wrap items-center gap-4 pt-2">
            <a
              href="#projects"
              className="px-7 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white font-medium text-sm transition-all duration-200 shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 flex items-center gap-2 group border border-blue-400/30"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>

            <button
              onClick={onOpenResume}
              className="px-7 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-white font-medium text-sm transition-all duration-200 border border-white/10 hover:border-white/20 backdrop-blur-md flex items-center gap-2 group"
            >
              <FileText className="w-4 h-4 text-blue-400 group-hover:rotate-6 transition-transform" />
              <span>Download Resume</span>
            </button>
          </div>

          {/* Key Stat Cards */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-6 border-t border-white/[0.08]">
            {stats.map((st, idx) => (
              <div
                key={idx}
                className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.06]"
              >
                <div className="text-xl sm:text-2xl font-bold text-white font-mono tracking-tight text-blue-400">
                  {st.value}
                </div>
                <div className="text-xs font-medium text-gray-300 mt-0.5">
                  {st.label}
                </div>
                <div className="text-[10px] text-gray-500 truncate mt-0.5">
                  {st.sub}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column - Premium Portrait & Interactive Engineering HUD */}
        <div className="lg:col-span-5 relative flex flex-col items-center justify-center">
          {/* HUD & Photo Control Switcher */}
          <div className="mb-4 z-20 flex flex-wrap items-center justify-center gap-2">
            {/* Photo Type Switcher */}
            <div className="flex items-center gap-1 p-1 rounded-full bg-[#0B1220]/90 backdrop-blur-xl border border-blue-500/30 shadow-lg">
              <button
                onClick={() => setPhotoType("real")}
                className={`px-3 py-1 rounded-full text-[11px] font-mono transition-all ${
                  photoType === "real"
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                🤖 Studio Render
              </button>
            </div>

            {/* HUD Mode Switcher */}
            <div className="flex items-center gap-1 p-1 rounded-full bg-[#0B1220]/90 backdrop-blur-xl border border-white/10 shadow-lg">
              <button
                onClick={() => setHudMode("ai")}
                className={`px-3 py-1 rounded-full text-[11px] font-mono transition-all flex items-center gap-1.5 ${
                  hudMode === "ai"
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Cpu className="w-3 h-3" /> AI HUD
              </button>
              <button
                onClick={() => setHudMode("pcb")}
                className={`px-3 py-1 rounded-full text-[11px] font-mono transition-all flex items-center gap-1.5 ${
                  hudMode === "pcb"
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Layers className="w-3 h-3" /> ESP32 PCB
              </button>
              <button
                onClick={() => setHudMode("cv")}
                className={`px-3 py-1 rounded-full text-[11px] font-mono transition-all flex items-center gap-1.5 ${
                  hudMode === "cv"
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Eye className="w-3 h-3" /> CV Mesh
              </button>
              <button
                onClick={() => setHudMode("energy")}
                className={`px-3 py-1 rounded-full text-[11px] font-mono transition-all flex items-center gap-1.5 ${
                  hudMode === "energy"
                    ? "bg-blue-600 text-white shadow-md"
                    : "text-gray-400 hover:text-white"
                }`}
              >
                <Sun className="w-3 h-3" /> Energy
              </button>
            </div>
          </div>

          {/* Main Portrait Frame with Glass Glow */}
          <div className="relative w-full max-w-md aspect-[4/5] rounded-[28px] p-2 bg-gradient-to-b from-blue-500/20 via-white/[0.05] to-transparent border border-white/10 shadow-2xl shadow-blue-950/50 overflow-hidden group">
            {/* Portrait Image */}
            <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-[#0B1220]">
              <img
                src={activePhotoUrl}
                alt={personalInfo.name}
                className="w-full h-full object-cover object-center filter saturate-[1.05] contrast-[1.02] transition-all duration-700 group-hover:scale-105"
              />

              {/* Dynamic Interactive Overlay Graphic (Canvas / SVG HUD) */}
              <div className="absolute inset-0 pointer-events-none flex flex-col justify-between p-4">
                {/* Top HUD Status */}
                <div className="flex items-center justify-between">
                  <div className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-blue-500/30 text-[10px] font-mono text-blue-400 flex items-center gap-1.5">
                    <Terminal className="w-3 h-3 text-blue-400" />
                    <span>SYSTEM_STATUS: ONLINE</span>
                  </div>
                  <div className="px-2.5 py-1 rounded-md bg-black/60 backdrop-blur-md border border-white/10 text-[10px] font-mono text-gray-300">
                    60.0 FPS
                  </div>
                </div>

                {/* HUD Mode Specific Visual Graphics */}
                {hudMode === "ai" && (
                  <div className="space-y-2 my-auto">
                    <svg
                      className="w-full h-40 opacity-75"
                      viewBox="0 0 300 150"
                    >
                      {/* Neural Network Nodes */}
                      <circle
                        cx="40"
                        cy="40"
                        r="4"
                        fill="#3B82F6"
                        className="animate-ping"
                      />
                      <circle cx="40" cy="40" r="6" fill="#3B82F6" />
                      <circle cx="40" cy="100" r="6" fill="#3B82F6" />
                      <circle cx="150" cy="30" r="6" fill="#60A5FA" />
                      <circle cx="150" cy="75" r="6" fill="#60A5FA" />
                      <circle cx="150" cy="120" r="6" fill="#60A5FA" />
                      <circle cx="260" cy="75" r="7" fill="#3B82F6" />
                      {/* Synapse Lines */}
                      <line
                        x1="40"
                        y1="40"
                        x2="150"
                        y2="30"
                        stroke="rgba(59,130,246,0.5)"
                        strokeWidth="1.5"
                        strokeDasharray="3 3"
                      />
                      <line
                        x1="40"
                        y1="40"
                        x2="150"
                        y2="75"
                        stroke="rgba(59,130,246,0.5)"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="40"
                        y1="100"
                        x2="150"
                        y2="75"
                        stroke="rgba(59,130,246,0.5)"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="40"
                        y1="100"
                        x2="150"
                        y2="120"
                        stroke="rgba(59,130,246,0.5)"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="150"
                        y1="30"
                        x2="260"
                        y2="75"
                        stroke="rgba(96,165,250,0.6)"
                        strokeWidth="2"
                      />
                      <line
                        x1="150"
                        y1="75"
                        x2="260"
                        y2="75"
                        stroke="rgba(96,165,250,0.6)"
                        strokeWidth="2"
                      />
                      <line
                        x1="150"
                        y1="120"
                        x2="260"
                        y2="75"
                        stroke="rgba(96,165,250,0.6)"
                        strokeWidth="2"
                      />
                    </svg>
                    <div className="px-3 py-1.5 rounded-lg bg-black/75 backdrop-blur-md border border-blue-500/40 text-[10px] font-mono text-blue-300 text-center">
                      TensorFlow & Deep Metric Embedding Matrix
                    </div>
                  </div>
                )}

                {hudMode === "pcb" && (
                  <div className="space-y-2 my-auto">
                    <div className="p-3 rounded-xl bg-black/80 backdrop-blur-md border border-emerald-500/30 text-xs font-mono text-emerald-400 space-y-1">
                      <div className="flex justify-between border-b border-emerald-500/20 pb-1">
                        <span>[ESP32_WROOM_32]</span>
                        <span>COMM: MODBUS_RTU</span>
                      </div>
                      <div className="text-[10px] text-gray-300">
                        • Baudrate: 9600 bps | Parity: None
                      </div>
                      <div className="text-[10px] text-gray-300">
                        • Voltage: 231.5V | Current: 14.8A
                      </div>
                      <div className="text-[10px] text-emerald-300">
                        • MQTT Topic: esp32/energy/telemetry (ACK)
                      </div>
                    </div>
                  </div>
                )}

                {hudMode === "cv" && (
                  <div className="relative h-44 my-auto flex flex-col justify-center items-center">
                    <div className="w-36 h-36 border-2 border-dashed border-cyan-400/60 rounded-xl relative flex items-center justify-center animate-pulse">
                      <div className="absolute top-1 left-1 text-[9px] font-mono text-cyan-300 bg-black/70 px-1 rounded">
                        FACE_VERIFIED 99.8%
                      </div>
                      <div className="w-full h-full grid grid-cols-3 grid-rows-3 p-2 gap-2 opacity-50">
                        {Array.from({ length: 9 }).map((_, i) => (
                          <div
                            key={i}
                            className="w-1.5 h-1.5 rounded-full bg-cyan-400 mx-auto my-auto"
                          ></div>
                        ))}
                      </div>
                    </div>
                    <span className="mt-2 text-[10px] font-mono text-cyan-300 bg-black/70 px-2 py-0.5 rounded border border-cyan-500/30">
                      MediaPipe 21 Hand Landmarks Active
                    </span>
                  </div>
                )}

                {hudMode === "energy" && (
                  <div className="space-y-2 my-auto">
                    <div className="p-3 rounded-xl bg-black/80 backdrop-blur-md border border-amber-500/30 text-xs font-mono space-y-1.5">
                      <div className="flex justify-between text-amber-400 font-bold text-[11px]">
                        <span>SOLAR PV + ARCHIMEDES HYDRO</span>
                        <span>LSTM PRED</span>
                      </div>
                      <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
                        <div className="bg-amber-400 h-full w-[88%]"></div>
                      </div>
                      <div className="flex justify-between text-[10px] text-gray-300">
                        <span>Solar Output: 168.4 kW</span>
                        <span>Hydro Screw: 92.1 kW</span>
                      </div>
                      <div className="text-[10px] text-amber-300 font-semibold">
                        • Combined Efficiency: 94.8% (Target Met)
                      </div>
                    </div>
                  </div>
                )}

                {/* Bottom HUD Widget */}
                <div className="p-3 rounded-xl bg-black/70 backdrop-blur-md border border-white/10 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-2">
                    <Activity className="w-4 h-4 text-blue-400 animate-pulse" />
                    <span className="text-white font-medium text-[11px]">
                      Ade Rahman
                    </span>
                  </div>
                  <span className="text-[10px] text-gray-400">
                    Informatics Eng '26
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Floating Pill Badges */}
          <div className="absolute -bottom-4 -left-4 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#0B1220]/90 backdrop-blur-xl border border-white/10 shadow-xl text-xs font-medium text-white">
            <Zap className="w-4 h-4 text-amber-400" />
            <span>Renewable Energy LSTM Research</span>
          </div>

          <div className="absolute top-12 -right-4 hidden sm:flex items-center gap-2 px-3.5 py-2 rounded-2xl bg-[#0B1220]/90 backdrop-blur-xl border border-white/10 shadow-xl text-xs font-medium text-white">
            <Cpu className="w-4 h-4 text-blue-400" />
            <span>ESP32 & Modbus IoT Master</span>
          </div>
        </div>
      </div>
    </section>
  );
}
