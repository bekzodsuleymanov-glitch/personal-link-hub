'use client';

import React from 'react';
import { LinkItem } from '@/types';
import IconRenderer from './IconRenderer';
import { ExternalLink, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';

interface LinkCardProps {
  link: LinkItem;
  index: number;
}

export default function LinkCard({ link, index }: LinkCardProps) {
  const handleClick = () => {
    // Fonda kliklarni hisoblash API siga so'rov yuborish
    try {
      fetch(`/api/click/${link.id}`, {
        method: 'POST',
        keepalive: true,
      }).catch((err) => console.error('Klikni hisoblashda xatolik:', err));
    } catch (e) {
      // e'tiborsiz qoldirish
    }
  };

  const isFeatured = link.featured;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      className="w-full"
    >
      <a
        href={link.url}
        target="_blank"
        rel="noopener noreferrer"
        onClick={handleClick}
        className={`group relative flex items-center justify-between w-full min-h-[56px] px-4 py-3.5 rounded-2xl transition-all duration-200 hover:scale-[1.02] active:scale-[0.98] ${
          isFeatured
            ? 'glass-card border-indigo-400/50 dark:border-indigo-500/50 featured-glow shadow-md hover:shadow-indigo-500/20'
            : 'glass-card hover:bg-white/90 dark:hover:bg-gray-800/80 shadow-sm hover:shadow-md'
        }`}
      >
        {isFeatured && (
          <div className="absolute -top-2.5 left-4 flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 text-white text-[10px] font-semibold tracking-wide uppercase shadow-sm">
            <Sparkles className="w-2.5 h-2.5 animate-spin-slow" />
            Tavsiya
          </div>
        )}

        {/* Chap tomon: Icon va Sarlavha */}
        <div className="flex items-center gap-3.5 min-w-0 pr-3">
          <div
            className={`flex items-center justify-center w-10 h-10 rounded-xl transition-colors duration-200 shrink-0 ${
              isFeatured
                ? 'bg-gradient-to-tr from-indigo-500 to-purple-600 text-white shadow-sm'
                : 'bg-indigo-50 dark:bg-gray-800/90 text-indigo-600 dark:text-indigo-400 group-hover:bg-indigo-100 dark:group-hover:bg-gray-700'
            }`}
          >
            <IconRenderer name={link.icon} className="w-5 h-5" />
          </div>

          <div className="min-w-0">
            <p className="text-sm font-semibold text-gray-900 dark:text-white truncate group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              {link.title}
            </p>
            <p className="text-[11px] text-gray-500 dark:text-gray-400 truncate opacity-75">
              {link.url.replace(/^https?:\/\//, '').replace(/\/$/, '')}
            </p>
          </div>
        </div>

        {/* O'ng tomon: Tashqi havola nishoni */}
        <div className="shrink-0 text-gray-400 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-transform duration-200 group-hover:translate-x-0.5">
          <ExternalLink className="w-4 h-4" />
        </div>
      </a>
    </motion.div>
  );
}
