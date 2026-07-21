import { ACHIEVEMENTS } from '../data/profileData';
import { Award, Trophy, ShieldCheck, ExternalLink, Sparkles, Medal, CheckCircle2 } from 'lucide-react';

export default function AchievementsView() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-mono">
          Honors & Verified Credentials
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Achievements & Recognition
        </h1>
        <p className="text-base text-zinc-300 font-light">
          Global hackathon victories, academic fellowships, keynote invitations, and professional certifications.
        </p>
      </div>

      {/* Grid of Achievements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {ACHIEVEMENTS.map((item) => (
          <div
            key={item.id}
            className="glass-card glass-card-hover p-8 rounded-2xl border border-white/10 space-y-5 flex flex-col justify-between relative overflow-hidden group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/20 font-medium">
                  {item.category}
                </span>
                <span className="text-zinc-500">{item.year}</span>
              </div>

              <h2 className="text-xl font-bold text-white group-hover:text-amber-300 transition-colors">
                {item.title}
              </h2>

              <div className="text-xs font-mono text-blue-400 font-medium">
                {item.organization}
              </div>

              <p className="text-xs text-zinc-300 leading-relaxed font-sans">
                {item.description}
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono">
              <div className="flex items-center gap-1.5 text-emerald-400 font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>{item.impact}</span>
              </div>

              {item.credentialUrl && (
                <a
                  href={item.credentialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-1 text-zinc-400 hover:text-white transition-colors"
                >
                  <span>Verify</span>
                  <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
