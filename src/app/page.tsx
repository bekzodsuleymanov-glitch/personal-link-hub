import React from 'react';
import Link from 'next/link';
import { getDatabase } from '@/lib/db';
import ProfileHeader from '@/components/ProfileHeader';
import LinkCard from '@/components/LinkCard';
import ThemeToggle from '@/components/ThemeToggle';
import ShareModal from '@/components/ShareModal';
import { Shield } from 'lucide-react';
import { LinkItem } from '@/types';

// Har bir so'rovda yangi ma'lumot olish (dinamik SSR)
export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const db = await getDatabase();
  const profile = db.profile;
  const activeLinks = (db.links || [])
    .filter((l) => l.active)
    .sort((a, b) => (a.order || 0) - (b.order || 0));

  // Kategoriyalarga ajratish
  const categories: { [key: string]: LinkItem[] } = {};
  activeLinks.forEach((link) => {
    const cat = link.category || 'Boshqa';
    if (!categories[cat]) {
      categories[cat] = [];
    }
    categories[cat].push(link);
  });

  return (
    <main className="min-h-screen py-6 px-4 flex flex-col items-center justify-between">
      {/* Yuqori o'ng burchak: Mavzu va Ulashish tugmalari */}
      <div className="w-full max-w-[500px] flex items-center justify-between px-2 mb-2">
        <span className="text-xs font-semibold tracking-wider uppercase text-indigo-600 dark:text-indigo-400">
          Link Hub
        </span>
        <div className="flex items-center gap-2">
          <ShareModal title={profile.name} />
          <ThemeToggle />
        </div>
      </div>

      {/* Asosiy konteyner: max-w-[500px] */}
      <div className="w-full max-w-[500px] flex-1 flex flex-col">
        {/* Profil Header */}
        <ProfileHeader profile={profile} />

        {/* Havolalar ro'yxati (kategoriyalarga bo'lingan) */}
        <div className="mt-4 space-y-6">
          {Object.entries(categories).map(([categoryName, links], catIndex) => (
            <div key={categoryName} className="space-y-3">
              {/* Kategoriya sarlavhasi (agar 1 dan ortiq kategoriya bo'lsa) */}
              {Object.keys(categories).length > 1 && (
                <div className="flex items-center gap-2 px-1">
                  <div className="h-[1px] flex-1 bg-gradient-to-r from-transparent to-gray-300 dark:to-gray-700" />
                  <span className="text-[11px] font-medium uppercase tracking-wider text-gray-500 dark:text-gray-400">
                    {categoryName}
                  </span>
                  <div className="h-[1px] flex-1 bg-gradient-to-l from-transparent to-gray-300 dark:to-gray-700" />
                </div>
              )}

              <div className="flex flex-col gap-3">
                {links.map((link, linkIndex) => (
                  <LinkCard
                    key={link.id}
                    link={link}
                    index={catIndex * 10 + linkIndex}
                  />
                ))}
              </div>
            </div>
          ))}

          {activeLinks.length === 0 && (
            <div className="text-center py-12 glass rounded-2xl p-6">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Hozircha faol havolalar mavjud emas.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Sahifa eng pasti: Admin kirish havolasi va copyright */}
      <footer className="w-full max-w-[500px] mt-12 pt-6 pb-2 text-center flex flex-col items-center gap-2 border-t border-gray-200/50 dark:border-gray-800/60">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          © {new Date().getFullYear()} {profile.name}. Barcha huquqlar himoyalangan.
        </p>
        <Link
          href="/admin"
          className="inline-flex items-center gap-1.5 text-[11px] text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors py-1 px-2.5 rounded-full hover:bg-black/5 dark:hover:bg-white/5"
        >
          <Shield className="w-3 h-3" />
          <span>Admin panel</span>
        </Link>
      </footer>
    </main>
  );
}
