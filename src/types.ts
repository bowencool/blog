import type socialIcons from "@assets/socialIcons";

export interface Site {
  website: string;
  author: string;
  ogImage: string;
  postPerPage: number;
  scheduledPostMargin: number;
  tagRssable: (tag: { count: number }) => boolean;
}

export type SocialIconName = keyof typeof socialIcons;

export interface SocialItem {
  name: SocialIconName;
  href: string;
  label: string;
  active: boolean;
}
