import React from 'react';
import { X, Download, FileText, CheckCircle2, Award, Briefcase, GraduationCap, Cpu, Layers } from 'lucide-react';
import { personalInfo, experiences, stats } from '../data/portfolioData';

export default function ResumeModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const handleDownload = () => {
    // Create a mock blob text file representing the resume for download
    const resumeText = `
ADE RAHMAN - INFORMATICS ENGINEERING STUDENT & INTELLIGENT SYSTEMS DEVELOPER
Email: ${personalInfo.email} | Location: ${personalInfo.location}

OBJECTIVE:
Informatics Engineering student specializing in Artificial Intelligence, Machine Learning, Computer Vision, Embedded Systems, IoT, Software Engineering, and Renewable Energy Research.

SPECIALIZATIONS:
- Artificial Intelligence: TensorFlow, OpenCV, MediaPipe, Face Recognition, YOLO, Deep Learning
- Embedded Systems & IoT: ESP32, Arduino, MQTT, Modbus RTU / RS485, Sensor Instrumentation
- Software Engineering: PHP, Laravel, JavaScript, REST API Design, MySQL, Google AppSheet
- Renewable Energy: Solar PV Arrays, Archimedes Screw Hydro Turbine, LSTM Energy Forecasting

WORK EXPERIENCE:
1. IT Intern - PT Arion Tech Indonesia
   - Developed Inventory Stock Opname System using Google AppSheet.
   - Automated barcode scanning and digitized warehouse audit workflows, reducing audit time by 70%.

2. Tech Entrepreneur & Digital Marketer
   - Built and operated online e-commerce business.
   - Executed TikTok Live selling broadcasts, content creation, and digital marketing strategies.

3. Production Operator
   - Managed industrial equipment operations following strict SOP and QA compliance.

EDUCATION & AFFILIATIONS:
- Informatics Engineering Department
- Renewable Energy & Intelligent Systems Research Group
    `.trim();

    const blob = new Blob([resumeText], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Ade_Rahman_Informatics_Engineering_Resume.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto bg-black/80 backdrop-blur-xl animate-in fade-in duration-200">
      
      <div 
        className="relative w-full max-w-4xl bg-[#0B1220] border border-white/10 rounded-[32px] shadow-2xl overflow-hidden my-8 max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-20 px-6 py-4 bg-[#0B1220]/90 backdrop-blur-md border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-blue-600/20 text-blue-400 flex items-center justify-center">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-white">Ade Rahman - Formal Resume</h3>
              <p className="text-[10px] font-mono text-gray-400">Informatics Engineering Profile</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleDownload}
              className="px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono flex items-center gap-2 transition-all shadow-md shadow-blue-600/30"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download PDF / Text</span>
            </button>
            
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Resume Preview Body */}
        <div className="p-8 sm:p-10 overflow-y-auto space-y-8 font-sans text-gray-300">
          
          {/* Header */}
          <div className="border-b border-white/10 pb-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white">{personalInfo.name}</h1>
              <p className="text-sm text-blue-400 font-mono mt-1">{personalInfo.role}</p>
            </div>
            <div className="text-xs font-mono text-gray-400 space-y-1 text-left sm:text-right">
              <div>Email: {personalInfo.email}</div>
              <div>Location: {personalInfo.location}</div>
              <div>Portfolio: {personalInfo.portfolioUrl}</div>
            </div>
          </div>

          {/* Summary */}
          <div className="space-y-2">
            <h4 className="text-xs font-mono uppercase tracking-widest text-blue-400">Executive Summary</h4>
            <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-light">
              {personalInfo.bio}
            </p>
          </div>

          {/* Technical Skills Summary */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-widest text-blue-400">Technical Expertise Matrix</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-4 rounded-xl bg-[#111827] border border-white/[0.06] space-y-1">
                <div className="font-semibold text-white">AI & Computer Vision</div>
                <div className="text-gray-400">TensorFlow, OpenCV, MediaPipe, Face Recognition, Deep Learning, YOLO</div>
              </div>
              <div className="p-4 rounded-xl bg-[#111827] border border-white/[0.06] space-y-1">
                <div className="font-semibold text-white">Embedded Systems & IoT</div>
                <div className="text-gray-400">ESP32, Arduino, MQTT, Modbus RTU / RS485, Sensor Integration</div>
              </div>
              <div className="p-4 rounded-xl bg-[#111827] border border-white/[0.06] space-y-1">
                <div className="font-semibold text-white">Software Engineering</div>
                <div className="text-gray-400">Laravel, PHP, JavaScript ES6+, REST API, MySQL, Google AppSheet</div>
              </div>
              <div className="p-4 rounded-xl bg-[#111827] border border-white/[0.06] space-y-1">
                <div className="font-semibold text-white">Renewable Energy Research</div>
                <div className="text-gray-400">Solar PV, Archimedes Screw Hydro Turbine, Multi-Variable LSTM</div>
              </div>
            </div>
          </div>

          {/* Work Experience */}
          <div className="space-y-4">
            <h4 className="text-xs font-mono uppercase tracking-widest text-blue-400">Work & Internship Experience</h4>
            <div className="space-y-4">
              {experiences.map((exp, idx) => (
                <div key={idx} className="p-5 rounded-2xl bg-[#111827] border border-white/[0.06] space-y-2">
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-white">{exp.role} - {exp.company}</span>
                    <span className="font-mono text-gray-400">{exp.period}</span>
                  </div>
                  <p className="text-xs text-gray-300 font-light">{exp.description}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
