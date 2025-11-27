import c1 from "../assets/carousel1.jpg";
import c2 from "../assets/carousel2.jpg";
import c3 from "../assets/carousel3.jpg";
import c4 from "../assets/carousel4.jpg";

export const ASSETS = {
  heroVideo: "hero-banner.mp4", 
  about: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=735&auto=format&fit=crop",
  project1: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=2053&auto=format&fit=crop",
  project2: "https://images.unsplash.com/photo-1493397212122-2b85dda8106b?q=80&w=2071&auto=format&fit=crop",
  project3: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=2070&auto=format&fit=crop",
};

export const SECTIONS = {
  HERO: 'hero',
  ABOUT: 'about',
  SERVICES: 'services',
  PROJECTS: 'projects',
  CONTACT: 'contact',
  FOOTER: 'footer',
};

export const interpolate = (value, inMin, inMax, outMin, outMax) => {
  if (value < inMin) return outMin;
  if (value > inMax) return outMax;
  return ((value - inMin) * (outMax - outMin)) / (inMax - inMin) + outMin;
};

export const CAROUSEL_ITEMS = [
{ type: 'image', src: ASSETS.project3, title: 'Obsidian Villa', caption: 'Beverly Hills, CA' },
{ type: 'image', src: c3, title: 'Obsidian Villa', caption: 'Beverly Hills, CA' },
{ type: 'image', src: c4, title: 'Obsidian Villa', caption: 'Beverly Hills, CA' },
{ type: 'image', src: c1, title: 'Obsidian Villa', caption: 'Beverly Hills, CA' },
{ type: 'image', src: ASSETS.project1, title: 'Obsidian Villa', caption: 'Beverly Hills, CA' },
{ type: 'image', src: ASSETS.project2, title: 'Aura Tower', caption: 'Dubai, UAE' },
{ type: 'image', src: ASSETS.project3, title: 'Serenity Lofts', caption: 'London, UK' },
// Example video slide (uncomment if you have one in /public)
// { type: 'video', src: '/assets/videos/carousel.mp4', title: 'Showreel', caption: 'Highlights' },
];