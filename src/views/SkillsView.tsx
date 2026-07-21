import { useState } from 'react';
import { SKILL_CATEGORIES } from '../data/profileData';
import SqlQueryRunner from '../components/SqlQueryRunner';
import { Sparkles, Code, Database, TrendingUp, BarChart3, BookOpen, DollarSign, Users, CheckCircle2 } from 'lucide-react';

export default function SkillsView() {
  const [activeCategory, setActiveCategory] = useState<string>(SKILL_CATEGORIES[0].id);

  const selectedCategory = SKILL_CATEGORIES.find((cat) => cat.id === activeCategory) || SKILL_CATEGORIES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 text-xs font-mono">
          Technical & Strategic Competencies
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Skills & Domain Expertise
        </h1>
        <p className="text-base text-zinc-300 font-light">
          A high-precision balance of quantitative programming, causal inference, and executive business leadership.
        </p>
      </div>

      {/* Category Navigation Tabs */}
      <div className="flex flex-wrap items-center justify-center gap-2 bg-white/[0.02] border border-white/[0.08] p-1.5 rounded-2xl max-w-4xl mx-auto">
        {SKILL_CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 font-semibold'
                  : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
              }`}
            >
              {cat.categoryName}
            </button>
          );
        })}
      </div>

      {/* Skills Display Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {selectedCategory.skills.map((skill, i) => (
          <div
            key={i}
            className="glass-card glass-card-hover p-6 rounded-2xl border border-white/10 space-y-4 flex flex-col justify-between"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="font-semibold text-base text-white">{skill.name}</h3>
                  {skill.isPrimary && (
                    <span className="px-2 py-0.5 rounded text-[10px] font-mono font-medium bg-blue-500/10 text-blue-300 border border-blue-500/20">
                      Core Discipline
                    </span>
                  )}
                </div>
                <span className="text-xs font-mono text-zinc-400">{skill.experienceYears}</span>
              </div>

              <p className="text-xs text-zinc-400 leading-relaxed">{skill.description}</p>

              {/* Proficiency Bar */}
              <div className="space-y-1 pt-1">
                <div className="flex justify-between text-[11px] font-mono text-zinc-400">
                  <span>Proficiency Index</span>
                  <span className="text-blue-400 font-semibold">{skill.proficiency}%</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-400 rounded-full transition-all duration-1000 ease-out"
                    style={{ width: `${skill.proficiency}%` }}
                  />
                </div>
              </div>
            </div>

            {/* Tools Badges */}
            <div className="pt-3 border-t border-white/[0.08] flex flex-wrap gap-1.5">
              {skill.tools.map((tool, idx) => (
                <span
                  key={idx}
                  className="px-2.5 py-1 text-[11px] font-mono bg-white/[0.04] text-zinc-300 rounded-lg border border-white/[0.08]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Embedded SQL Query Runner Interactive Sandbox */}
      <div className="space-y-4 pt-6">
        <div className="border-b border-white/10 pb-3">
          <div className="text-xs font-mono text-blue-400 uppercase tracking-wider">Live Sandbox</div>
          <h2 className="text-2xl font-bold text-white tracking-tight">Interactive SQL Query Console</h2>
          <p className="text-xs text-zinc-400">Test sample analytical queries executed across Snowflake and ClickHouse data engines.</p>
        </div>

        <SqlQueryRunner />
      </div>
    </div>
  );
}
