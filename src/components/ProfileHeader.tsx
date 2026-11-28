'use client';

import React from 'react';
import Image from 'next/image';
import { Profile } from '@/types';
import { Send, Instagram, Github, Linkedin, Youtube, Twitter, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

interface ProfileHeaderProps {
  profile: Profile;
}

export default function ProfileHeader({ profile }: ProfileHeaderProps) {
  const socials = profile.socials || {};

  const socialItems = [
    { key: 'telegram', icon: Send, url: socials.telegram, label: 'Telegram', color: 'hover:text-sky-500' },
    { key: 'instagram', icon: Instagram, url: socials.instagram, label: 'Instagram', color: 'hover:text-pink-500' },
    { key: 'github', icon: Github, url: socials.github, label: 'GitHub', color: 'hover:text-gray-900 dark:hover:text-white' },
    { key: 'linkedin', icon: Linkedin, url: socials.linkedin, label: 'LinkedIn', color: 'hover:text-blue-600' },
    { key: 'youtube', icon: Youtube, url: socials.youtube, label: 'YouTube', color: 'hover:text-red-500' },
    { key: 'twitter', icon: Twitter, url: socials.twitter, label: 'Twitter', color: 'hover:text-sky-400' },
  ].filter((item) => Boolean(item.url));

  return (
    <div className="flex flex-col items-center text-center pt-8 pb-4">
      {/* Dumaloq avatar nozik gradient ramka bilan */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
        className="relative group mb-4"
      >
        <div className="absolute -inset-0.5 bg-gradient-to-tr from-indigo-500 via-purple-500 to-pink-500 rounded-full blur-[2px] opacity-80 group-hover:opacity-100 transition duration-300" />
        <div className="relative w-24 h-24 rounded-full overflow-hidden p-[2px] bg-white dark:bg-gray-900 shadow-xl">
          <img
            src={profile.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80'}
            alt={profile.name}
            className="w-full h-full object-cover rounded-full transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      </motion.div>

      {/* Ism-familiya */}
      <motion.h1
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.1 }}
        className="text-xl sm:text-2xl font-bold tracking-tight text-gray-900 dark:text-white"
      >
        {profile.name}
      </motion.h1>

      {/* Qisqa bio (maksimal 2 qator) */}
      <motion.p
        initial={{ y: 10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="mt-2 text-sm text-gray-600 dark:text-gray-300 max-w-sm line-clamp-2 px-4 leading-relaxed font-normal"
      >
        {profile.bio}
      </motion.p>

      {/* Tezkor ijtimoiy tarmoq ikonkalari */}
      {socialItems.length > 0 && (
        <motion.div
          initial={{ y: 10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.3 }}
          className="flex items-center justify-center gap-3 mt-4"
        >
          {socialItems.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.key}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={item.label}
                className={`p-2.5 rounded-full glass text-gray-600 dark:text-gray-400 ${item.color} hover:bg-black/5 dark:hover:bg-white/10 hover:scale-110 active:scale-95 transition-all duration-200 shadow-sm`}
              >
                <Icon className="w-4 h-4" />
              </a>
            );
          })}
        </motion.div>
      )}
    </div>
  );
}
