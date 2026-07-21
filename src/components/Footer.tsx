import { useState, useEffect } from 'react';
import { PageId } from '../types';
import { PROFILE_INFO } from '../data/profileData';
import { ArrowUp, Github, Linkedin, Twitter, Instagram, Globe, Clock, ShieldCheck, FileCode, CheckCircle2 } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageId) => void;
  onOpenSEOModal: () => void;
}

export default function Footer({ onNavigate, onOpenSEOModal }: FooterProps) {
  const [timeString, setTimeString] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTimeString(
        now.toLocaleTimeString('en-US', {
          timeZone: 'America/Los_Angeles',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#030303] border-t border-white/[0.08] pt-16 pb-12 overflow-hidden">
      {/* Background Subtle Gradient Glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-t from-blue-900/10 via-purple-900/5 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/[0.08]">
          {/* Brand Column */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-white/10 border border-white/20 flex items-center justify-center font-mono font-bold text-xs text-white">
                AV
              </div>
              <span className="font-semibold text-base text-white tracking-tight">
                Alexander Vance
              </span>
            </div>
            <p className="text-xs text-zinc-400 max-w-sm leading-relaxed">
              Executive Data Strategist & Quantitative AI Researcher. Specialized in transforming enterprise friction into high-margin data decisions.
            </p>

            {/* Timezone & Location Badge */}
            <div className="pt-2 flex flex-wrap items-center gap-3 text-[11px] font-mono text-zinc-400">
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.08]">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                San Francisco (PST): <span className="text-white font-semibold">{timeString || '12:00 PM'}</span>
              </span>
              <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Available for Board & Advisory
              </span>
            </div>
          </div>

          {/* Quick Pages */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-semibold">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {(['home', 'about', 'projects', 'research', 'experience'] as PageId[]).map((page) => (
                <li key={page}>
                  <button
                    onClick={() => onNavigate(page)}
                    className="text-zinc-400 hover:text-white transition-colors capitalize"
                  >
                    {page}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Specializations */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-semibold">
              Expertise
            </h4>
            <ul className="space-y-2 text-xs">
              {(['skills', 'achievements', 'articles', 'contact'] as PageId[]).map((page) => (
                <li key={page}>
                  <button
                    onClick={() => onNavigate(page)}
                    className="text-zinc-400 hover:text-white transition-colors capitalize"
                  >
                    {page}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Social & Connect */}
          <div className="space-y-3">
            <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-300 font-semibold">
              Executive Network
            </h4>
            <div className="flex flex-col gap-2.5 text-xs">
              <a
                href={PROFILE_INFO.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-zinc-400 hover:text-blue-400 transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5" />
                <span>LinkedIn Profile</span>
              </a>
              <a
                href={PROFILE_INFO.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-zinc-400 hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>GitHub Repositories</span>
              </a>
              <a
                href={PROFILE_INFO.twitter}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-zinc-400 hover:text-cyan-400 transition-colors"
              >
                <Twitter className="w-3.5 h-3.5" />
                <span>Twitter / X</span>
              </a>
              <a
                href={PROFILE_INFO.instagram}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 text-zinc-400 hover:text-purple-400 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-mono text-white/40 uppercase tracking-widest">
          <div className="flex flex-wrap items-center gap-4">
            <span>2026 © Vance Architecture Labs</span>
            <span>•</span>
            <span className="text-[#06B6D4]">LAT: 37.7749° N // LON: 122.4194° W</span>
            <span>•</span>
            <button
              onClick={onOpenSEOModal}
              className="flex items-center gap-1.5 hover:text-white transition-colors"
            >
              <FileCode className="w-3.5 h-3.5 text-[#2563EB]" />
              <span>Sitemap & SEO Index</span>
            </button>
          </div>

          {/* Back to Top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 hover:border-white/20 hover:text-white text-white/60 transition-all text-[10px]"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-[#2563EB]" />
          </button>
        </div>
      </div>
    </footer>
  );
}
