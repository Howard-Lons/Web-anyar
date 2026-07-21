import { PageId } from '../types';
import { PROFILE_INFO, PROJECTS } from '../data/profileData';
import DecisionRoiCalculator from '../components/DecisionRoiCalculator';
import { ArrowRight, FileText, Mail, ChevronDown, Sparkles, TrendingUp, ShieldCheck, Database, Award, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  onOpenCVModal: () => void;
}

export default function HomeView({ onNavigate, onOpenCVModal }: HomeViewProps) {
  return (
    <div className="space-y-24 pb-16">
      {/* Hero Section */}
      <section className="relative min-h-[85vh] flex flex-col justify-center items-center text-center pt-20 pb-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#2563EB]/10 border border-[#2563EB]/20 text-[#2563EB] text-[10px] font-bold uppercase tracking-wider mb-6 w-fit"
        >
          Principal Data Architect & Business Strategist
        </motion.div>

        {/* Main Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="max-w-5xl space-y-4"
        >
          <h1 className="text-5xl sm:text-7xl md:text-8xl font-bold tracking-tight leading-[0.88] text-white">
            Engineering <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-white/80 to-white/40">
              Strategic Growth.
            </span>
          </h1>

          <p className="max-w-2xl text-base sm:text-lg text-white/50 leading-relaxed font-light mx-auto pt-2">
            Transforming complex business friction into seamless, high-performance digital ecosystems. Specializing in <span className="text-white font-medium">Data-Driven Decisions</span> and <span className="text-white font-medium">Enterprise Systems</span>.
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-4 mt-8"
        >
          <button
            onClick={() => onNavigate('projects')}
            className="px-8 py-4 bg-white text-black text-sm font-semibold rounded-full hover:bg-white/90 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center gap-2"
          >
            <span>View Portfolio</span>
            <ArrowRight className="w-4 h-4" />
          </button>

          <button
            onClick={onOpenCVModal}
            className="px-8 py-4 bg-white/5 border border-white/10 text-white text-sm font-semibold rounded-full hover:bg-white/10 transition-all flex items-center gap-2"
          >
            <FileText className="w-4 h-4 text-white/70" />
            <span>Download CV</span>
          </button>

          <button
            onClick={() => onNavigate('contact')}
            className="px-6 py-4 text-sm font-medium text-white/60 hover:text-white transition-colors flex items-center gap-2"
          >
            <Mail className="w-4 h-4 text-[#7C3AED]" />
            <span>Contact Direct</span>
          </button>
        </motion.div>
      </section>

      {/* Sleek Feature Cards / Metrics Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 backdrop-blur-sm group hover:border-white/20 transition-all">
            <div className="text-[#2563EB] text-[10px] font-bold uppercase tracking-widest mb-2">Portfolio Focus</div>
            <div className="text-lg font-medium text-white mb-1">Predictive Analytics</div>
            <div className="text-xs text-white/40 line-clamp-2 leading-relaxed italic">Proprietary engines for fintech scalability and risk modeling.</div>
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 backdrop-blur-sm group hover:border-white/20 transition-all">
            <div className="text-[#7C3AED] text-[10px] font-bold uppercase tracking-widest mb-2">Active Research</div>
            <div className="text-lg font-medium text-white mb-1">Causal Inference</div>
            <div className="text-xs text-white/40 line-clamp-2 leading-relaxed italic">Estimating heterogeneous treatment effects in distributed time-series.</div>
          </div>

          <div className="bg-white/[0.03] border border-white/10 rounded-2xl p-6 backdrop-blur-sm group hover:border-white/20 transition-all">
            <div className="text-[#06B6D4] text-[10px] font-bold uppercase tracking-widest mb-2">Systems & Architecture</div>
            <div className="text-lg font-medium text-white mb-1">Enterprise AI Pipelines</div>
            <div className="text-xs text-white/40 line-clamp-2 leading-relaxed italic">High-throughput ClickHouse and Snowflake analytical data platforms.</div>
          </div>

          <div className="bg-white/5 border border-white/20 rounded-2xl p-6 flex flex-col justify-center items-center text-center">
            <div className="text-3xl font-bold text-white">12+ Years</div>
            <div className="text-[10px] uppercase tracking-[0.2em] text-white/40 mt-1">Cross-Industry Practice</div>
            <div
              onClick={() => onNavigate('contact')}
              className="mt-3 text-[11px] font-semibold text-white underline underline-offset-4 cursor-pointer hover:text-[#2563EB] transition-colors"
            >
              Contact Direct →
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Decision ROI Estimator Widget */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <DecisionRoiCalculator />
      </section>

      {/* Featured Projects Highlight */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <div className="text-xs font-mono text-blue-400 uppercase tracking-widest">Case Studies</div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight mt-1">
              Featured Case Studies
            </h2>
          </div>
          <button
            onClick={() => onNavigate('projects')}
            className="flex items-center gap-1.5 text-xs font-mono text-zinc-400 hover:text-white transition-colors"
          >
            <span>View All Projects</span>
            <ArrowRight className="w-3.5 h-3.5 text-blue-400" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {PROJECTS.filter((p) => p.featured).slice(0, 3).map((project) => (
            <div
              key={project.id}
              onClick={() => onNavigate('projects')}
              className="glass-card glass-card-hover rounded-2xl border border-white/10 overflow-hidden cursor-pointer flex flex-col justify-between group"
            >
              <div>
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={project.coverImage}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-full text-[10px] font-mono font-medium bg-black/70 text-blue-300 backdrop-blur-md border border-white/10">
                    {project.category}
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="font-semibold text-lg text-white group-hover:text-blue-400 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-zinc-400 line-clamp-2 leading-relaxed">
                    {project.shortDescription}
                  </p>
                </div>
              </div>

              <div className="p-5 pt-0 space-y-3 border-t border-white/[0.05] mt-2">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-300">
                  <span className="text-[10px] uppercase text-zinc-400 block">Impact:</span>
                  {project.businessImpact}
                </div>

                <div className="flex items-center justify-between text-xs font-mono text-zinc-400 group-hover:text-white">
                  <span>Explore Architecture</span>
                  <ArrowUpRight className="w-4 h-4 text-blue-400" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Executive Call to Action Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card p-8 sm:p-12 rounded-3xl border border-white/15 bg-gradient-to-r from-blue-950/30 via-purple-950/20 to-black/80 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl text-center md:text-left">
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Ready to elevate your organization's data strategy?
            </h2>
            <p className="text-sm text-zinc-300 leading-relaxed">
              Available for executive board advisory, custom quantitative algorithm design, and strategic AI leadership engagements.
            </p>
          </div>

          <button
            onClick={() => onNavigate('contact')}
            className="shrink-0 px-6 py-3.5 rounded-xl text-sm font-semibold text-black bg-white hover:bg-zinc-200 transition-all shadow-[0_0_25px_rgba(255,255,255,0.3)] hover:scale-105"
          >
            Initiate Consultation
          </button>
        </div>
      </section>
    </div>
  );
}
