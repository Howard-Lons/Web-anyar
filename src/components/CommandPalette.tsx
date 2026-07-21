import React, { useState, useEffect, useRef, KeyboardEvent } from 'react';
import { PageId } from '../types';
import { PROJECTS, RESEARCH_PAPERS, ARTICLES, PROFILE_INFO } from '../data/profileData';
import { Search, Compass, FolderGit2, BookOpen, FileText, Mail, Copy, Check, ArrowRight, CornerDownLeft, Sparkles, X, LucideIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (page: PageId) => void;
  onOpenCVModal: () => void;
  onSelectProject?: (projectId: string) => void;
}

interface CommandItem {
  type: string;
  id: string;
  label: string;
  subLabel?: string;
  icon: LucideIcon;
  action: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onNavigate,
  onOpenCVModal,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  // Keyboard shortcut listener (⌘K or Ctrl+K)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open handled by parent or state
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Focus input when modal opens
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
      setQuery('');
      setSelectedIndex(0);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Aggregate command items
  const pageItems: CommandItem[] = [
    { type: 'page', id: 'home', label: 'Go to Home', icon: Compass, action: () => onNavigate('home') },
    { type: 'page', id: 'about', label: 'Go to About & Biography', icon: Compass, action: () => onNavigate('about') },
    { type: 'page', id: 'projects', label: 'Go to Projects Portfolio', icon: FolderGit2, action: () => onNavigate('projects') },
    { type: 'page', id: 'research', label: 'Go to Research & Publications', icon: BookOpen, action: () => onNavigate('research') },
    { type: 'page', id: 'experience', label: 'Go to Career Experience', icon: Compass, action: () => onNavigate('experience') },
    { type: 'page', id: 'skills', label: 'Go to Skills & Competencies', icon: Sparkles, action: () => onNavigate('skills') },
    { type: 'page', id: 'achievements', label: 'Go to Achievements & Honors', icon: Compass, action: () => onNavigate('achievements') },
    { type: 'page', id: 'articles', label: 'Go to Articles & Insights', icon: FileText, action: () => onNavigate('articles') },
    { type: 'page', id: 'contact', label: 'Go to Contact Page', icon: Mail, action: () => onNavigate('contact') },
  ];

  const projectItems: CommandItem[] = PROJECTS.map((p) => ({
    type: 'project',
    id: p.id,
    label: `Project: ${p.title}`,
    subLabel: `${p.category} • ${p.businessImpact}`,
    icon: FolderGit2,
    action: () => {
      onNavigate('projects');
    },
  }));

  const researchItems: CommandItem[] = RESEARCH_PAPERS.map((r) => ({
    type: 'research',
    id: r.id,
    label: `Paper: ${r.title}`,
    subLabel: `${r.journalOrConference} (${r.year})`,
    icon: BookOpen,
    action: () => {
      onNavigate('research');
    },
  }));

  const articleItems: CommandItem[] = ARTICLES.map((a) => ({
    type: 'article',
    id: a.id,
    label: `Article: ${a.title}`,
    subLabel: `${a.category} • ${a.readTime}`,
    icon: FileText,
    action: () => {
      onNavigate('articles');
    },
  }));

  const actionItems: CommandItem[] = [
    {
      type: 'action',
      id: 'action-cv',
      label: 'View & Download Executive CV',
      subLabel: 'PDF document format',
      icon: FileText,
      action: () => onOpenCVModal(),
    },
    {
      type: 'action',
      id: 'action-email',
      label: 'Copy Direct Executive Email',
      subLabel: PROFILE_INFO.email,
      icon: Mail,
      action: () => {
        navigator.clipboard.writeText(PROFILE_INFO.email);
        setCopiedEmail(true);
        setTimeout(() => setCopiedEmail(false), 2000);
      },
    },
  ];

  const allItems: CommandItem[] = [...pageItems, ...actionItems, ...projectItems, ...researchItems, ...articleItems];

