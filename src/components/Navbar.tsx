import { useState, useEffect } from 'react';
import { PageId } from '../types';
import { Search, FileText, Menu, X, ArrowUpRight, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: (page: PageId) => void;
  onOpenCommandPalette: () => void;
  onOpenCVModal: () => void;
}

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'articles', label: 'Articles' },
  { id: 'contact', label: 'Contact' },
];

export default function Navbar({
  currentPage,
  onNavigate,
  onOpenCommandPalette,
  onOpenCVModal,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-3 shadow-2xl'
          : 'bg-black/20 backdrop-blur-md border-b border-white/10 py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Identity */}
        <button
          onClick={() => onNavigate('home')}
          className="group flex items-center gap-3 text-left focus:outline-none"
        >
          <div className="w-8 h-8 bg-white flex items-center justify-center rounded-[4px] shadow-sm group-hover:scale-105 transition-transform">
            <span className="text-[#050505] font-black text-xs italic">AV</span>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-semibold tracking-widest uppercase text-white group-hover:text-white/80 transition-colors">
              Alexander Vance
            </span>
            <span className="text-[10px] font-mono text-white/40 tracking-wider hidden sm:block">
              Principal Data Architect
            </span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-6 text-[11px] font-medium uppercase tracking-[0.2em] text-white/50">
          {NAV_ITEMS.map((item) => {
            const isActive = currentPage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`relative py-1 transition-colors focus:outline-none ${
                  isActive ? 'text-white font-semibold' : 'hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeNavTab"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#2563EB]"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden sm:flex items-center gap-3">
          {/* Active System Badge */}
          <div className="px-3 py-1.5 rounded-full border border-white/10 bg-white/5 text-[10px] font-mono flex items-center gap-2 text-white/90">
            <span className="w-1.5 h-1.5 bg-[#06B6D4] rounded-full animate-pulse" />
            <span>SYSTEM: ACTIVE</span>
          </div>

          {/* Cmd + K Button */}
          <button
            onClick={onOpenCommandPalette}
            className="h-8 px-3 rounded-full border border-white/10 flex items-center justify-center bg-white/5 text-[10px] font-mono text-white/80 hover:text-white hover:bg-white/10 transition-all gap-1.5"
            title="Open Command Palette (⌘K)"
          >
            <Search className="w-3 h-3 text-white/60" />
            <span>⌘K</span>
          </button>

          {/* Download CV CTA */}
          <button
            onClick={onOpenCVModal}
            className="px-4 py-2 rounded-full border border-white/10 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold tracking-wider uppercase transition-all flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>CV</span>
          </button>
        </div>

        {/* Mobile Menu Toggle Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenCommandPalette}
            className="p-2 rounded-lg text-zinc-400 bg-white/[0.03] border border-white/[0.08] hover:text-white"
          >
            <Search className="w-4 h-4" />
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-zinc-300 bg-white/[0.05] border border-white/[0.08] hover:text-white"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0a0a0c]/95 border-b border-white/10 backdrop-blur-2xl overflow-hidden px-4 py-6"
          >
            <div className="grid grid-cols-2 gap-2 mb-6">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`p-3 rounded-xl text-left text-xs font-medium transition-all ${
                    currentPage === item.id
                      ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30 font-semibold'
                      : 'bg-white/[0.03] text-zinc-300 border border-white/[0.05] hover:bg-white/[0.08]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="flex flex-col gap-2 pt-4 border-t border-white/10">
              <button
                onClick={() => {
                  onOpenCVModal();
                  setMobileMenuOpen(false);
                }}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-medium text-white bg-blue-600 hover:bg-blue-500"
              >
                <FileText className="w-4 h-4" />
                <span>View & Download Executive CV</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
