'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Database, LinkItem, Profile } from '@/types';
import IconRenderer from './IconRenderer';
import ThemeToggle from './ThemeToggle';
import {
  BarChart3,
  MousePointerClick,
  Award,
  Plus,
  Trash2,
  Edit2,
  RotateCcw,
  Eye,
  EyeOff,
  ArrowUp,
  ArrowDown,
  LogOut,
  ExternalLink,
  Save,
  CheckCircle2,
  Sparkles,
  User,
  Link as LinkIcon,
  Layers,
  Check,
  X,
  AlertCircle
} from 'lucide-react';

interface AdminDashboardProps {
  initialProfile: Profile;
  initialLinks: LinkItem[];
}

export default function AdminDashboard({ initialProfile, initialLinks }: AdminDashboardProps) {
  const router = useRouter();

  const [profile, setProfile] = useState<Profile>(initialProfile);
  const [links, setLinks] = useState<LinkItem[]>(
    [...initialLinks].sort((a, b) => (a.order || 0) - (b.order || 0))
  );

  const [activeTab, setActiveTab] = useState<'links' | 'profile'>('links');
  const [statusMessage, setStatusMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Yangi havola formasi holati
  const [showAddForm, setShowAddForm] = useState(false);
  const [editingLink, setEditingLink] = useState<LinkItem | null>(null);

  const [formTitle, setFormTitle] = useState('');
  const [formUrl, setFormUrl] = useState('');
  const [formCategory, setFormCategory] = useState('Asosiy');
  const [formIcon, setFormIcon] = useState('Globe');
  const [formFeatured, setFormFeatured] = useState(false);

  // Profil formasi holati
  const [profileName, setProfileName] = useState(profile.name);
  const [profileBio, setProfileBio] = useState(profile.bio);
  const [profileAvatarUrl, setProfileAvatarUrl] = useState(profile.avatarUrl);
  const [profileSocials, setProfileSocials] = useState(profile.socials || {});
  const [savingProfile, setSavingProfile] = useState(false);

  // Xabarni vaqtincha ko'rsatish
  const showNotification = (text: string, type: 'success' | 'error' = 'success') => {
    setStatusMessage({ type, text });
    setTimeout(() => {
      setStatusMessage(null);
    }, 3500);
  };

  // Logout funksiyasi
  const handleLogout = async () => {
    try {
      await fetch('/api/auth', { method: 'DELETE' });
      router.push('/admin/login');
      router.refresh();
    } catch (e) {
      console.error(e);
    }
  };

  // Analytics hisob-kitoblari
  const totalLinks = links.length;
  const totalClicks = links.reduce((sum, item) => sum + (item.clicks || 0), 0);
  const topLink = links.length > 0
    ? [...links].sort((a, b) => (b.clicks || 0) - (a.clicks || 0))[0]
    : null;

  // Havola qo'shish yoki tahrirlashni saqlash
  const handleSaveLinkForm = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formTitle || !formUrl) {
      showNotification('Sarlavha va URL kiritilishi shart', 'error');
      return;
    }

    try {
      if (editingLink) {
        // Tahrirlash (PUT)
        const res = await fetch('/api/links', {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            id: editingLink.id,
            title: formTitle,
            url: formUrl,
            category: formCategory,
            icon: formIcon,
            featured: formFeatured,
          }),
        });
        const data = await res.json();
        if (res.ok) {
          setLinks((prev) =>
            prev.map((l) => (l.id === editingLink.id ? data.link : l))
          );
          showNotification('Havola muvaffaqiyatli yangilandi');
          cancelForm();
        } else {
          showNotification(data.error || 'Yangilashda xatolik', 'error');
        }
      } else {
        // Yangi qo'shish (POST)
        const res = await fetch('/api/links', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            title: formTitle,
            url: formUrl,
            category: formCategory,
            icon: formIcon,
            featured: formFeatured,
            active: true,
          }),
        });
        const data = await res.json();
        if (res.ok) {
          setLinks((prev) => [...prev, data.link]);
          showNotification('Yangi havola muvaffaqiyatli qo‘shildi');
          cancelForm();
        } else {
          showNotification(data.error || 'Qo‘shishda xatolik', 'error');
        }
      }
    } catch (err) {
      showNotification('Server bilan ulanishda xatolik', 'error');
    }
  };

  const startEdit = (link: LinkItem) => {
    setEditingLink(link);
    setFormTitle(link.title);
    setFormUrl(link.url);
    setFormCategory(link.category || 'Asosiy');
    setFormIcon(link.icon || 'Globe');
    setFormFeatured(Boolean(link.featured));
    setShowAddForm(true);
    window.scrollTo({ top: 300, behavior: 'smooth' });
  };

  const cancelForm = () => {
    setShowAddForm(false);
    setEditingLink(null);
    setFormTitle('');
    setFormUrl('');
    setFormCategory('Asosiy');
    setFormIcon('Globe');
    setFormFeatured(false);
  };

  // Havolani o'chirish
  const handleDeleteLink = async (id: string) => {
    if (!confirm('Haqiqatan ham ushbu havolani o‘chirmoqchimisiz?')) return;

    try {
      const res = await fetch(`/api/links?id=${id}`, { method: 'DELETE' });
      if (res.ok) {
        setLinks((prev) => prev.filter((l) => l.id !== id));
        showNotification('Havola o‘chirildi');
      } else {
        showNotification('O‘chirishda xatolik yuz berdi', 'error');
      }
    } catch (err) {
      showNotification('Server bilan ulanishda xatolik', 'error');
    }
  };

  // Faol/Nofaol holatni o'zgartirish
  const handleToggleActive = async (link: LinkItem) => {
    try {
      const newActive = !link.active;
      const res = await fetch('/api/links', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: link.id, active: newActive }),
      });
      if (res.ok) {
        setLinks((prev) =>
          prev.map((l) => (l.id === link.id ? { ...l, active: newActive } : l))
        );
        showNotification(newActive ? 'Havola faollashtirildi' : 'Havola yashirildi');
      }
    } catch (err) {
      showNotification('Xatolik yuz berdi', 'error');
    }
  };

  // Kliklarni nolga tushirish (Reset)
  const handleResetClicks = async (id: string) => {
    if (!confirm('Ushbu havolaning barcha kliklari 0 ga tushirilsinmi?')) return;

    try {
      const res = await fetch(`/api/links/${id}/reset`, { method: 'POST' });
      if (res.ok) {
        setLinks((prev) =>
          prev.map((l) => (l.id === id ? { ...l, clicks: 0, lastClickedAt: null } : l))
        );
        showNotification('Kliklar soni 0 ga tushirildi');
      }
    } catch (err) {
      showNotification('Xatolik yuz berdi', 'error');
    }
  };

  // Tartibni yuqoriga/pastga surish
  const handleMoveOrder = async (index: number, direction: 'up' | 'down') => {
    const targetIndex = direction === 'up' ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= links.length) return;

    const newLinks = [...links];
    const [moved] = newLinks.splice(index, 1);
    newLinks.splice(targetIndex, 0, moved);

    // yangi tartiblangan ID lar
    const reorderIds = newLinks.map((l) => l.id);

    setLinks(newLinks);

    try {
      await fetch('/api/links', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reorderIds }),
      });
    } catch (err) {
      showNotification('Tartibni saqlashda xatolik', 'error');
    }
  };

  // Profilni saqlash
  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSavingProfile(true);

    try {
      const updatedProfile: Profile = {
        name: profileName,
        bio: profileBio,
        avatarUrl: profileAvatarUrl,
        socials: profileSocials,
      };

      const res = await fetch('/api/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProfile),
      });

      if (res.ok) {
        setProfile(updatedProfile);
        showNotification('Profil maʼlumotlari muvaffaqiyatli saqlandi');
      } else {
        showNotification('Saqlashda xatolik yuz berdi', 'error');
      }
    } catch (err) {
      showNotification('Server bilan ulanishda xatolik', 'error');
    } finally {
      setSavingProfile(false);
    }
  };

  const formatDate = (dateStr?: string | null) => {
    if (!dateStr) return 'Hali bosilmagan';
    try {
      const d = new Date(dateStr);
      return d.toLocaleString('uz-UZ', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      });
    } catch {
      return dateStr;
    }
  };

  const iconOptions = [
    'Globe', 'Send', 'Github', 'Youtube', 'Linkedin', 'Instagram',
    'Bot', 'MessageCircle', 'Twitter', 'Briefcase', 'Sparkles', 'Code',
    'BookOpen', 'Music', 'Video', 'Mail', 'Star', 'Folder'
  ];

  return (
    <div className="min-h-screen py-8 px-4 flex flex-col items-center">
      {/* 800px markazlashtirilgan konteyner */}
      <div className="w-full max-w-[800px]">
        {/* Yuqori Panel: Header, Saytga o'tish, Logout, Theme */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-gray-200/60 dark:border-gray-800">
          <div>
            <span className="text-xs font-semibold tracking-wider uppercase text-indigo-600 dark:text-indigo-400">
              Admin Panel
            </span>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mt-0.5">
              Boshqaruv Paneli
            </h1>
          </div>

          <div className="flex items-center gap-2.5">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl glass hover:bg-black/5 dark:hover:bg-white/10 text-xs font-medium text-gray-700 dark:text-gray-200 transition shadow-sm"
            >
              <ExternalLink className="w-3.5 h-3.5 text-indigo-500" />
              <span>Saytni ko‘rish</span>
            </Link>

            <ThemeToggle />

            <button
              onClick={handleLogout}
              className="flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/50 text-red-600 dark:text-red-400 text-xs font-medium transition shadow-sm"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Chiqish</span>
            </button>
          </div>
        </div>

        {/* Xabarnoma toast */}
        {statusMessage && (
          <div
            className={`my-4 p-3.5 rounded-xl border flex items-center justify-between transition-all duration-300 ${
              statusMessage.type === 'success'
                ? 'bg-emerald-50 dark:bg-emerald-950/40 border-emerald-200 dark:border-emerald-800 text-emerald-800 dark:text-emerald-200'
                : 'bg-red-50 dark:bg-red-950/40 border-red-200 dark:border-red-800 text-red-800 dark:text-red-200'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-medium">
              {statusMessage.type === 'success' ? (
                <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              ) : (
                <AlertCircle className="w-4 h-4 text-red-500 shrink-0" />
              )}
              <span>{statusMessage.text}</span>
            </div>
            <button
              onClick={() => setStatusMessage(null)}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* 1. Analytics kartochkalari (Talab 3) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
          {/* Jami havolalar */}
          <div className="glass-card rounded-2xl p-4 shadow-sm border border-white/20 dark:border-white/10 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-blue-50 dark:bg-blue-950/60 text-blue-600 dark:text-blue-400 flex items-center justify-center shrink-0">
              <LinkIcon className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Jami havolalar</p>
              <p className="text-xl font-bold text-gray-900 dark:text-white mt-0.5">{totalLinks} ta</p>
            </div>
          </div>

          {/* Umumiy kliklar soni */}
          <div className="glass-card rounded-2xl p-4 shadow-sm border border-white/20 dark:border-white/10 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
              <MousePointerClick className="w-5 h-5" />
            </div>
            <div>
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Umumiy kliklar</p>
              <p className="text-xl font-bold text-indigo-600 dark:text-indigo-400 mt-0.5">{totalClicks}</p>
            </div>
          </div>

          {/* Eng ko'p bosilgan (Top) havola */}
          <div className="glass-card rounded-2xl p-4 shadow-sm border border-white/20 dark:border-white/10 flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-xl bg-amber-50 dark:bg-amber-950/60 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0">
              <Award className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs text-gray-500 dark:text-gray-400 font-medium">Top havola</p>
              <p className="text-sm font-bold text-gray-900 dark:text-white truncate mt-0.5" title={topLink?.title}>
                {topLink ? topLink.title : 'Hali yo‘q'}
              </p>
              <p className="text-[11px] text-gray-500 dark:text-gray-400">
                {topLink ? `${topLink.clicks || 0} marta bosilgan` : '—'}
              </p>
            </div>
          </div>
        </div>

        {/* Tab tugmalari: Havolalar boshqaruvi & Profil */}
        <div className="flex items-center gap-2 border-b border-gray-200/60 dark:border-gray-800 pb-3 mb-6">
          <button
            onClick={() => setActiveTab('links')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'links'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'glass text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Havolalar va Statistika</span>
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-semibold transition ${
              activeTab === 'profile'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'glass text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/5'
            }`}
          >
            <User className="w-4 h-4" />
            <span>Profilni Tahrirlash</span>
          </button>
        </div>

        {/* Tab 1: HAVOLALAR VA STATISTIKA */}
        {activeTab === 'links' && (
          <div className="space-y-6">
            {/* Yangi qo'shish tugmasi / Form toggler */}
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900 dark:text-white">
                Barcha Havolalar ({links.length})
              </h2>

              {!showAddForm && (
                <button
                  onClick={() => {
                    cancelForm();
                    setShowAddForm(true);
                  }}
                  className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white text-xs font-medium shadow-sm transition active:scale-[0.98]"
                >
                  <Plus className="w-4 h-4" />
                  <span>Yangi havola qo‘shish</span>
                </button>
              )}
            </div>

            {/* Havola qo'shish / tahrirlash formasi */}
            {showAddForm && (
              <div className="glass-card rounded-2xl p-5 shadow-lg border border-indigo-200/60 dark:border-indigo-900/40">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-gray-200/60 dark:border-gray-800">
                  <h3 className="text-sm font-bold text-gray-900 dark:text-white flex items-center gap-2">
                    {editingLink ? <Edit2 className="w-4 h-4 text-indigo-500" /> : <Plus className="w-4 h-4 text-indigo-500" />}
                    <span>{editingLink ? 'Havolani tahrirlash' : 'Yangi havola qo‘shish'}</span>
                  </h3>
                  <button
                    onClick={cancelForm}
                    className="p-1 rounded-lg text-gray-400 hover:text-gray-600 dark:hover:text-gray-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                <form onSubmit={handleSaveLinkForm} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Sarlavha *
                      </label>
                      <input
                        type="text"
                        value={formTitle}
                        onChange={(e) => setFormTitle(e.target.value)}
                        placeholder="Masalan: Telegram Kanalim"
                        required
                        className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Havola URL manzili *
                      </label>
                      <input
                        type="url"
                        value={formUrl}
                        onChange={(e) => setFormUrl(e.target.value)}
                        placeholder="https://t.me/kanal"
                        required
                        className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Kategoriya
                      </label>
                      <input
                        type="text"
                        value={formCategory}
                        onChange={(e) => setFormCategory(e.target.value)}
                        placeholder="Masalan: Asosiy, Ijtimoiy Tarmoqlar, Loyihalar"
                        className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                        Ikonka
                      </label>
                      <div className="flex items-center gap-2">
                        <select
                          value={formIcon}
                          onChange={(e) => setFormIcon(e.target.value)}
                          className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        >
                          {iconOptions.map((icon) => (
                            <option key={icon} value={icon}>
                              {icon}
                            </option>
                          ))}
                        </select>
                        <div className="w-9 h-9 rounded-xl glass flex items-center justify-center shrink-0 text-indigo-600 dark:text-indigo-400">
                          <IconRenderer name={formIcon} className="w-4 h-4" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Featured checkbox */}
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="checkbox"
                      id="formFeatured"
                      checked={formFeatured}
                      onChange={(e) => setFormFeatured(e.target.checked)}
                      className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-gray-300"
                    />
                    <label htmlFor="formFeatured" className="text-xs text-gray-700 dark:text-gray-300 flex items-center gap-1.5 cursor-pointer">
                      <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                      <span>Muhim havola (Featured Link - sahifada alohida nur effekti bilan ajratib ko‘rsatiladi)</span>
                    </label>
                  </div>

                  {/* Tugmalar */}
                  <div className="flex items-center justify-end gap-2.5 pt-2">
                    <button
                      type="button"
                      onClick={cancelForm}
                      className="px-3.5 py-2 rounded-xl glass text-xs font-medium text-gray-600 dark:text-gray-300 hover:bg-black/5 dark:hover:bg-white/5 transition"
                    >
                      Bekor qilish
                    </button>
                    <button
                      type="submit"
                      className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-medium shadow-sm transition active:scale-[0.98]"
                    >
                      <Save className="w-3.5 h-3.5" />
                      <span>{editingLink ? 'O‘zgarishlarni saqlash' : 'Havolani qo‘shish'}</span>
                    </button>
                  </div>
                </form>
              </div>
            )}

            {/* Havolalar va Statistika Jadvali */}
            <div className="space-y-3">
              {links.map((link, index) => (
                <div
                  key={link.id}
                  className={`glass-card rounded-2xl p-4 transition-all duration-200 border ${
                    !link.active
                      ? 'opacity-60 bg-gray-50/50 dark:bg-gray-900/40 border-gray-200/40 dark:border-gray-800'
                      : link.featured
                      ? 'border-indigo-400/50 dark:border-indigo-500/40 shadow-sm'
                      : 'border-white/20 dark:border-white/10'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    {/* Chap: Tartib tugmalari, Ikonka va Sarlavha */}
                    <div className="flex items-center gap-3 min-w-0">
                      {/* Tartib o'zgartirish tugmalari */}
                      <div className="flex flex-col gap-0.5 shrink-0">
                        <button
                          disabled={index === 0}
                          onClick={() => handleMoveOrder(index, 'up')}
                          className="p-1 rounded text-gray-400 hover:text-indigo-600 disabled:opacity-20 transition"
                          title="Yuqoriga surish"
                        >
                          <ArrowUp className="w-3.5 h-3.5" />
                        </button>
                        <button
                          disabled={index === links.length - 1}
                          onClick={() => handleMoveOrder(index, 'down')}
                          className="p-1 rounded text-gray-400 hover:text-indigo-600 disabled:opacity-20 transition"
                          title="Pastga surish"
                        >
                          <ArrowDown className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-gray-800 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                        <IconRenderer name={link.icon} className="w-5 h-5" />
                      </div>

                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <p className="text-sm font-semibold text-gray-900 dark:text-white truncate">
                            {link.title}
                          </p>
                          {link.featured && (
                            <span className="px-2 py-0.5 rounded-full bg-indigo-100 dark:bg-indigo-950/70 text-indigo-600 dark:text-indigo-400 text-[10px] font-semibold">
                              Featured
                            </span>
                          )}
                          {!link.active && (
                            <span className="px-2 py-0.5 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-500 text-[10px] font-medium">
                              Yashirilgan
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 truncate max-w-xs sm:max-w-md">
                          {link.url} • <span className="text-indigo-500">{link.category || 'Umumiy'}</span>
                        </p>
                      </div>
                    </div>

                    {/* O'ng: Statistika va Amallar */}
                    <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-gray-100 dark:border-gray-800">
                      {/* Kliklar va Oxirgi vaqt */}
                      <div className="text-left sm:text-right">
                        <div className="flex items-center sm:justify-end gap-1.5">
                          <MousePointerClick className="w-3.5 h-3.5 text-indigo-500" />
                          <span className="text-xs font-bold text-gray-900 dark:text-white">
                            {link.clicks || 0} klik
                          </span>
                        </div>
                        <p className="text-[10px] text-gray-400">
                          {formatDate(link.lastClickedAt)}
                        </p>
                      </div>

                      {/* Amallar tugmalari */}
                      <div className="flex items-center gap-1">
                        {/* Reset clicks */}
                        <button
                          onClick={() => handleResetClicks(link.id)}
                          className="p-2 rounded-xl glass hover:bg-black/5 dark:hover:bg-white/10 text-gray-500 hover:text-amber-500 transition"
                          title="Kliklarni 0 ga tushirish (Reset)"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                        </button>

                        {/* Active / Inactive toggle */}
                        <button
                          onClick={() => handleToggleActive(link)}
                          className={`p-2 rounded-xl glass transition ${
                            link.active
                              ? 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-50 dark:hover:bg-emerald-950/30'
                              : 'text-gray-400 hover:text-gray-600 dark:hover:text-gray-200'
                          }`}
                          title={link.active ? 'Havolani yashirish' : 'Havolani ko‘rsatish'}
                        >
                          {link.active ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                        </button>

                        {/* Edit */}
                        <button
                          onClick={() => startEdit(link)}
                          className="p-2 rounded-xl glass hover:bg-black/5 dark:hover:bg-white/10 text-gray-500 hover:text-indigo-600 transition"
                          title="Tahrirlash"
                        >
                          <Edit2 className="w-3.5 h-3.5" />
                        </button>

                        {/* Delete */}
                        <button
                          onClick={() => handleDeleteLink(link.id)}
                          className="p-2 rounded-xl glass hover:bg-red-50 dark:hover:bg-red-950/40 text-gray-500 hover:text-red-600 transition"
                          title="O‘chirish"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}

              {links.length === 0 && (
                <div className="text-center py-10 glass rounded-2xl p-6">
                  <p className="text-xs text-gray-500 dark:text-gray-400">
                    Hozircha hech qanday havola mavjud emas. Yuqoridagi tugma orqali yangi havola qo‘shing.
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Tab 2: PROFILNI TAHRIRLASH */}
        {activeTab === 'profile' && (
          <div className="glass-card rounded-2xl p-6 shadow-md border border-white/20 dark:border-white/10">
            <h2 className="text-base font-bold text-gray-900 dark:text-white mb-4">
              Profil Maʼlumotlarini Tahrirlash
            </h2>

            <form onSubmit={handleSaveProfile} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    To‘liq ism-familiya *
                  </label>
                  <input
                    type="text"
                    value={profileName}
                    onChange={(e) => setProfileName(e.target.value)}
                    required
                    className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                    Avatar rasm URL manzili
                  </label>
                  <input
                    type="url"
                    value={profileAvatarUrl}
                    onChange={(e) => setProfileAvatarUrl(e.target.value)}
                    placeholder="https://images.unsplash.com/..."
                    className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 dark:text-gray-300 mb-1">
                  Qisqa Bio (maksimal 2 qator)
                </label>
                <textarea
                  rows={2}
                  value={profileBio}
                  onChange={(e) => setProfileBio(e.target.value)}
                  placeholder="O‘zingiz haqingizda qisqacha ma'lumot..."
                  className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                />
              </div>

              <div className="pt-2 border-t border-gray-200/60 dark:border-gray-800">
                <h3 className="text-xs font-bold text-gray-900 dark:text-white mb-3">
                  Ijtimoiy Tarmoq Havolalari
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Telegram URL
                    </label>
                    <input
                      type="url"
                      value={profileSocials.telegram || ''}
                      onChange={(e) => setProfileSocials({ ...profileSocials, telegram: e.target.value })}
                      placeholder="https://t.me/username"
                      className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Instagram URL
                    </label>
                    <input
                      type="url"
                      value={profileSocials.instagram || ''}
                      onChange={(e) => setProfileSocials({ ...profileSocials, instagram: e.target.value })}
                      placeholder="https://instagram.com/username"
                      className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 dark:text-gray-400 mb-1">
                      GitHub URL
                    </label>
                    <input
                      type="url"
                      value={profileSocials.github || ''}
                      onChange={(e) => setProfileSocials({ ...profileSocials, github: e.target.value })}
                      placeholder="https://github.com/username"
                      className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 dark:text-gray-400 mb-1">
                      LinkedIn URL
                    </label>
                    <input
                      type="url"
                      value={profileSocials.linkedin || ''}
                      onChange={(e) => setProfileSocials({ ...profileSocials, linkedin: e.target.value })}
                      placeholder="https://linkedin.com/in/username"
                      className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 dark:text-gray-400 mb-1">
                      YouTube URL
                    </label>
                    <input
                      type="url"
                      value={profileSocials.youtube || ''}
                      onChange={(e) => setProfileSocials({ ...profileSocials, youtube: e.target.value })}
                      placeholder="https://youtube.com/@channel"
                      className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-medium text-gray-600 dark:text-gray-400 mb-1">
                      Twitter / X URL
                    </label>
                    <input
                      type="url"
                      value={profileSocials.twitter || ''}
                      onChange={(e) => setProfileSocials({ ...profileSocials, twitter: e.target.value })}
                      placeholder="https://x.com/username"
                      className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-gray-800/60 border border-gray-200 dark:border-gray-700 text-xs text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-3">
                <button
                  type="submit"
                  disabled={savingProfile}
                  className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-semibold shadow-sm transition active:scale-[0.98] disabled:opacity-50"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>{savingProfile ? 'Saqlanmoqda...' : 'Profilni saqlash'}</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </div>
  );
}