  const filteredItems = allItems.filter((item) => {
    if (!query) return true;
    const q = query.toLowerCase();
    return (
      item.label.toLowerCase().includes(q) ||
      (item.subLabel && item.subLabel.toLowerCase().includes(q))
    );
  });

  const handleSelect = (item: CommandItem) => {
    item.action();
    if (item.id !== 'action-email') {
      onClose();
    }
  };

  const handleKeyDownList = (e: KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev + 1) % Math.max(1, filteredItems.length));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((prev) => (prev - 1 + filteredItems.length) % Math.max(1, filteredItems.length));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      if (filteredItems[selectedIndex]) {
        handleSelect(filteredItems[selectedIndex]);
      }
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/80 backdrop-blur-md"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ type: 'spring', duration: 0.3 }}
          className="relative w-full max-w-2xl bg-[#0d0d11] border border-white/15 rounded-2xl shadow-2xl overflow-hidden z-10"
          onKeyDown={handleKeyDownList}
        >
          {/* Top Search Bar */}
          <div className="flex items-center px-4 py-3.5 border-b border-white/10 bg-white/[0.02]">
            <Search className="w-5 h-5 text-blue-400 mr-3 shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setSelectedIndex(0);
              }}
              placeholder="Search projects, research papers, articles, pages, or commands..."
              className="w-full bg-transparent text-sm text-white placeholder-zinc-500 focus:outline-none"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-zinc-500 hover:text-white p-1"
              >
                <X className="w-4 h-4" />
              </button>
            )}
            <kbd className="ml-2 px-2 py-0.5 text-[10px] font-mono bg-white/10 rounded text-zinc-400">
              ESC
            </kbd>
          </div>

          {/* Results List */}
          <div className="max-h-[380px] overflow-y-auto p-2 space-y-1">
            {filteredItems.length === 0 ? (
              <div className="py-12 text-center text-zinc-500 text-xs font-mono">
                No matching results found for "{query}"
              </div>
            ) : (
              filteredItems.map((item, index) => {
                const isSelected = index === selectedIndex;
                const Icon = item.icon;
                return (
                  <button
                    key={`${item.type}-${item.id}`}
                    onClick={() => handleSelect(item)}
                    onMouseEnter={() => setSelectedIndex(index)}
                    className={`w-full flex items-center justify-between p-3 rounded-xl text-left transition-all text-xs ${
                      isSelected
                        ? 'bg-blue-600/20 text-white border border-blue-500/30 font-medium'
                        : 'text-zinc-300 hover:bg-white/[0.04] border border-transparent'
                    }`}
                  >
                    <div className="flex items-center gap-3 overflow-hidden">
                      <div
                        className={`p-2 rounded-lg ${
                          isSelected
                            ? 'bg-blue-500/20 text-blue-400'
                            : 'bg-white/[0.05] text-zinc-400'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                      </div>
                      <div className="truncate">
                        <div className="font-medium text-white truncate">{item.label}</div>
                        {item.subLabel && (
                          <div className="text-[11px] text-zinc-400 truncate">{item.subLabel}</div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {item.id === 'action-email' && copiedEmail ? (
                        <span className="flex items-center gap-1 text-[11px] text-emerald-400 font-mono">
                          <Check className="w-3.5 h-3.5" /> Copied
                        </span>
                      ) : (
                        <CornerDownLeft
                          className={`w-3.5 h-3.5 ${
                            isSelected ? 'text-blue-400 opacity-100' : 'opacity-0'
                          }`}
                        />
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* Footer Guide */}
          <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.02] border-t border-white/10 text-[11px] font-mono text-zinc-400">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px]">↑↓</kbd> Navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="px-1.5 py-0.5 bg-white/10 rounded text-[10px]">↵</kbd> Select
              </span>
            </div>
            <span className="text-zinc-400">Alexander Vance Command Hub</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
