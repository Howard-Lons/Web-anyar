import { useState } from 'react';
import { PROFILE_INFO } from '../data/profileData';
import { Globe, FileCode, Check, Copy, X, Share2, Shield, Eye } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SEOModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SEOModal({ isOpen, onClose }: SEOModalProps) {
  const [activeTab, setActiveTab] = useState<'opengraph' | 'sitemap' | 'robots'>('opengraph');
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>https://alexandervance.tech/</loc><priority>1.0</priority></url>
  <url><loc>https://alexandervance.tech/about</loc><priority>0.8</priority></url>
  <url><loc>https://alexandervance.tech/projects</loc><priority>0.9</priority></url>
  <url><loc>https://alexandervance.tech/research</loc><priority>0.9</priority></url>
  <url><loc>https://alexandervance.tech/experience</loc><priority>0.8</priority></url>
  <url><loc>https://alexandervance.tech/skills</loc><priority>0.8</priority></url>
  <url><loc>https://alexandervance.tech/achievements</loc><priority>0.7</priority></url>
  <url><loc>https://alexandervance.tech/articles</loc><priority>0.8</priority></url>
  <url><loc>https://alexandervance.tech/contact</loc><priority>0.9</priority></url>
</urlset>`;

  const robotsTxt = `User-agent: *
Allow: /
Sitemap: https://alexandervance.tech/sitemap.xml`;

  const copyContent = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/85 backdrop-blur-xl"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className="relative w-full max-w-2xl bg-[#0d0d12] border border-white/15 rounded-2xl shadow-2xl overflow-hidden flex flex-col z-10"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-white/[0.02]">
            <div className="flex items-center gap-2">
              <Globe className="w-5 h-5 text-blue-400" />
              <span className="font-semibold text-sm text-white">SEO & Deployment Metadata Inspector</span>
            </div>
            <button onClick={onClose} className="p-1.5 rounded-lg text-zinc-400 hover:text-white bg-white/[0.05]">
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Selector */}
          <div className="flex items-center gap-2 px-6 pt-4 border-b border-white/10 text-xs font-mono">
            <button
              onClick={() => setActiveTab('opengraph')}
              className={`pb-3 border-b-2 font-medium transition-colors ${
                activeTab === 'opengraph'
                  ? 'border-blue-500 text-white'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              OpenGraph Preview
            </button>
            <button
              onClick={() => setActiveTab('sitemap')}
              className={`pb-3 border-b-2 font-medium transition-colors ${
                activeTab === 'sitemap'
                  ? 'border-blue-500 text-white'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              sitemap.xml
            </button>
            <button
              onClick={() => setActiveTab('robots')}
              className={`pb-3 border-b-2 font-medium transition-colors ${
                activeTab === 'robots'
                  ? 'border-blue-500 text-white'
                  : 'border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              robots.txt
            </button>
          </div>

          {/* Body Content */}
          <div className="p-6 max-h-[60vh] overflow-y-auto">
            {activeTab === 'opengraph' && (
              <div className="space-y-4">
                <p className="text-xs text-zinc-400">
                  How this executive profile appears when shared on Twitter/X, LinkedIn, Slack, and Search Engines.
                </p>

                {/* Social Card Mockup */}
                <div className="border border-white/15 rounded-xl overflow-hidden bg-[#121218]">
                  <img
                    src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1200&q=80"
                    alt="Social Card"
                    className="w-full h-44 object-cover"
                  />
                  <div className="p-4 space-y-1">
                    <div className="text-[10px] font-mono text-zinc-500 uppercase">alexandervance.tech</div>
                    <div className="font-semibold text-sm text-white">
                      Alexander Vance — Executive Data Strategist & Technology Leader
                    </div>
                    <p className="text-xs text-zinc-400 line-clamp-2">
                      Official executive profile. Data Analyst • Business Strategist • Quantitative AI Researcher. $42M+ in measurable enterprise value created.
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'sitemap' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400">sitemap.xml (Vercel Ready)</span>
                  <button
                    onClick={() => copyContent(sitemapXml)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded bg-white/10 hover:bg-white/20 text-xs font-mono text-white"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Sitemap'}</span>
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-black/60 border border-white/10 text-emerald-400 font-mono text-[11px] overflow-x-auto">
                  {sitemapXml}
                </pre>
              </div>
            )}

            {activeTab === 'robots' && (
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400">robots.txt Configuration</span>
                  <button
                    onClick={() => copyContent(robotsTxt)}
                    className="flex items-center gap-1.5 px-3 py-1 rounded bg-white/10 hover:bg-white/20 text-xs font-mono text-white"
                  >
                    {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copied ? 'Copied' : 'Copy Robots'}</span>
                  </button>
                </div>
                <pre className="p-4 rounded-xl bg-black/60 border border-white/10 text-cyan-400 font-mono text-[11px] overflow-x-auto">
                  {robotsTxt}
                </pre>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
