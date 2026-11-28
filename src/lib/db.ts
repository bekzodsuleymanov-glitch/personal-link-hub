import fs from 'fs/promises';
import path from 'path';
import { Database, LinkItem, Profile } from '@/types';

const DB_PATH = path.join(process.cwd(), 'src/data/db.json');

const initialDb: Database = {
  profile: {
    name: "Bekzod Aliyev",
    bio: "Full-Stack Dasturchi & IT Kontent Muallifi. Zamonaviy veb-texnologiyalar va sun'iy intellekt ishqibozi.",
    avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=400&q=80",
    socials: {
      telegram: "https://t.me/bekzod_tech",
      instagram: "https://instagram.com/bekzod_dev",
      github: "https://github.com/bekzod",
      linkedin: "https://linkedin.com/in/bekzod",
      youtube: "https://youtube.com/@bekzod_tech"
    }
  },
  links: []
};

export async function getDatabase(): Promise<Database> {
  try {
    const fileContent = await fs.readFile(DB_PATH, 'utf-8');
    return JSON.parse(fileContent) as Database;
  } catch (error) {
    // Agar fayl topilmasa yoki xato bo'lsa
    await saveDatabase(initialDb);
    return initialDb;
  }
}

export async function saveDatabase(data: Database): Promise<void> {
  const dir = path.dirname(DB_PATH);
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf-8');
}

export async function incrementClick(id: string): Promise<LinkItem | null> {
  const db = await getDatabase();
  const linkIndex = db.links.findIndex((l) => l.id === id);
  if (linkIndex === -1) return null;

  db.links[linkIndex].clicks = (db.links[linkIndex].clicks || 0) + 1;
  db.links[linkIndex].lastClickedAt = new Date().toISOString();

  await saveDatabase(db);
  return db.links[linkIndex];
}

export async function addLink(
  data: Omit<LinkItem, 'id' | 'clicks' | 'lastClickedAt'>
): Promise<LinkItem> {
  const db = await getDatabase();
  const newId = `link-${Date.now()}`;
  const maxOrder = db.links.reduce((max, l) => Math.max(max, l.order || 0), 0);

  const newLink: LinkItem = {
    ...data,
    id: newId,
    order: data.order ?? maxOrder + 1,
    clicks: 0,
    lastClickedAt: null,
  };

  db.links.push(newLink);
  await saveDatabase(db);
  return newLink;
}

export async function updateLink(
  id: string,
  updates: Partial<LinkItem>
): Promise<LinkItem | null> {
  const db = await getDatabase();
  const linkIndex = db.links.findIndex((l) => l.id === id);
  if (linkIndex === -1) return null;

  db.links[linkIndex] = {
    ...db.links[linkIndex],
    ...updates,
  };

  await saveDatabase(db);
  return db.links[linkIndex];
}

export async function deleteLink(id: string): Promise<boolean> {
  const db = await getDatabase();
  const initialLength = db.links.length;
  db.links = db.links.filter((l) => l.id !== id);

  if (db.links.length !== initialLength) {
    await saveDatabase(db);
    return true;
  }
  return false;
}

export async function resetLinkClicks(id: string): Promise<LinkItem | null> {
  const db = await getDatabase();
  const linkIndex = db.links.findIndex((l) => l.id === id);
  if (linkIndex === -1) return null;

  db.links[linkIndex].clicks = 0;
  db.links[linkIndex].lastClickedAt = null;

  await saveDatabase(db);
  return db.links[linkIndex];
}

export async function reorderLinks(orderedIds: string[]): Promise<LinkItem[]> {
  const db = await getDatabase();
  
  const linkMap = new Map(db.links.map(l => [l.id, l]));
  const reordered: LinkItem[] = [];

  orderedIds.forEach((id, index) => {
    const item = linkMap.get(id);
    if (item) {
      item.order = index + 1;
      reordered.push(item);
      linkMap.delete(id);
    }
  });

  // orderedIds ro'yxatiga kirmay qolganlari bo'lsa oxiriga qo'shish
  Array.from(linkMap.values()).forEach((remaining) => {
    remaining.order = reordered.length + 1;
    reordered.push(remaining);
  });

  db.links = reordered;
  await saveDatabase(db);
  return db.links;
}

export async function updateProfile(profile: Profile): Promise<Profile> {
  const db = await getDatabase();
  db.profile = profile;
  await saveDatabase(db);
  return db.profile;
}
