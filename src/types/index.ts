export interface SocialLinks {
  telegram?: string;
  instagram?: string;
  github?: string;
  linkedin?: string;
  youtube?: string;
  twitter?: string;
  [key: string]: string | undefined;
}

export interface Profile {
  name: string;
  bio: string;
  avatarUrl: string;
  socials: SocialLinks;
}

export interface LinkItem {
  id: string;
  title: string;
  url: string;
  category: string;
  icon: string;
  featured: boolean;
  active: boolean;
  order: number;
  clicks: number;
  lastClickedAt?: string | null;
}

export interface Database {
  profile: Profile;
  links: LinkItem[];
}
