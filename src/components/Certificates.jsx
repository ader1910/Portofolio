import React from 'react';
import { Award, ExternalLink, Calendar, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { certificates } from '../data/portfolioData';

export default function Certificates() {
  return (
    <section id="certificates" className="py-28 px-4 sm:px-8 bg-[#0B1220] relative border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto space-y-16">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
              06 // Verified Credentials
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Certifications & <span className="text-gradient">Accomplishments</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-xl font-light">
              Formal credentials and specialized certifications in AI, Machine Learning, Computer Vision, IoT, and Full Stack Development.
            </p>
          </div>
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {certificates.map((cert, idx) => (
            <div
              key={idx}
              className="group p-8 rounded-[28px] bg-[#111827] border border-white/[0.08] hover:border-blue-500/40 hover:shadow-2xl hover:shadow-blue-950/40 transition-all duration-300 flex flex-col justify-between"
            >
              <div className="space-y-6">
                
                {/* Top Bar */}
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400">
                    <Award className="w-5 h-5" />
                  </div>
                  <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    <span>{cert.date}</span>
                  </div>
                </div>

                {/* Title & Issuer */}
                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">
                    {cert.title}
                  </h3>
                  <p className="text-xs font-mono text-blue-400">
                    {cert.issuer}
                  </p>
                </div>

                {/* Image Preview Frame */}
                <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-white/10 bg-[#0B1220]">
                  <img
                    src={cert.image}
                    alt={cert.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111827] via-transparent to-transparent opacity-60" />
                </div>

                {/* Skills Tags */}
                <div className="flex flex-wrap gap-1.5 pt-2">
                  {cert.skills.map((sk, sIdx) => (
                    <span
                      key={sIdx}
                      className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.06] text-[11px] text-gray-300 font-mono"
                    >
                      {sk}
                    </span>
                  ))}
                </div>

              </div>

              {/* Footer Credential Verification */}
              <div className="mt-8 pt-4 border-t border-white/[0.06] flex items-center justify-between">
                <div className="flex items-center gap-1.5 text-xs font-mono text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span>Credential ID: {cert.credentialId}</span>
                </div>

                <a
                  href={cert.verifyUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-white text-xs font-mono border border-white/10 flex items-center gap-1.5 transition-colors"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
