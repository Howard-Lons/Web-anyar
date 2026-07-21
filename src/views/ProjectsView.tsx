import { useState } from 'react';
import { PROJECTS } from '../data/profileData';
import { Project } from '../types';
import { Filter, ExternalLink, Github, Layers, ArrowUpRight, CheckCircle2, Cpu, TrendingUp, X, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CATEGORIES = ['All', 'Data Analytics', 'Machine Learning', 'Marketing', 'Research', 'Finance', 'Business'] as const;

export default function ProjectsView() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = selectedCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === selectedCategory);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-mono">
          Case Studies & Engineering
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Featured Projects & Architecture
        </h1>
        <p className="text-base text-zinc-300 font-light">
          A showcase of high-scale enterprise decision engines, machine learning pipelines, and quantitative models.
        </p>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2 bg-white/[0.02] border border-white/[0.08] p-1.5 rounded-2xl max-w-3xl mx-auto backdrop-blur-md">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-medium transition-all ${
              selectedCategory === cat
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 font-semibold'
                : 'text-zinc-400 hover:text-white hover:bg-white/[0.04]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className="glass-card glass-card-hover rounded-2xl border border-white/10 overflow-hidden flex flex-col justify-between group"
          >
            <div>
              {/* Cover Image */}
              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.coverImage}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-3 right-3 px-3 py-1 rounded-full text-[10px] font-mono font-medium bg-black/80 text-blue-300 backdrop-blur-md border border-white/10">
                  {project.category}
                </div>
                <div className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded text-[10px] font-mono bg-black/60 text-zinc-300 backdrop-blur-sm">
                  {project.clientOrOrg} • {project.year}
                </div>
              </div>

              {/* Title & Description */}
              <div className="p-6 space-y-3">
                <h3 className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed">
                  {project.shortDescription}
                </p>

                {/* Tech Pills */}
                <div className="pt-2 flex flex-wrap gap-1.5">
                  {project.technologies.slice(0, 4).map((tech, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 text-[10px] font-mono bg-white/[0.04] text-zinc-300 rounded border border-white/[0.05]"
                    >
                      {tech}
                    </span>
                  ))}
                  {project.technologies.length > 4 && (
                    <span className="px-1.5 py-0.5 text-[10px] font-mono text-zinc-500">
                      +{project.technologies.length - 4}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Impact Metric & Actions */}
            <div className="p-6 pt-0 space-y-4">
              <div className="p-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-xs font-mono text-blue-300">
                <span className="text-[10px] text-zinc-400 uppercase block font-sans">Business Impact:</span>
                {project.businessImpact}
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.08]">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="flex-1 py-2 px-3 rounded-lg text-xs font-medium text-white bg-blue-600/30 hover:bg-blue-600 border border-blue-500/40 text-center transition-all"
                >
                  View Case Study
                </button>

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10"
                    title="GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>
                )}

                {project.liveDemoUrl && (
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/10 text-zinc-300 hover:text-white border border-white/10"
                    title="Live Demo"
                  >
                    <ExternalLink className="w-4 h-4 text-blue-400" />
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Case Study Deep-Dive Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-xl"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-3xl bg-[#0c0c10] border border-white/15 rounded-2xl shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
            >
              {/* Top Bar */}
              <div className="flex items-center justify-between p-6 border-b border-white/10 bg-white/[0.02]">
                <div>
                  <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
                    {selectedProject.category} • {selectedProject.year}
                  </span>
                  <h2 className="text-xl font-bold text-white mt-1">{selectedProject.title}</h2>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-lg text-zinc-400 hover:text-white bg-white/[0.05]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Modal Body */}
              <div className="p-6 overflow-y-auto space-y-6 text-sm text-zinc-300">
                <img
                  src={selectedProject.coverImage}
                  alt={selectedProject.title}
                  className="w-full h-56 object-cover rounded-xl border border-white/10"
                />

                {/* Key Metrics Banner */}
                <div className="grid grid-cols-3 gap-3">
                  {selectedProject.metrics.map((m, i) => (
                    <div key={i} className="p-3 rounded-xl bg-white/[0.03] border border-white/10 font-mono text-center">
                      <div className="text-lg font-bold text-white text-gradient-primary">{m.value}</div>
                      <div className="text-[10px] text-zinc-400">{m.label}</div>
                    </div>
                  ))}
                </div>

                {/* Narrative Sections */}
                {selectedProject.problemStatement && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono uppercase text-blue-400 font-semibold">Problem Statement</h3>
                    <p className="text-xs text-zinc-300 leading-relaxed bg-white/[0.02] p-4 rounded-xl border border-white/[0.05]">
                      {selectedProject.problemStatement}
                    </p>
                  </div>
                )}

                {selectedProject.solutionArchitecture && (
                  <div className="space-y-2">
                    <h3 className="text-xs font-mono uppercase text-purple-400 font-semibold">Solution Architecture</h3>
                    <p className="text-xs text-zinc-300 leading-relaxed bg-white/[0.02] p-4 rounded-xl border border-white/[0.05]">
                      {selectedProject.solutionArchitecture}
                    </p>
                  </div>
                )}

                <div className="space-y-2">
                  <h3 className="text-xs font-mono uppercase text-emerald-400 font-semibold">Full Description</h3>
                  <p className="text-xs text-zinc-300 leading-relaxed">
                    {selectedProject.fullDescription}
                  </p>
                </div>

                {/* Technologies */}
                <div className="space-y-2">
                  <h3 className="text-xs font-mono uppercase text-zinc-400">Technology Stack</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((t, i) => (
                      <span key={i} className="px-2.5 py-1 text-xs font-mono bg-white/[0.05] text-zinc-200 rounded-lg border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
