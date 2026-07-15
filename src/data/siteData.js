import { Globe2, Headphones, LayoutDashboard, Mail, MapPin, Phone, Wrench } from 'lucide-react';

export const siteConfig = {
	name: 'SmartKasse',
	tagline: 'Smart POS for Service Businesses in Denmark',
	email: 'kontakt@Smartkasse.dk',
	phone: '+45 81 90 00 22',
	location: 'Falkoner Allé 65 st.th 2000 frederiksberg , Denmark 🇩🇰',
	country: 'Denmark',
	currency: 'DKK',
	market: 'Denmark',
	headerCTA: {
		label: 'Book a Demo',
		path: '/contact',
	},
};
export const navLinks = [
	{ label: 'Features', href: 'features' },
	{ label: 'Industries', href: 'industries' },
	{ label: 'Pricing', href: 'pricing' },
	{ label: 'Apps', href: 'apps' },
	{ label: 'About', href: 'about' },
	{ label: 'Contact', href: 'contact' },
];
export const footerLinks = [
	{
		title: 'Product',
		links: [
			{ label: 'Features', href: '/features' },
			{ label: 'Pricing', href: '/pricing' },
			{ label: 'Apps', href: '/apps' },
			{ label: 'FAQ', href: '/faq' },
		],
	},
	{
		title: 'Business',
		links: [
			{ label: 'Industries', href: '/industries' },
			{ label: 'Testimonials', href: '/testimonials' },
			{ label: 'About', href: '/about' },
			{ label: 'Contact', href: '/contact' },
		],
	},
	{
		title: 'Legal',
		links: [
			{ label: 'Privacy Policy', href: '/privacy' },
			{ label: 'Terms', href: '/terms' },
		],
	},
];
export const contactInfo = [
	{
		label: 'Phone',
		value: siteConfig.phone,
		href: 'tel:+4581900022',
		icon: Phone,
	},
	{
		label: 'Email',
		value: siteConfig.email,
		href: `mailto:${siteConfig.email}`,
		icon: Mail,
	},
	{
		label: 'Location',
		value: siteConfig.location,
		href: null,
		icon: MapPin,
	},
];
export const trustPoints = [
	{
		title: 'Built for Denmark',
		description: 'DKK billing and Danish VAT / Moms focused business content.',
		icon: Globe2,
	},
	{
		title: 'Repair Shop Ready',
		description: 'Designed around repair orders, device jobs, parts and customer pickup.',
		icon: Wrench,
	},
	{
		title: 'Easy Daily Use',
		description: 'Clean interface for owners, staff, technicians and cashiers.',
		icon: LayoutDashboard,
	},
	{
		title: 'Support Focused',
		description: 'A practical system designed to support real shop operations.',
		icon: Headphones,
	},
];
