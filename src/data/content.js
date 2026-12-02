/**
 * ALL EDITABLE WEBSITE CONTENT LIVES HERE.
 * Change text, links and video details without touching any component.
 */

export const brand = {
  name: 'VEYORA UGC',
  tagline: 'Beauty. Creativity. Content.',
  // 👇 Replace with your real email address
  email: 'contact.veyoraugc@gmail.com',
  // 👇 Replace with your real Instagram profile
  instagramUrl: 'https://www.instagram.com/veyora_ugc?bqrl=MXR1N3R1ZDB6YWg1Yg==',
  instagramHandle: '@veyora_ugc',
};

export const nav = [
  { label: 'About', href: '#about' },
  { label: 'My Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'Why Veyora', href: '#why' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  eyebrow: 'UGC Creator Portfolio',
  headline: 'Content That Makes Brands Feel Seen.',
  subheading:
    'Creating aesthetic, engaging product content for beauty, skincare and lifestyle brands.',
  primaryCta: { label: 'View My Work', href: '#work' },
  secondaryCta: { label: "Let's Collaborate", href: '#contact' },
};

export const about = {
  eyebrow: 'About Veyora',
  title: 'Visual storytelling, made for products.',
  body: 'VEYORA UGC is a creative UGC platform focused on producing aesthetic, product-focused video content that helps brands showcase their products through engaging visual storytelling.',
};

/**
 * VIDEO PORTFOLIO
 * To add your real video, save the MP4 in  src/assets/videos/  using the exact
 * file name shown in `file` below (e.g. src/assets/videos/swiss-beauty-cream-it-up-blush.mp4).
 * It will appear on the card automatically. No code changes needed.
 *
 * `icon` picks the placeholder illustration: blush | lipstick | serum | sunscreen | facewash
 */
export const work = {
  eyebrow: 'My Work',
  title: 'Sample concept videos',
  disclaimer:
    'All videos below are AI-assisted sample concept videos created for portfolio purposes. They are not paid brand collaborations, and the featured brands have not endorsed or commissioned them.',
  badge: 'AI-assisted sample concept',
  videos: [
    {
      id: 'swiss-beauty',
      brand: 'Swiss Beauty',
      product: 'Cream It Up Blush (Natural Flush)',
      file: 'swiss-beauty-cream-it-up-blush.mp4',
      icon: 'blush',
    },
    {
      id: 'stay-all-day',
      brand: 'Stay All Day',
      product: 'Supple Pink Liquid Lipstick',
      file: 'stay-all-day-supple-pink-liquid-lipstick.mp4',
      icon: 'lipstick',
    },
    {
      id: 'derma-co-serum',
      brand: 'The Derma Co',
      product: 'Vitamin C Face Serum',
      file: 'the-derma-co-vitamin-c-face-serum.mp4',
      icon: 'serum',
    },
    {
      id: 'derma-co-sunscreen',
      brand: 'The Derma Co',
      product: 'Sunscreen',
      file: 'the-derma-co-sunscreen.mp4',
      icon: 'sunscreen',
    },
    {
      id: 'dot-and-key',
      brand: 'Dot & Key',
      product: 'Face Wash',
      file: 'dot-and-key-face-wash.mp4',
      icon: 'facewash',
    },
  ],
};

export const services = {
  eyebrow: 'Services',
  title: 'What I create',
  items: [
    {
      title: 'UGC Product Videos',
      text: 'Short, scroll-stopping product videos that feel natural, polished and ready for social.',
    },
    {
      title: 'Beauty & Skincare Content',
      text: 'Thoughtful visuals for makeup, skincare and self-care products, from texture shots to routines.',
    },
    {
      title: 'Product Demonstrations',
      text: 'Clear, attractive demonstrations that show how a product looks, feels and is used.',
    },
    {
      title: 'AI-Assisted Creative Videos',
      text: 'Concept-driven videos that blend AI-assisted visuals with careful creative direction.',
    },
    {
      title: 'Voiceovers and Video Editing',
      text: 'Clean edits, pacing, captions and voiceovers that bring the final video together.',
    },
  ],
};

export const why = {
  eyebrow: 'Why VEYORA UGC',
  title: 'Made with care, down to the details.',
  items: [
    {
      title: 'Aesthetic visual storytelling',
      text: 'Every frame is composed to feel soft, intentional and on-brand.',
    },
    {
      title: 'Product-focused creativity',
      text: 'The product always stays the hero of the story.',
    },
    {
      title: 'Engaging short-form content',
      text: 'Built for the way people watch: quick, clear and memorable.',
    },
    {
      title: 'Attention to visual details',
      text: 'Lighting, color, texture and pacing are refined until they feel right.',
    },
  ],
};

export const contact = {
  eyebrow: 'Contact',
  headline: "Let's Create Something Beautiful.",
  text: 'Have a product that deserves beautiful content? Send a note and let’s talk about your idea.',
};

export const footer = {
  line: 'VEYORA UGC – Beauty. Creativity. Content.',
};
