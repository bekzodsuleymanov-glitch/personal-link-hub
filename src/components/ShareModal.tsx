'use client';

import React, { useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Share2, X, Copy, Check, ExternalLink } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ShareModalProps {
  title: string;
}

export default function ShareModal({ title }: ShareModalProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const getUrl = () => {
    if (typeof window !== 'undefined') {
      return window.location.origin;
    }
    return '';
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getUrl());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Nusxalashda xatolik:', err);
    }
  };

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title,
          url: getUrl(),
        });
      } catch (e) {
        // Bekor qilindi
      }
    } else {
      handleCopy();
    }
  };

  return (
    <>
      <button
        onClick={() => setIsOpen(true)}
        aria-label="Ulashish"
        className="p-2.5 rounded-full glass hover:bg-black/5 dark:hover:bg-white/10 transition-all duration-200 text-gray-700 dark:text-gray-200 shadow-sm"
      >
        <Share2 className="w-4 h-4" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ duration: 0.2 }}
              className="relative w-full max-w-sm glass-card rounded-2xl p-6 shadow-2xl z-10 border border-white/20 dark:border-white/10"
            >
              <div className="flex items-center justify-between pb-3 border-b border-gray-200/50 dark:border-gray-800">
                <h3 className="text-base font-semibold text-gray-900 dark:text-white">
                  Havolani ulashish
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 rounded-full text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* QR Code */}
              <div className="my-6 flex flex-col items-center justify-center">
                <div className="p-3 bg-white rounded-xl shadow-md border border-gray-100">
                  <QRCodeSVG
                    value={getUrl() || 'https://linkhub.uz'}
                    size={170}
                    level="H"
                    includeMargin={false}
                  />
                </div>
                <p className="mt-3 text-xs text-gray-500 dark:text-gray-400">
                  Kamerangiz orqali skanerlang
                </p>
              </div>

              {/* Havola va nusxa olish */}
              <div className="flex items-center gap-2 p-2 rounded-xl bg-gray-100/80 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700/60">
                <input
                  type="text"
                  readOnly
                  value={getUrl()}
                  className="w-full bg-transparent text-xs text-gray-700 dark:text-gray-200 outline-none px-2 select-all"
                />
                <button
                  onClick={handleCopy}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium transition shadow-sm"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-300" />
                      <span>Nusxalandi</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" />
                      <span>Nusxalash</span>
                    </>
                  )}
                </button>
              </div>

              {/* Native share tugmasi */}
              <button
                onClick={handleNativeShare}
                className="w-full mt-3 py-2.5 rounded-xl bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium text-xs flex items-center justify-center gap-2 hover:opacity-90 transition active:scale-[0.98]"
              >
                <Share2 className="w-3.5 h-3.5" />
                Boshqalar bilan ulashish
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
