import React, { useState } from 'react';
import { Mail, MapPin, Send, Copy, Check, FileText, Globe, Sparkles } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { personalInfo } from '../data/portfolioData';
import confetti from 'canvas-confetti';

export default function Contact({ onOpenResume }) {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(personalInfo.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 }
    });

    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 4000);
  };

  return (
    <section id="contact" className="py-28 px-4 sm:px-8 bg-[#050816] relative border-t border-white/[0.06]">
      
      {/* Background Soft Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-3">
            <span className="text-xs font-mono uppercase tracking-widest text-blue-400">
              07 // Get In Touch
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold tracking-tight text-white">
              Let's Build Something <span className="text-gradient">Extraordinary</span>
            </h2>
            <p className="text-gray-400 text-sm max-w-xl font-light">
              Open for engineering opportunities, research collaborations, software development, and technical consulting.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Direct Contact Info & Social Cards */}
          <div className="lg:col-span-5 space-y-6">
            
            <div className="p-8 rounded-[32px] bg-[#0B1220] border border-white/[0.08] shadow-2xl space-y-6">
              
              <div className="space-y-2">
                <h3 className="text-xl font-bold text-white">Direct Communication</h3>
                <p className="text-xs text-gray-400 font-light">
                  Feel free to reach out directly via email or connect on LinkedIn and GitHub.
                </p>
              </div>

              {/* Email Copy Card */}
              <div className="p-4 rounded-2xl bg-[#111827] border border-white/10 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/30 flex items-center justify-center text-blue-400 shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="truncate">
                    <div className="text-[10px] font-mono text-gray-400 uppercase">Primary Email</div>
                    <div className="text-xs font-mono text-white truncate font-medium">{personalInfo.email}</div>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-300 hover:text-white border border-white/10 transition-colors shrink-0"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Social Channels List */}
              <div className="space-y-3 pt-2">
                
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl bg-[#111827] border border-white/[0.06] hover:border-blue-500/40 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <GithubIcon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                    <span className="text-xs font-medium text-gray-300 group-hover:text-white">GitHub Profile</span>
                  </div>
                  <span className="text-[10px] font-mono text-gray-500">github.com</span>
                </a>

                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="p-4 rounded-2xl bg-[#111827] border border-white/[0.06] hover:border-blue-500/40 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <LinkedinIcon className="w-5 h-5 text-blue-400 group-hover:text-blue-300 transition-colors" />
                    <span className="text-xs font-medium text-gray-300 group-hover:text-white">LinkedIn Network</span>
                  </div>
                  <span className="text-[10px] font-mono text-gray-500">linkedin.com</span>
                </a>

                <button
                  onClick={onOpenResume}
                  className="w-full p-4 rounded-2xl bg-blue-600/10 border border-blue-500/30 hover:bg-blue-600 hover:text-white text-blue-300 transition-all flex items-center justify-between group"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="w-5 h-5 text-blue-400 group-hover:text-white transition-colors" />
                    <span className="text-xs font-medium">Download Formal Resume PDF</span>
                  </div>
                  <span className="text-[10px] font-mono">PDF File</span>
                </button>

              </div>

              {/* Location Badge */}
              <div className="pt-4 border-t border-white/[0.06] flex items-center gap-2 text-xs font-mono text-gray-400">
                <MapPin className="w-4 h-4 text-rose-400" />
                <span>Base Location: {personalInfo.location} (Remote / Onsite)</span>
              </div>

            </div>

          </div>

          {/* Right Column: Modern Glass Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="p-8 sm:p-10 rounded-[32px] bg-[#0B1220] border border-white/[0.08] shadow-2xl space-y-6"
            >
              <div className="space-y-1 border-b border-white/10 pb-4">
                <h3 className="text-xl font-bold text-white">Send a Direct Message</h3>
                <p className="text-xs text-gray-400 font-light">
                  Fill out the fields below to initiate a conversation with Ade Rahman.
                </p>
              </div>

              {submitted && (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono flex items-center gap-2 animate-in fade-in">
                  <Check className="w-4 h-4" />
                  <span>Thank you! Your message has been dispatched successfully.</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-300 uppercase tracking-wider">Your Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Jenkins"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-[#111827] border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

                {/* Email Address */}
                <div className="space-y-2">
                  <label className="text-xs font-mono text-gray-300 uppercase tracking-wider">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="sarah@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-2xl bg-[#111827] border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                  />
                </div>

              </div>

              {/* Subject */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-300 uppercase tracking-wider">Subject / Purpose</label>
                <input
                  type="text"
                  placeholder="e.g. AI Systems Engineer Role / Research Project"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#111827] border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
                />
              </div>

              {/* Message */}
              <div className="space-y-2">
                <label className="text-xs font-mono text-gray-300 uppercase tracking-wider">Message</label>
                <textarea
                  rows="5"
                  required
                  placeholder="Describe your project, question, or opportunity..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-2xl bg-[#111827] border border-white/10 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full py-4 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs shadow-xl shadow-blue-600/30 hover:shadow-blue-500/50 transition-all flex items-center justify-center gap-2 group"
              >
                <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                <span>Send Message</span>
              </button>

            </form>
          </div>

        </div>

      </div>
    </section>
  );
}
