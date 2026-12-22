import type { BrandName } from '$lib/icons/brands';

export const SITE = {
    brand: "Personal Web",
    name: 'Fern Aerell',
    role: 'Content Creator & Minecraft Add-on Maker',
    location: 'Rahasia, Indonesia',
    email: 'fernaerell.business@gmail.com'
} as const;

export const NAV_LINKS = [
	{ label: 'Home', href: '/#home' },
	{ label: 'About', href: '/#about' },
	// { label: 'Work', href: '/#work' },
	// { label: 'Contact', href: '/#contact' }
] as const;

export type NavLink = (typeof NAV_LINKS)[number];

export const SOCIALS = [
	{ name: 'YouTube', brand: 'youtube', href: 'https://www.youtube.com/@fernaerell' },
	{ name: 'Instagram', brand: 'instagram', href: 'https://www.instagram.com/fernaerell' },
    { name: 'Threads', brand: 'threads', href: 'https://www.threads.com/@fernaerell' },
	{ name: 'Facebook', brand: 'facebook', href: 'https://web.facebook.com/fernaerelll' },
	{ name: 'TikTok', brand: 'tiktok', href: 'https://www.tiktok.com/@fernaerell' },
	{ name: 'X', brand: 'x', href: 'https://x.com/fernaerell' },
	{ name: 'Discord', brand: 'discord', href: 'https://discord.gg/pfWTVU3j5H' },
	{ name: 'LinkedIn', brand: 'linkedin', href: 'https://www.linkedin.com/in/fernaerell/' },
	{ name: 'Github', brand: 'github', href: 'https://github.com/fernaerell' }
] as const satisfies readonly { name: string; brand: BrandName; href: string }[];

export type Social = (typeof SOCIALS)[number];

export const ABOUT = "Hi! I'm Fern Aerell—or just call me Aerell or Rell. I'm from Indonesia and active as both a Content Creator and a Minecraft Add-on Maker. My YouTube journey started back in 2019, and I've been making add-ons for over 5 years now. Along the way, I've also taken on freelance client projects that taught me a ton. To this day, I'm still tinkering, learning, and pushing my own limits.";
// Hi! Saya Fern Aerell—atau panggil saja Aerell. Saya asal Indonesia dan aktif sebagai Content Creator sekaligus Minecraft Add-on Maker. Perjalanan saya di YouTube dimulai sejak 2019, dan urusan bikin add-on sudah jalan lebih dari 5 tahun. Di sela itu, saya juga ambil proyek freelance buat klien yang ngasih banyak pelajaran baru. Sampai sekarang, saya masih terus ngulik, belajar, dan push batas diri.