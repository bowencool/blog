import type { Site, SocialItem } from "./types";

export const SITE: Site = {
  website: "https://blog.bowen.cool",
  author: "Bowen",
  ogImage: "og.jpg",
  postPerPage: 5,
  scheduledPostMargin: 15 * 60 * 1000,
  tagRssable: tag => tag.count >= 3,
};

export const SOCIALS: SocialItem[] = [
  {
    name: "Github",
    href: "https://github.com/bowencool",
    label: "GitHub",
    active: true,
  },
  {
    name: "Bilibili",
    href: "https://space.bilibili.com/263249661",
    label: "Bilibili",
    active: true,
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com/@bowencool",
    label: "YouTube",
    active: true,
  },
  {
    name: "Twitter",
    href: "https://x.com/bowencool_",
    label: "X",
    active: true,
  },
  {
    name: "Mail",
    href: "mailto:root@bowen.cool",
    label: "Email",
    active: true,
  },
];
