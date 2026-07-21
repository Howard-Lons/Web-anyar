import { useState } from 'react';
import { PROFILE_INFO, EXPERIENCE_LIST, EDUCATION_LIST, RESEARCH_PAPERS, SKILL_CATEGORIES } from '../data/profileData';
import { Download, X, Copy, Check, Printer, FileText, Mail, MapPin, Globe, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CVModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CVModal({ isOpen, onClose }: CVModalProps) {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleCopyText = () => {
    const cvText = `
ALEXANDER VANCE
${PROFILE_INFO.title}
${PROFILE_INFO.email} | ${PROFILE_INFO.location}

EXECUTIVE SUMMARY
${PROFILE_INFO.bio}

EXPERIENCE
${EXPERIENCE_LIST.map(
  (e) => `
${e.role} — ${e.organization} (${e.period})
Location: ${e.location}
Responsibilities:
${e.responsibilities.map((r) => `- ${r}`).join('\n')}
Achievements:
${e.achievements.map((a) => `- ${a}`).join('\n')}
`
).join('\n')}

EDUCATION
${EDUCATION_LIST.map((ed) => `${ed.degree} - ${ed.institution} (${ed.year})\n${ed.focus}`).join('\n\n')}

RESEARCH & PUBLICATIONS
${RESEARCH_PAPERS.map((r) => `${r.title} (${r.year}) - ${r.journalOrConference}\nDOI: ${r.doi}`).join('\n\n')}
`;
    navigator.clipboard.writeText(cvText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-4xl max-h-[90vh] bg-[#0c0c0f] border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
        >
          {/* Header Controls */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-400" />
              <span className="font-semibold text-sm text-white">Alexander Vance — Executive CV Document</span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={handleCopyText}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.05] border border-white/10 hover:border-white/20 text-xs font-mono text-zinc-300 hover:text-white transition-all"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy Text'}</span>
              </button>

              <button
                onClick={handlePrint}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-medium text-white shadow-lg shadow-blue-600/30 transition-all"
              >
                <Printer className="w-3.5 h-3.5" />
                <span>Print / Save PDF</span>
              </button>

              <button
                onClick={onClose}
                className="p-1.5 rounded-lg text-zinc-400 hover:text-white bg-white/[0.05]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* CV Content Area */}
          <div className="p-8 overflow-y-auto space-y-8 text-zinc-200 text-xs leading-relaxed font-sans">
            {/* CV Header */}
            <div className="border-b border-white/10 pb-6 flex flex-col md:flex-row md:items-end justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-white tracking-tight">{PROFILE_INFO.name}</h1>
                <p className="text-blue-400 font-mono text-sm font-medium mt-1">{PROFILE_INFO.title}</p>
                <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-400 font-mono mt-3">
                  <span className="flex items-center gap-1">
                    <Mail className="w-3.5 h-3.5 text-zinc-500" /> {PROFILE_INFO.email}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" /> {PROFILE_INFO.location}
                  </span>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-white/[0.03] border border-white/10 text-[11px] font-mono text-zinc-400">
                <span className="text-emerald-400 font-semibold">✓ Executive Clearance</span>
                <p className="mt-1">Available for Board Advisory & Leadership Roles</p>
              </div>
            </div>

            {/* Executive Bio */}
            <div>
              <h2 className="text-xs font-mono uppercase tracking-widest text-blue-400 font-semibold mb-2">
                Executive Profile
              </h2>
              <p className="text-zinc-300 leading-relaxed bg-white/[0.02] p-4 rounded-xl border border-white/[0.05]">
                {PROFILE_INFO.bio}
              </p>
            </div>

            {/* Key Accomplishments Metrics */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {PROFILE_INFO.metricsSummary.map((m, i) => (
                <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                  <div className="text-lg font-bold font-mono text-white">{m.value}</div>
                  <div className="text-[11px] font-medium text-zinc-300">{m.label}</div>
                  <div className="text-[10px] text-zinc-500">{m.sub}</div>
                </div>
              ))}
            </div>

            {/* Career Experience */}
            <div className="space-y-4">
              <h2 className="text-xs font-mono uppercase tracking-widest text-blue-400 font-semibold">
                Career Experience
              </h2>
              <div className="space-y-6">
                {EXPERIENCE_LIST.map((e) => (
                  <div key={e.id} className="border-l-2 border-blue-500/30 pl-4 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-semibold text-sm text-white">{e.role}</h3>
                      <span className="text-xs font-mono text-zinc-400 bg-white/[0.05] px-2 py-0.5 rounded">
                        {e.period}
                      </span>
                    </div>
                    <div className="text-xs font-mono text-blue-300">
                      {e.organization} • {e.location}
                    </div>

                    <ul className="list-disc list-inside space-y-1 text-zinc-300">
                      {e.responsibilities.map((r, idx) => (
                        <li key={idx}>{r}</li>
                      ))}
                    </ul>

                    <div className="pt-1 flex flex-wrap gap-1.5">
                      {e.technologies.map((t, idx) => (
                        <span key={idx} className="px-2 py-0.5 text-[10px] font-mono bg-white/[0.05] text-zinc-400 rounded">
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Education & Publications */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h2 className="text-xs font-mono uppercase tracking-widest text-blue-400 font-semibold">
                  Education
                </h2>
                {EDUCATION_LIST.map((ed, i) => (
                  <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                    <div className="font-semibold text-white">{ed.degree}</div>
                    <div className="text-xs font-mono text-blue-300">{ed.institution} ({ed.year})</div>
                    <p className="text-[11px] text-zinc-400 mt-1">{ed.focus}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3">
                <h2 className="text-xs font-mono uppercase tracking-widest text-blue-400 font-semibold">
                  Selected Publications
                </h2>
                {RESEARCH_PAPERS.slice(0, 2).map((r) => (
                  <div key={r.id} className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.05]">
                    <div className="font-semibold text-white">{r.title}</div>
                    <div className="text-xs font-mono text-blue-300">{r.journalOrConference} ({r.year})</div>
                    <p className="text-[10px] font-mono text-zinc-400 mt-1">DOI: {r.doi}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
