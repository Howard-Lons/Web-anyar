import { useState } from 'react';
import { RESEARCH_PAPERS } from '../data/profileData';
import { BookOpen, Copy, Check, ExternalLink, Award, FileText, Share2, Quote, Sparkles } from 'lucide-react';

export default function ResearchView() {
  const [copiedDoi, setCopiedDoi] = useState<string | null>(null);

  const handleCopyCitation = (paperTitle: string, doi: string) => {
    const citationText = `Vance, A. et al. "${paperTitle}". DOI: ${doi}`;
    navigator.clipboard.writeText(citationText);
    setCopiedDoi(doi);
    setTimeout(() => setCopiedDoi(null), 2000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-mono">
          Academic Research & Peer Review
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Research & Publications
        </h1>
        <p className="text-base text-zinc-300 font-light">
          Peer-reviewed academic contributions in Causal Inference, Time-Series Deep Learning, and Stochastic Optimization.
        </p>
      </div>

      {/* Academic Citation Summary Matrix */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-card p-5 rounded-2xl border border-white/10 text-center space-y-1">
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-white text-gradient-primary">273+</div>
          <div className="text-xs text-zinc-400">Total Academic Citations</div>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-white/10 text-center space-y-1">
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-purple-400">H-Index: 8</div>
          <div className="text-xs text-zinc-400">Citation Impact Metric</div>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-white/10 text-center space-y-1">
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-blue-400">12 Papers</div>
          <div className="text-xs text-zinc-400">IEEE, ACM, KDD, HBR</div>
        </div>
        <div className="glass-card p-5 rounded-2xl border border-white/10 text-center space-y-1">
          <div className="text-2xl sm:text-3xl font-extrabold font-mono text-cyan-400">Top 0.5%</div>
          <div className="text-xs text-zinc-400">Stanford AI Fellowship</div>
        </div>
      </div>

      {/* Research Papers List */}
      <div className="space-y-6">
        {RESEARCH_PAPERS.map((paper) => (
          <div
            key={paper.id}
            className="glass-card glass-card-hover p-6 sm:p-8 rounded-2xl border border-white/10 space-y-4 relative overflow-hidden"
          >
            {/* Top Info Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-2.5 py-1 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20 font-semibold">
                  {paper.status}
                </span>
                <span className="px-2.5 py-1 rounded bg-white/[0.04] text-zinc-300 border border-white/[0.08]">
                  {paper.category}
                </span>
                <span className="text-zinc-500">{paper.year}</span>
              </div>

              <div className="flex items-center gap-2 text-zinc-400">
                <Quote className="w-3.5 h-3.5 text-blue-400" />
                <span>{paper.citations} Citations</span>
              </div>
            </div>

            {/* Title & Authors */}
            <div className="space-y-2">
              <h3 className="text-xl font-bold text-white tracking-tight hover:text-blue-400 transition-colors">
                {paper.title}
              </h3>
              <p className="text-xs font-mono text-blue-300">
                {paper.authors.join(', ')} — <span className="text-zinc-300 font-sans italic">{paper.journalOrConference}</span>
              </p>
            </div>

            {/* Abstract */}
            <p className="text-xs text-zinc-300 leading-relaxed bg-white/[0.02] p-4 rounded-xl border border-white/[0.05]">
              <strong className="text-white block mb-1 font-mono uppercase text-[10px] text-zinc-400">Abstract:</strong>
              {paper.abstract}
            </p>

            {/* Key Takeaway */}
            <div className="p-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-xs font-mono text-purple-200">
              <span className="text-[10px] text-zinc-400 uppercase block font-sans">Strategic Core Finding:</span>
              {paper.keyTakeaway}
            </div>

            {/* DOI & Action Buttons */}
            <div className="flex flex-wrap items-center justify-between gap-4 pt-2 border-t border-white/[0.08] text-xs font-mono">
              <span className="text-zinc-500 text-[11px]">
                DOI: <code className="text-zinc-300">{paper.doi}</code>
              </span>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleCopyCitation(paper.title, paper.doi)}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 hover:text-white border border-white/10 transition-all"
                >
                  {copiedDoi === paper.doi ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                      <span className="text-emerald-400">Citation Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5 text-blue-400" />
                      <span>Copy BibTeX / Citation</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
