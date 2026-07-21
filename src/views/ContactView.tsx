import { useState, FormEvent } from 'react';
import { PROFILE_INFO } from '../data/profileData';
import { Mail, Phone, MapPin, Linkedin, Github, Twitter, Instagram, Send, CheckCircle2, Clock, Globe, Copy, Check } from 'lucide-react';

export default function ContactView() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    organization: '',
    engagementType: 'Strategic Consulting',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PROFILE_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-mono">
          Executive Communications
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Initiate Contact
        </h1>
        <p className="text-base text-zinc-300 font-light">
          Available for strategic board advisory, quantitative consulting, and executive leadership engagements.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 items-start">
        {/* Left Column: Direct Info & Availability (2 Cols) */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
            <h2 className="text-xl font-bold text-white tracking-tight">Direct Channels</h2>

            <div className="space-y-4 text-xs font-mono">
              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-2">
                <span className="text-zinc-500 uppercase text-[10px]">Executive Email</span>
                <div className="flex items-center justify-between">
                  <span className="text-white font-medium text-xs sm:text-sm truncate mr-2">{PROFILE_INFO.email}</span>
                  <button
                    onClick={handleCopyEmail}
                    className="p-1.5 rounded bg-white/10 hover:bg-white/20 text-zinc-300 hover:text-white shrink-0"
                    title="Copy Email"
                  >
                    {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08] space-y-1">
                <span className="text-zinc-500 uppercase text-[10px]">Primary Locations</span>
                <div className="text-zinc-200 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-blue-400" />
                  <span>{PROFILE_INFO.location}</span>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20 space-y-1">
                <span className="text-emerald-400 font-semibold uppercase text-[10px]">Current Availability</span>
                <p className="text-zinc-300 font-sans text-xs">
                  Accepting strategic advisory & quantitative algorithm engagements for Q3/Q4 2026.
                </p>
              </div>
            </div>

            {/* Social Network Grid */}
            <div className="pt-2 border-t border-white/10 space-y-3">
              <span className="text-xs font-mono text-zinc-400 uppercase">Executive Networks</span>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <a
                  href={PROFILE_INFO.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.05] text-zinc-300 hover:text-white transition-all"
                >
                  <Linkedin className="w-4 h-4 text-blue-400" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={PROFILE_INFO.github}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.05] text-zinc-300 hover:text-white transition-all"
                >
                  <Github className="w-4 h-4 text-zinc-300" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PROFILE_INFO.twitter}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.05] text-zinc-300 hover:text-white transition-all"
                >
                  <Twitter className="w-4 h-4 text-cyan-400" />
                  <span>Twitter / X</span>
                </a>
                <a
                  href={PROFILE_INFO.instagram}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.05] text-zinc-300 hover:text-white transition-all"
                >
                  <Instagram className="w-4 h-4 text-purple-400" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column: Contact Form (3 Cols) */}
        <div className="lg:col-span-3">
          <div className="glass-card p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
            <div className="border-b border-white/10 pb-4">
              <h2 className="text-xl font-bold text-white tracking-tight">Executive Inquiry Form</h2>
              <p className="text-xs text-zinc-400 font-mono mt-1">
                Direct transmission to Alexander Vance's executive office.
              </p>
            </div>

            {submitted ? (
              <div className="py-12 text-center space-y-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl p-8">
                <div className="p-3 w-fit rounded-full bg-emerald-500/20 text-emerald-400 mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-white">Transmission Confirmed</h3>
                <p className="text-xs text-zinc-300 max-w-md mx-auto leading-relaxed">
                  Thank you, <strong className="text-white">{formData.name}</strong>. Your inquiry regarding <span className="text-blue-300 font-mono">{formData.engagementType}</span> has been logged. You will receive an executive response within 24 business hours.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 rounded-xl bg-white/10 text-xs font-mono text-white hover:bg-white/20 transition-all"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-300">Your Full Name *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Eleanor Vance"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-300">Work Email *</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="eleanor@enterprise.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-300">Organization / Firm</label>
                    <input
                      type="text"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="e.g. Apex Global Capital"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-zinc-300">Engagement Scope</label>
                    <select
                      value={formData.engagementType}
                      onChange={(e) => setFormData({ ...formData, engagementType: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-[#121218] border border-white/10 text-xs text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="Board Advisory">Board Advisory & Governance</option>
                      <option value="Strategic Consulting">Strategic Data Consulting</option>
                      <option value="Quantitative AI Research">Quantitative AI Model Design</option>
                      <option value="Keynote Speaking">Keynote / Executive Briefing</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-zinc-300">Executive Briefing & Project Scope *</label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Outline your strategic objectives, key metrics, timeline, and preliminary requirements..."
                    className="w-full p-4 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500 resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-medium text-xs font-mono flex items-center justify-center gap-2 shadow-lg shadow-blue-600/30 transition-all hover:scale-[1.01]"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
