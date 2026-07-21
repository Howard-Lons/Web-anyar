import { EXPERIENCE_LIST } from '../data/profileData';
import { Briefcase, Calendar, MapPin, CheckCircle2, TrendingUp, Layers } from 'lucide-react';

export default function ExperienceView() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-mono">
          Executive Leadership & Practice
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Career Experience & Impact
        </h1>
        <p className="text-base text-zinc-300 font-light">
          Senior practice leading high-performing data science, quantitative analytics, and enterprise AI transformation teams.
        </p>
      </div>

      {/* Timeline Section */}
      <div className="relative border-l border-white/10 ml-4 sm:ml-8 space-y-12 pl-6 sm:pl-10">
        {EXPERIENCE_LIST.map((exp, index) => (
          <div key={exp.id} className="relative group">
            {/* Timeline Node Icon */}
            <div className="absolute -left-[31px] sm:-left-[47px] top-0 w-8 h-8 rounded-full bg-[#0a0a0e] border-2 border-blue-500 flex items-center justify-center font-mono font-bold text-[10px] text-white shadow-[0_0_15px_rgba(37,99,235,0.5)]">
              {exp.logoText}
            </div>

            {/* Experience Card */}
            <div className="glass-card glass-card-hover p-6 sm:p-8 rounded-2xl border border-white/10 space-y-6">
              {/* Header Info */}
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
                <div>
                  <span className="px-2.5 py-0.5 rounded text-[10px] font-mono font-medium bg-blue-500/10 text-blue-300 border border-blue-500/20 uppercase">
                    {exp.type}
                  </span>
                  <h2 className="text-xl font-bold text-white mt-1.5">{exp.role}</h2>
                  <div className="text-sm font-mono text-blue-400 font-medium">{exp.organization}</div>
                </div>

                <div className="space-y-1 text-right sm:text-right font-mono text-xs text-zinc-400">
                  <div className="flex items-center sm:justify-end gap-1.5 text-zinc-200">
                    <Calendar className="w-3.5 h-3.5 text-blue-400" />
                    <span>{exp.period}</span>
                  </div>
                  <div className="flex items-center sm:justify-end gap-1.5 text-zinc-400 text-[11px]">
                    <MapPin className="w-3.5 h-3.5 text-zinc-500" />
                    <span>{exp.location}</span>
                  </div>
                </div>
              </div>

              {/* Responsibilities */}
              <div className="space-y-2">
                <h3 className="text-xs font-mono uppercase text-zinc-400 font-semibold">Core Practice & Mandate</h3>
                <ul className="space-y-2 text-xs text-zinc-300">
                  {exp.responsibilities.map((r, i) => (
                    <li key={i} className="flex items-start gap-2 leading-relaxed">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      <span>{r}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Key Quantifiable Accomplishments */}
              <div className="space-y-2 pt-2">
                <h3 className="text-xs font-mono uppercase text-emerald-400 font-semibold">Quantifiable Achievements</h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {exp.achievements.map((ach, i) => (
                    <div key={i} className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-xs text-emerald-200 leading-snug">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mb-1 inline-block mr-1" />
                      {ach}
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Pills */}
              <div className="pt-2 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-1.5">
                  {exp.technologies.map((tech, i) => (
                    <span key={i} className="px-2.5 py-1 text-[11px] font-mono bg-white/[0.04] text-zinc-300 rounded-lg border border-white/[0.08]">
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="px-3 py-1 rounded-full text-xs font-mono font-semibold bg-gradient-to-r from-blue-600/30 to-purple-600/30 text-white border border-white/20">
                  {exp.highlightMetric}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
