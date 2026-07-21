import { useState } from 'react';
import { ARTICLES } from '../data/profileData';
import { Article } from '../types';
import { Search, BookOpen, Clock, Calendar, ArrowRight, X, Sparkles, Tag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function ArticlesView() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const categories = ['All', 'Data Strategy', 'Machine Learning', 'Quantitative Finance', 'Executive Leadership'];

  const filteredArticles = ARTICLES.filter((article) => {
    const matchesCat = selectedCategory === 'All' || article.category === selectedCategory;
    const matchesQuery =
      article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      article.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCat && matchesQuery;
  });

  const featuredArticle = ARTICLES.find((a) => a.featured) || ARTICLES[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-12">
      {/* Header */}
      <div className="space-y-4 text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 border border-blue-500/20 text-xs font-mono">
          Executive Perspectives & Insights
        </div>
        <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight">
          Articles & Thought Leadership
        </h1>
        <p className="text-base text-zinc-300 font-light">
          Essays on causal machine learning, enterprise decision architectures, and quantitative strategy.
        </p>
      </div>

      {/* Featured Article Highlight Card */}
      {featuredArticle && !searchQuery && selectedCategory === 'All' && (
        <div
          onClick={() => setSelectedArticle(featuredArticle)}
          className="glass-card glass-card-hover p-8 rounded-3xl border border-white/15 cursor-pointer grid grid-cols-1 md:grid-cols-2 gap-8 items-center group"
        >
          <div className="relative rounded-2xl overflow-hidden h-64 md:h-80">
            <img
              src={featuredArticle.coverImage}
              alt={featuredArticle.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
            <div className="absolute top-3 left-3 px-3 py-1 rounded-full text-[10px] font-mono font-medium bg-blue-600 text-white">
              Featured Insight
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
              <span className="text-blue-400 font-semibold">{featuredArticle.category}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" /> {featuredArticle.readTime}
              </span>
              <span>•</span>
              <span>{featuredArticle.date}</span>
            </div>

            <h2 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
              {featuredArticle.title}
            </h2>

            <p className="text-xs text-zinc-300 leading-relaxed font-sans line-clamp-3">
              {featuredArticle.excerpt}
            </p>

            <div className="pt-2 flex items-center gap-2 text-xs font-mono text-blue-400 font-semibold group-hover:translate-x-1 transition-transform">
              <span>Read Full Executive Brief</span>
              <ArrowRight className="w-4 h-4" />
            </div>
          </div>
        </div>
      )}

      {/* Search & Category Filter Toolbar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 pt-4 border-t border-white/10">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search articles & tags..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/10 text-xs text-white placeholder-zinc-500 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                selectedCategory === cat
                  ? 'bg-blue-600 text-white font-semibold'
                  : 'bg-white/[0.03] text-zinc-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredArticles.map((article) => (
          <div
            key={article.id}
            onClick={() => setSelectedArticle(article)}
            className="glass-card glass-card-hover p-6 rounded-2xl border border-white/10 space-y-4 cursor-pointer flex flex-col justify-between group"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                <span className="text-blue-400 font-semibold">{article.category}</span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" /> {article.readTime}
                </span>
              </div>

              <h3 className="font-bold text-lg text-white group-hover:text-blue-400 transition-colors">
                {article.title}
              </h3>

              <p className="text-xs text-zinc-400 line-clamp-3 leading-relaxed font-sans">
                {article.excerpt}
              </p>
            </div>

            <div className="pt-4 border-t border-white/[0.08] flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-500">{article.date}</span>
              <span className="text-blue-400 group-hover:translate-x-1 transition-transform flex items-center gap-1">
                Read Article <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Reader Modal */}
      <AnimatePresence>
        {selectedArticle && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedArticle(null)}
              className="fixed inset-0 bg-black/85 backdrop-blur-xl"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative w-full max-w-3xl bg-[#0c0c10] border border-white/15 rounded-2xl shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
            >
              {/* Reader Header */}
              <div className="flex items-center justify-between p-6 border-b border-white/10 bg-white/[0.02]">
                <div>
                  <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
                    {selectedArticle.category} • {selectedArticle.readTime}
                  </span>
                  <h2 className="text-xl font-bold text-white mt-1">{selectedArticle.title}</h2>
                </div>
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="p-2 rounded-lg text-zinc-400 hover:text-white bg-white/[0.05]"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Reader Body */}
              <div className="p-8 overflow-y-auto space-y-6 text-sm text-zinc-200 font-sans leading-relaxed">
                <p className="text-base text-blue-300 font-medium italic border-l-2 border-blue-500 pl-4">
                  {selectedArticle.subtitle}
                </p>

                <div className="whitespace-pre-line space-y-4">
                  {selectedArticle.content}
                </div>

                <div className="pt-6 border-t border-white/10 flex flex-wrap gap-2">
                  {selectedArticle.tags.map((tag, i) => (
                    <span key={i} className="px-3 py-1 rounded-lg bg-white/[0.05] text-xs font-mono text-zinc-300 border border-white/10">
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
