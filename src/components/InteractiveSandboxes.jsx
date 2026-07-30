import React, { useState, useEffect, useRef } from 'react';
import { Sun, Wind, Activity, Zap, Eye, Cpu, Sliders, Play, RotateCcw, CheckCircle2 } from 'lucide-react';

export default function InteractiveSandboxes() {
  // Simulator State 1: Energy
  const [solarIrradiance, setSolarIrradiance] = useState(850); // W/m2
  const [waterFlow, setWaterFlow] = useState(1.8); // m3/s
  const [screwAngle, setScrewAngle] = useState(30); // degrees
  const [isSimulating, setIsSimulating] = useState(true);

  // Calculations
  const solarOutput = Math.round((solarIrradiance / 1000) * 180 * 0.92 * 10) / 10;
  const hydroOutput = Math.round(waterFlow * 9.81 * 2.5 * 0.84 * (Math.sin(screwAngle * Math.PI / 180) / 0.5) * 10) / 10;
  const totalPower = Math.round((solarOutput + hydroOutput) * 10) / 10;
  const lstmAccuracy = 94.8;

  // Simulator State 2: Computer Vision Interactive Canvas
  const [cvMode, setCvMode] = useState('hand'); // 'hand', 'face', 'audio'
  const canvasRef = useRef(null);
  const [mousePos, setMousePos] = useState({ x: 200, y: 150 });
  const [fps, setFps] = useState(60);

  const handleMouseMove = (e) => {
    if (!canvasRef.current) return;
    const rect = canvasRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top
    });
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      if (cvMode === 'hand') {
        // Draw 21 MediaPipe Hand Landmark mockup around cursor
        const cx = mousePos.x;
        const cy = mousePos.y;

        // Wrist
        const wrist = { x: cx, y: cy + 40 };
        ctx.fillStyle = '#3B82F6';
        ctx.beginPath();
        ctx.arc(wrist.x, wrist.y, 6, 0, 2 * Math.PI);
        ctx.fill();

        // Finger nodes
        const fingers = [
          [{ x: cx - 35, y: cy + 10 }, { x: cx - 45, y: cy - 15 }, { x: cx - 50, y: cy - 35 }], // Thumb
          [{ x: cx - 20, y: cy - 10 }, { x: cx - 25, y: cy - 40 }, { x: cx - 28, y: cy - 65 }], // Index
          [{ x: cx, y: cy - 15 }, { x: cx, y: cy - 45 }, { x: cx, y: cy - 75 }],             // Middle
          [{ x: cx + 18, y: cy - 10 }, { x: cx + 22, y: cy - 40 }, { x: cx + 25, y: cy - 60 }], // Ring
          [{ x: cx + 32, y: cy + 5 }, { x: cx + 38, y: cy - 20 }, { x: cx + 42, y: cy - 45 }]   // Pinky
        ];

        // Draw connections
        ctx.strokeStyle = 'rgba(59, 130, 246, 0.6)';
        ctx.lineWidth = 2;

        fingers.forEach((finger) => {
          ctx.beginPath();
          ctx.moveTo(wrist.x, wrist.y);
          ctx.lineTo(finger[0].x, finger[0].y);
          ctx.lineTo(finger[1].x, finger[1].y);
          ctx.lineTo(finger[2].x, finger[2].y);
          ctx.stroke();

          finger.forEach((pt) => {
            ctx.fillStyle = '#60A5FA';
            ctx.beginPath();
            ctx.arc(pt.x, pt.y, 4, 0, 2 * Math.PI);
            ctx.fill();
          });
        });

        // Index pointer cursor glow
        ctx.strokeStyle = '#00F0FF';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(fingers[1][2].x, fingers[1][2].y, 10, 0, 2 * Math.PI);
        ctx.stroke();

      } else if (cvMode === 'face') {
        const cx = mousePos.x;
        const cy = mousePos.y;

        // Draw facial bounding box
        ctx.strokeStyle = '#10B981';
        ctx.lineWidth = 2;
        ctx.strokeRect(cx - 60, cy - 70, 120, 140);

        ctx.fillStyle = 'rgba(16, 185, 129, 0.15)';
        ctx.fillRect(cx - 60, cy - 70, 120, 140);

        // Text label
        ctx.fillStyle = '#10B981';
        ctx.font = '10px monospace';
        ctx.fillText('ADE RAHMAN (VERIFIED 99.8%)', cx - 55, cy - 75);

        // Facial landmarks grid
        for (let i = -40; i <= 40; i += 20) {
          for (let j = -40; j <= 40; j += 20) {
            ctx.fillStyle = '#34D399';
            ctx.beginPath();
            ctx.arc(cx + i, cy + j, 2, 0, 2 * Math.PI);
            ctx.fill();
          }
        }
      } else {
        // Audio wave mode
        const time = Date.now() * 0.005;
        ctx.strokeStyle = '#F59E0B';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let x = 0; x < canvas.width; x += 4) {
          const y = canvas.height / 2 + Math.sin(x * 0.03 + time) * 30 * Math.sin(x * 0.01);
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [cvMode, mousePos]);

  return (
    <div className="space-y-16 py-12">
      
      {/* Sandbox 1: Renewable Energy LSTM Simulator */}
      <div id="sandbox-energy" className="p-8 sm:p-12 rounded-[32px] bg-[#0B1220] border border-white/[0.08] shadow-2xl space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full text-[10px] font-mono bg-amber-500/10 text-amber-400 border border-amber-500/30">
              Interactive Hardware & AI Simulator 01
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Hybrid Renewable Energy & Hydro Screw Predictor
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsSimulating(!isSimulating)}
              className="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono flex items-center gap-2 transition-all shadow-md shadow-blue-600/20"
            >
              <Play className="w-3.5 h-3.5" />
              <span>{isSimulating ? 'Live Sampling Active' : 'Paused'}</span>
            </button>
          </div>
        </div>

        {/* Controls & Metrics Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Sliders Control Panel */}
          <div className="lg:col-span-5 space-y-6 p-6 rounded-2xl bg-[#111827] border border-white/[0.06]">
            <h4 className="text-xs font-mono uppercase tracking-widest text-gray-400 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-amber-400" />
              Telemetry Input Parameters
            </h4>

            {/* Slider 1: Solar Irradiance */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-gray-300">Solar Irradiance ($W/m^2$)</span>
                <span className="text-amber-400 font-bold">{solarIrradiance} W/m²</span>
              </div>
              <input
                type="range"
                min="0"
                max="1200"
                value={solarIrradiance}
                onChange={(e) => setSolarIrradiance(Number(e.target.value))}
                className="w-full accent-amber-400 bg-gray-800 rounded-lg h-2"
              />
            </div>

            {/* Slider 2: Archimedes Water Flow */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-gray-300">Water Flow Rate ($m^3/s$)</span>
                <span className="text-blue-400 font-bold">{waterFlow} m³/s</span>
              </div>
              <input
                type="range"
                min="0.5"
                max="4.0"
                step="0.1"
                value={waterFlow}
                onChange={(e) => setWaterFlow(Number(e.target.value))}
                className="w-full accent-blue-400 bg-gray-800 rounded-lg h-2"
              />
            </div>

            {/* Slider 3: Screw Inclination Angle */}
            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-gray-300">Archimedes Screw Angle ($^\circ$)</span>
                <span className="text-emerald-400 font-bold">{screwAngle}°</span>
              </div>
              <input
                type="range"
                min="20"
                max="40"
                value={screwAngle}
                onChange={(e) => setScrewAngle(Number(e.target.value))}
                className="w-full accent-emerald-400 bg-gray-800 rounded-lg h-2"
              />
            </div>
          </div>

          {/* Real-Time Live Telemetry Output */}
          <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-3 gap-4">
            
            <div className="p-5 rounded-2xl bg-[#111827] border border-amber-500/30 space-y-1">
              <div className="text-[11px] font-mono text-gray-400 flex items-center gap-1.5">
                <Sun className="w-3.5 h-3.5 text-amber-400" /> Solar PV Output
              </div>
              <div className="text-2xl font-bold font-mono text-white text-amber-400">
                {solarOutput} <span className="text-xs text-gray-400">kW</span>
              </div>
              <div className="text-[10px] text-gray-500 font-mono">Panel Eff: 92%</div>
            </div>

            <div className="p-5 rounded-2xl bg-[#111827] border border-blue-500/30 space-y-1">
              <div className="text-[11px] font-mono text-gray-400 flex items-center gap-1.5">
                <Wind className="w-3.5 h-3.5 text-blue-400" /> Hydro Screw Power
              </div>
              <div className="text-2xl font-bold font-mono text-white text-blue-400">
                {hydroOutput} <span className="text-xs text-gray-400">kW</span>
              </div>
              <div className="text-[10px] text-gray-500 font-mono">Head: 2.5m Low-Head</div>
            </div>

            <div className="col-span-2 sm:col-span-1 p-5 rounded-2xl bg-[#111827] border border-emerald-500/30 space-y-1">
              <div className="text-[11px] font-mono text-gray-400 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-emerald-400" /> Combined Total
              </div>
              <div className="text-2xl font-bold font-mono text-white text-emerald-400">
                {totalPower} <span className="text-xs text-gray-400">kW</span>
              </div>
              <div className="text-[10px] text-gray-500 font-mono">LSTM Acc: 94.8%</div>
            </div>

          </div>

        </div>

      </div>

      {/* Sandbox 2: Computer Vision Gesture Interactive Canvas */}
      <div id="sandbox-cv" className="p-8 sm:p-12 rounded-[32px] bg-[#0B1220] border border-white/[0.08] shadow-2xl space-y-8">
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
          <div className="space-y-1">
            <span className="px-3 py-1 rounded-full text-[10px] font-mono bg-blue-500/10 text-blue-400 border border-blue-500/30">
              Interactive Computer Vision Canvas 02
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              MediaPipe & OpenCV Vision Landmark Detector
            </h3>
          </div>

          {/* Mode Switcher */}
          <div className="flex items-center gap-2 bg-[#111827] p-1 rounded-full border border-white/10">
            <button
              onClick={() => setCvMode('hand')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                cvMode === 'hand' ? 'bg-blue-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              21 Hand Landmarks
            </button>
            <button
              onClick={() => setCvMode('face')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                cvMode === 'face' ? 'bg-emerald-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Face Recognition Mesh
            </button>
            <button
              onClick={() => setCvMode('audio')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all ${
                cvMode === 'audio' ? 'bg-amber-600 text-white' : 'text-gray-400 hover:text-white'
              }`}
            >
              Voice Audio Waveform
            </button>
          </div>
        </div>

        {/* Interactive Canvas Area */}
        <div className="relative w-full h-[320px] rounded-2xl bg-[#050816] border border-white/10 overflow-hidden cursor-crosshair group flex items-center justify-center">
          
          <canvas
            ref={canvasRef}
            width={700}
            height={320}
            onMouseMove={handleMouseMove}
            className="w-full h-full"
          />

          {/* Helper Instruction Overlay */}
          <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-white/10 text-[11px] font-mono text-gray-300 pointer-events-none">
            [HOVER MOUSE INSIDE CANVAS TO TEST LIVE TRACKING]
          </div>

          <div className="absolute bottom-4 right-4 px-3 py-1.5 rounded-lg bg-black/70 backdrop-blur-md border border-blue-500/30 text-[11px] font-mono text-blue-400 pointer-events-none">
            LATENCY: 12ms | FPS: 60.0
          </div>

        </div>

      </div>

    </div>
  );
}
