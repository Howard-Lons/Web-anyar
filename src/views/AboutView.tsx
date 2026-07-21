import { PROFILE_INFO, EDUCATION_LIST, PHILOSOPHY } from '../data/profileData';
import { Target, Compass, Sparkles, BookOpen, ShieldCheck, Heart, Users, Award, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

export default function AboutView() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16">
      {/* Header Section */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-mono">
          Executive Biography
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          About Alexander Vance
        </h1>
        <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-light">
          Bridging the gap between high-dimensional statistical algorithms and C-suite business strategy.
        </p>
      </div>

      {/* Main Intro & Profile Card */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
        {/* Left Column: Portrait & Highlights */}
        <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-6">
          <div className="relative rounded-xl overflow-hidden aspect-square">
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80"
              alt="Alexander Vance"
              className="w-full h-full object-cover filter grayscale contrast-125 hover:grayscale-0 transition-all duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
            <div className="absolute bottom-3 left-3 right-3 text-xs font-mono text-white">
              <span className="font-semibold text-blue-400">Alexander Vance</span>
              <p className="text-[10px] text-zinc-400">San Francisco • New York</p>
            </div>
          </div>

          <div className="space-y-3 text-xs font-mono">
            <div className="flex justify-between p-2.5 rounded-lg bg-white/[0.03]">
              <span className="text-zinc-400">Role:</span>
              <span className="text-white font-semibold">Executive Strategist</span>
            </div>
            <div className="flex justify-between p-2.5 rounded-lg bg-white/[0.03]">
              <span className="text-zinc-400">Experience:</span>
              <span className="text-blue-400 font-semibold">8+ Years Senior Practice</span>
            </div>
            <div className="flex justify-between p-2.5 rounded-lg bg-white/[0.03]">
              <span className="text-zinc-400">Publications:</span>
              <span className="text-purple-400 font-semibold">12 Peer-Reviewed</span>
            </div>
            <div className="flex justify-between p-2.5 rounded-lg bg-white/[0.03]">
              <span className="text-zinc-400">Clearance:</span>
              <span className="text-emerald-400 font-semibold">Verified Executive</span>
            </div>
          </div>
        </div>

        {/* Right Column: Narrative Biography */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-card p-8 rounded-2xl border border-white/10 space-y-4">
            <h2 className="text-xl font-bold text-white tracking-tight">Professional Narrative</h2>
            <div className="space-y-4 text-sm text-zinc-300 leading-relaxed font-sans">
              <p>
                Throughout my career across quantitative hedge funds, Fortune 500 enterprise consulting, and academia, I have witnessed a recurring corporate tragedy: billions of dollars invested in data infrastructure that produces vanity dashboards instead of decisive business outcomes.
              </p>
              <p>
                My practice centers on a single mission: <strong className="text-white">re-architecting how organizations make high-stakes decisions under uncertainty</strong>. By applying rigorous causal machine learning, stochastic dynamic programming, and structural econometrics, I help C-suite leaders replace guesswork with mathematical clarity.
              </p>
              <p>
                Whether optimizing a multi-billion dollar global supply chain during severe port disruptions, or engineering a customer LTV retention engine that salvages millions in subscription ARR, my work combines academic precision with an uncompromising commitment to bottom-line ROI.
              </p>
            </div>
          </div>

          {/* Core Values & Mission Matrix */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-2">
              <div className="p-2 w-fit rounded-lg bg-blue-500/10 text-blue-400">
                <Target className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-white text-base">Mission</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                To equip enterprise leaders with autonomous decision engines that eliminate operational waste and drive sustainable margin growth.
              </p>
            </div>

            <div className="glass-card p-6 rounded-2xl border border-white/10 space-y-2">
              <div className="p-2 w-fit rounded-lg bg-purple-500/10 text-purple-400">
                <Compass className="w-5 h-5" />
              </div>
              <h3 className="font-semibold text-white text-base">Vision</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">
                A corporate ecosystem where every major strategic capital allocation is backed by verified causal inference and real-time stress testing.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Professional Philosophy */}
      <div className="space-y-6">
        <div className="border-b border-white/10 pb-3">
          <div className="text-xs font-mono text-blue-400 uppercase tracking-wider">Principles</div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Professional Philosophy</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PHILOSOPHY.map((item, index) => (
            <div key={index} className="glass-card glass-card-hover p-6 rounded-2xl border border-white/10 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-blue-400 font-semibold">
                <span>0{index + 1}.</span>
                <span>CORE PILLAR</span>
              </div>
              <h3 className="font-semibold text-base text-white">{item.title}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{item.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Education Timeline */}
      <div className="space-y-6">
        <div className="border-b border-white/10 pb-3">
          <div className="text-xs font-mono text-blue-400 uppercase tracking-wider">Academic Foundation</div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Education & Honors</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {EDUCATION_LIST.map((edu, idx) => (
            <div key={idx} className="glass-card p-6 rounded-2xl border border-white/10 space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-blue-300">
                <span className="flex items-center gap-1.5 font-semibold">
                  <BookOpen className="w-4 h-4 text-purple-400" /> {edu.institution}
                </span>
                <span className="px-2 py-0.5 rounded bg-white/[0.05]">{edu.year}</span>
              </div>
              <h3 className="font-semibold text-base text-white">{edu.degree}</h3>
              <p className="text-xs text-zinc-400 leading-relaxed">{edu.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
