import {
	Package,
	ReceiptText,
	Users,
	Wrench,
	Barcode,
	Boxes,
	CreditCard,
	FileText,
	PackageCheck,
	ShoppingCart,
	WalletCards,
	ClipboardList,
	QrCode,
	ShieldCheck,
	Settings,
	Headphones,
	Calendar,
	Clock3,
	Smartphone,
	Apple,
	Monitor,
} from 'lucide-react';
import { siteConfig } from './siteData';

export const footerContent = {
	description: 'Manage repairs, inventory, customers, invoices and POS sales from one modern platform built for Danish service businesses.',
	bottomText: 'Built for Danish repair & service businesses 🇩🇰',
};

// HOME PAGE CONTENT
export const heroContent = {
	badge: '🇩🇰 Smart POS for Service Businesses in Denmark',

	title: {
		line1: 'A smarter way to manage',
		line2: 'your repair shop',
	},
	description: 'Manage your entire service business from one place — repair orders, inventory, customers, Danish VAT (Moms), DKK billing, and more.',
	buttons: {
		primary: {
			label: 'Book a Demo',
			link: '/contact',
		},
		secondary: {
			label: 'View Features',
			link: '/features',
		},
	},
	quickFeatures: ['Repair orders', 'POS checkout', 'Inventory control', 'Customer management'],
	floatingCards: {
		left: {
			title: 'Repair ready',
			value: 'QR status tracking',
		},
		right: {
			title: "Today's revenue",
			value: 'DKK 8.2K collected',
		},
	},
	dashboard: {
		title: 'Business overview',
		description: 'Track repairs, sales, customers and inventory in real time.',
		label: 'Today · Live',
		badge: 'SmartKasse Dashboard',
		repairTitle: 'Recent repair orders',
		repairBadge: '3 active',
		todayTitle: 'Today',
		todayValue: '42',
		todayDescription: 'repair and POS activities handled through SmartKasse.',
		progressTitle: 'Completion rate',
		progressDescription: '76% jobs completed today',
	},
	trustItems: ['🇩🇰 Built for Denmark', 'Moms Ready', 'DKK Billing', 'QR Repair Tracking', 'POS + Inventory'],
	dashboardItems: [
		{
			label: 'Open Repairs',
			value: '24',
			icon: Wrench,
		},
		{
			label: 'Today Sales',
			value: 'DKK 8.2K',
			icon: ReceiptText,
		},
		{
			label: 'Stock Items',
			value: '1,248',
			icon: Package,
		},
		{
			label: 'Customers',
			value: '3,420',
			icon: Users,
		},
	],
	repairOrders: [
		{
			title: 'iPhone screen replacement',
			id: '#SK-1024',
			status: 'In progress',
		},
		{
			title: 'Laptop battery service',
			id: '#SK-1025',
			status: 'Ready',
		},
		{
			title: 'Samsung charging port',
			id: '#SK-1026',
			status: 'Waiting',
		},
	],
};
export const homeFeaturesContent = {
	badge: 'Core Features',
	title: {
		line1: 'Everything you need to run',
		line2: 'your service business',
	},
	description:
		'SmartKasse combines repair orders, POS checkout, inventory, customers, invoices and reports into one clean system built for Danish service businesses.',
	cta: {
		title: 'Explore all SmartKasse features',
		description: 'Discover repair workflows, inventory management, QR tracking, reporting, VAT billing and every feature included in the platform.',
		label: 'View All Features',
		path: '/features',
	},
};
export const homeWorkflowContent = {
	badge: 'Repair Workflow',
	title: {
		line1: 'From repair intake',
		line2: 'to final pickup',
	},
	description:
		'SmartKasse gives your team a clean workflow for every repair job — from customer intake to technician updates, QR tracking, invoicing and payment.',
	highlight: {
		title: 'Why it matters',
		description: 'No missed jobs, no unclear statuses and no manual tracking. Everything stays organized for staff, technicians and customers.',
		points: ['Clear repair status', 'Technician workflow', 'Customer QR tracking'],
	},
	cta: {
		label: 'Explore workflow features',
		path: '/features',
	},
};
export const workflowSteps = [
	{
		title: 'Create Repair Order',
		description: 'Add customer details, device information, issue description and expected delivery time.',
		icon: ClipboardList,
	},
	{
		title: 'Assign Technician',
		description: 'Send the repair job to the right staff member or technician with clear status tracking.',
		icon: Users,
	},
	{
		title: 'Repair & Update Status',
		description: 'Track repair progress, add notes, manage parts and keep the workflow organized.',
		icon: Wrench,
	},
	{
		title: 'Customer QR Tracking',
		description: 'Customers can follow repair status using QR-based tracking for better transparency.',
		icon: QrCode,
	},
	{
		title: 'Invoice & Pickup',
		description: 'Generate invoice, collect payment and complete the repair pickup from one place.',
		icon: FileText,
	},
];
export const homePosInvetoryContent = {
	badge: 'POS + Inventory',
	title: {
		line1: 'Sell faster and keep',
		line2: 'your stock under control',
	},
	description:
		'SmartKasse connects checkout, inventory, repair parts, receipts, invoices and sales records so your team can work faster with fewer manual steps.',
	cta: {
		label: 'View POS features',
		path: '/features',
	},
	panel: {
		title: 'Inventory Overview',
		description: 'Products, parts and stock activity',
		alert: {
			label: 'Low stock alert',
			value: 'iPhone screens · 8 left',
		},
		sales: {
			label: 'Today POS Sales',
			value: 'DKK 8.2K',
			description: 'From products, services and repair payments.',
			change: '+18%',
		},
	},
};
export const posFeatures = [
	{
		title: 'Fast POS Checkout',
		description: 'Sell products, services and repair items with a smooth checkout flow.',
		icon: ShoppingCart,
	},
	{
		title: 'Multiple Payments',
		description: 'Handle cash, card and payment records for daily sales tracking.',
		icon: CreditCard,
	},
	{
		title: 'Receipts & Invoices',
		description: 'Generate clean receipts and invoices with Danish VAT/Moms support.',
		icon: ReceiptText,
	},
	{
		title: 'Cash Register',
		description: 'Keep daily cash activity organized with simple register handling.',
		icon: WalletCards,
	},
];
export const inventoryFeatures = [
	{
		title: 'Stock Management',
		icon: Boxes,
		progress: '78%',
	},
	{
		title: 'Barcode Ready',
		icon: Barcode,
		progress: '66%',
	},
	{
		title: 'Spare Parts',
		icon: PackageCheck,
		progress: '84%',
	},
	{
		title: 'Purchase Records',
		icon: FileText,
		progress: '58%',
	},
];
export const homeIndustriesContent = {
	badge: 'Built for service businesses',
	title: {
		line1: 'Designed for modern',
		line2: 'repair & service industries',
	},
	description:
		'Whether you repair phones, computers, electronics or run a retail service business, SmartKasse helps manage repairs, customers, inventory and sales from one platform.',
	cta: {
		label: 'View All Industries',
		link: '/industries',
	},
};
export const homePricingCTAContent = {
	badge: 'Pricing built around your business',
	title: {
		line1: 'A POS system that fits',
		line2: 'your repair shop',
	},
	description:
		'Every repair and service business works differently. Book a demo or view pricing options to find the right SmartKasse setup for your shop.',
	included: [
		'Repair order management',
		'POS sales and checkout',
		'Inventory and stock control',
		'Danish VAT / Moms support',
		'Customer and invoice management',
		'Reports and daily overview',
	],
	buttons: {
		primary: {
			label: siteConfig.headerCTA.label,
			path: siteConfig.headerCTA.path,
		},
		secondary: {
			label: 'View Pricing Plans',
			path: '/pricing',
		},
	},
	card: {
		title: 'Custom Demo',
		description: 'See how SmartKasse works for your shop',
		icon: ShieldCheck,
		highlights: [
			{
				title: 'Easy Setup',
				description: 'Get started quickly with a clean system built for Danish service businesses.',
				icon: Settings,
			},
			{
				title: 'Local Business Ready',
				description: 'Supports DKK billing, VAT/Moms and repair shop workflows.',
				icon: ReceiptText,
			},
			{
				title: 'Support Focused',
				description: 'Designed to help your team run daily operations with confidence.',
				icon: Headphones,
			},
		],
	},
};
export const homeFaqContent = {
	badge: 'Frequently asked questions',
	title: {
		line1: 'Questions before',
		line2: 'you book a demo?',
	},
	description: 'Here are the common things Danish repair and service businesses ask before switching to SmartKasse.',
	cta: {
		label: 'View All FAQs',
		path: '/faq',
	},
};

export const contactCtaSectionContent = {
	badge: 'Book your free demo',
	title: {
		line1: 'See SmartKasse',
		line2: 'in action',
	},
	description:
		'Get a personalized walkthrough and discover how SmartKasse can simplify repairs, inventory, POS sales, invoicing and customer management for your business.',
	benefits: [
		{
			icon: Calendar,
			text: 'Free live demonstration',
		},
		{
			icon: Clock3,
			text: '15–30 minute discovery call',
		},
		{
			icon: Calendar,
			text: 'Personalized business walkthrough',
		},
	],
	card: {
		title: 'Ready to get started?',
		description: 'Talk with our team and see how SmartKasse can fit your repair or service business.',
	},
};

// FEATURES PAGE CONTENT
export const featuresContent = {
	badge: 'Complete Feature Overview',
	title: {
		line1: 'Built for modern',
		line2: 'repair businesses',
	},
	description: 'Everything your team needs to manage repairs, inventory, customers, sales and reporting from one centralized platform.',
	cta: {
		label: 'Book a Demo',
		link: '/contact',
	},
	featuresIncluded: 'features included',
};

// INDUSTRIES PAGE CONTENT
export const industriesPageContent = {
	hero: {
		badge: 'Industries',
		title: {
			line1: 'Built for repair',
			line2: 'and service businesses',
		},
		description:
			'SmartKasse helps Danish service businesses manage repairs, POS sales, inventory, customers, invoices and daily operations from one clean platform.',
		highlights: ['Mobile repair shops', 'Computer repair', 'Electronics service', 'Retail service stores'],
	},
	grid: {
		badge: 'Business types',
		title: {
			line1: 'Flexible for different',
			line2: 'service industries',
		},
		description:
			'Whether you repair devices, sell accessories or manage service jobs, SmartKasse gives your team the tools to work faster and stay organized.',
	},
	trust: {
		badge: 'Why it works',
		title: {
			line1: 'Designed around',
			line2: 'daily shop operations',
		},
		description: 'SmartKasse is built for real service businesses that need practical workflows, clear status tracking and simple daily management.',
	},
	cta: {
		label: 'Book a Demo',
		path: '/contact',
	},
};

// CONTACT PAGE CONTENT
export const contactPageContent = {
	badge: 'Contact SmartKasse',
	title: {
		line1: 'Let’s talk about',
		line2: 'your business',
	},
	description: 'Book a demo, ask a question or learn how SmartKasse can help manage repairs, inventory, customers and POS sales.',
};

// ABOUT PAGE CONTENT
export const aboutContent = {
	hero: {
		badge: 'About SmartKasse',
		title: {
			line1: 'Built for modern',
			line2: 'service businesses',
		},
		description:
			'SmartKasse helps repair shops and service businesses manage repairs, sales, inventory, customers and invoicing from one simple platform.',
	},
	mission: {
		title: 'Our Mission',
		description:
			'Many service businesses still rely on spreadsheets, paper notes and disconnected systems. SmartKasse was created to bring repairs, POS sales, inventory and customer management together in one modern solution.',
	},
	why: {
		title: 'Why SmartKasse',
		items: [
			{
				title: 'Simple to Use',
				description: 'Clean workflows designed for daily shop operations.',
			},
			{
				title: 'Built for Denmark',
				description: 'DKK billing and Danish VAT / Moms focused workflows.',
			},
			{
				title: 'Repair Shop Ready',
				description: 'Designed around repair jobs, parts and customer tracking.',
			},
			{
				title: 'All-in-One Platform',
				description: 'Repairs, POS, inventory, invoices and customers together.',
			},
		],
	},
	audience: {
		title: 'Who SmartKasse Helps',
		description:
			'Whether you repair devices, sell accessories or provide technical services, SmartKasse gives your team the tools to stay organized and work efficiently.',
		types: [
			'Mobile Repair Shops',
			'Computer Repair Businesses',
			'Electronics Service Centers',
			'Retail Service Stores',
			'Tablet Repair Shops',
			'General Service Businesses',
		],
	},
};

// FAQ PAGE CONTENT
export const faqPageContent = {
	hero: {
		badge: 'Frequently Asked Questions',
		title: {
			line1: 'Answers to common',
			line2: 'SmartKasse questions',
		},
		description: 'Learn more about SmartKasse, repair management, POS workflows, inventory control, Danish VAT support and business operations.',
	},
	help: {
		title: 'Still have questions?',
		description: 'Our team can walk you through SmartKasse and help determine if it fits your repair or service business.',
		button: {
			label: 'Contact Us',
			link: '/contact',
		},
	},
};

// PRIVACY & TERMS PAGE CONTENT
export const privacyContent = {
	hero: {
		badge: 'Privacy Policy',
		title: {
			line1: 'Your privacy',
			line2: 'matters to us',
		},
		description: 'This Privacy Policy explains how SmartKasse collects, uses and protects information when you use our website or contact our team.',
	},
	lastUpdated: 'Last updated: June 2026',
	html: `
		<h2>Introduction</h2>
		<p>
			This Privacy Policy explains how SmartKasse collects, uses and protects information
			when you visit our website, contact us, request a demo or communicate with our team.
		</p>
		<h2>Information We Collect</h2>
		<p>
			We may collect information that you voluntarily provide through contact forms,
			demo requests, email communication or other interactions with SmartKasse.
		</p>
		<ul>
			<li>Name</li>
			<li>Email address</li>
			<li>Phone number</li>
			<li>Business or company name</li>
			<li>Message or inquiry details</li>
		</ul>
		<h2>How We Use Information</h2>
		<p>
			We use collected information to respond to inquiries, schedule demonstrations,
			provide support, improve our website and communicate relevant information about
			SmartKasse.
		</p>
		<h2>Cookies and Analytics</h2>
		<p>
			Our website may use cookies or analytics tools to understand visitor activity,
			improve user experience and monitor website performance.
		</p>
		<h2>Data Protection</h2>
		<p>
			We take reasonable technical and organizational measures to protect information
			against unauthorized access, misuse, loss or disclosure.
		</p>
		<h2>Third-Party Services</h2>
		<p>
			SmartKasse may use trusted third-party providers for hosting, analytics,
			communication and business operations. These providers may process information
			only as needed to provide their services.
		</p>
		<h2>Data Retention</h2>
		<p>
			We retain information only as long as reasonably necessary for business,
			operational, legal or support purposes.
		</p>
		<h2>Your Rights</h2>
		<p>
			You may request access, correction or deletion of your personal information
			where applicable under relevant data protection laws.
		</p>
		<h2>Contact</h2>
		<p>
			If you have questions about this Privacy Policy, please contact SmartKasse using
			the contact information available on our website.
		</p>
		<p>
			<a href="/contact">Contact SmartKasse</a>
		</p>
	`,
};
export const termsContent = {
	hero: {
		badge: 'Terms & Conditions',
		title: {
			line1: 'Terms for using',
			line2: 'SmartKasse',
		},
		description:
			'These Terms and Conditions describe the general rules, responsibilities and conditions for using SmartKasse and its related services.',
	},
	lastUpdated: 'Last updated: June 2026',
	html: `
		<h2>Introduction</h2>
		<p>
			These Terms and Conditions govern the use of SmartKasse, including our website,
			demonstrations, communications and related services. By using SmartKasse, you
			agree to these terms.
		</p>

		<h2>Use of Services</h2>
		<p>
			SmartKasse is intended for business and professional use. Users agree to use
			the platform responsibly and in accordance with applicable laws and regulations.
		</p>

		<h2>Account Responsibilities</h2>
		<p>
			Users are responsible for maintaining the confidentiality of account credentials
			and for activities performed under their accounts.
		</p>

		<h2>Business Information</h2>
		<p>
			Users are responsible for ensuring that information entered into SmartKasse,
			including customer, inventory, sales and repair records, is accurate and up to date.
		</p>

		<h2>Availability of Services</h2>
		<p>
			We aim to provide reliable access to SmartKasse but do not guarantee uninterrupted
			or error-free availability. Maintenance, updates or technical issues may occasionally
			affect access.
		</p>

		<h2>Intellectual Property</h2>
		<p>
			All content, software, branding, designs and materials associated with SmartKasse
			remain the property of SmartKasse unless otherwise stated.
		</p>

		<h2>Limitation of Liability</h2>
		<p>
			To the maximum extent permitted by law, SmartKasse shall not be liable for indirect,
			incidental or consequential damages arising from the use or inability to use our
			services.
		</p>

		<h2>Changes to Services</h2>
		<p>
			We reserve the right to modify, update or discontinue features, services or content
			at any time without prior notice.
		</p>

		<h2>Changes to These Terms</h2>
		<p>
			These Terms and Conditions may be updated from time to time. Continued use of
			SmartKasse after updates constitutes acceptance of the revised terms.
		</p>

		<h2>Contact</h2>
		<p>
			If you have questions regarding these Terms and Conditions, please contact us through
			the contact page available on the SmartKasse website.
		</p>

		<p>
			<a href="/contact">Contact SmartKasse</a>
		</p>
	`,
};

// TESTIMONIALS PAGE CONTENT
export const testimonialsContent = {
	hero: {
		badge: 'Customer Testimonials',
		title: {
			line1: 'Trusted by repair',
			line2: 'and service businesses',
		},
		description: 'Discover how SmartKasse helps businesses manage repairs, sales, inventory, customers and daily operations more efficiently.',
	},
	benefits: {
		badge: 'Why businesses choose SmartKasse',
		title: {
			line1: 'Built around',
			line2: 'real shop workflows',
		},
		description: 'SmartKasse focuses on the daily challenges service businesses face and provides practical tools to stay organized and productive.',
	},
	comingsoon: 'coming soon...',
};

// APPS PAGE CONTENT
export const appsPageContent = {
	hero: {
		badge: 'Apps Coming Soon',
		title: {
			line1: 'Desktop and mobile apps',
			line2: 'are on the way',
		},
		description:
			'SmartKasse is currently available as a modern web-based platform. Native apps for Windows, macOS, iOS and Android are planned for future release.',
		highlights: ['Web version ready now', 'No installation required', 'Works on modern browsers', 'Native apps planned'],
	},
	platforms: [
		{
			id: 'windows',
			name: 'Windows',
			type: 'Desktop app',
			description: 'SmartKasse desktop application for Windows with POS tools, repair workflow and local device support.',
			status: 'Windows 10 or later · Hardware support planned',
			icon: Monitor,
		},
		{
			id: 'macos',
			name: 'macOS',
			type: 'Desktop app',
			description: 'Native macOS experience for service businesses that prefer Apple devices.',
			status: 'macOS support planned',
			icon: Apple,
		},
		{
			id: 'ios',
			name: 'iOS',
			type: 'Mobile app',
			description: 'Manage customers, repairs and sales from iPhone or iPad when released.',
			status: 'iPhone and iPad support planned',
			icon: Apple,
		},
		{
			id: 'android',
			name: 'Android',
			type: 'Mobile app',
			description: 'Android app for repair shops and service businesses is planned for a future release.',
			status: 'Android support planned',
			icon: Smartphone,
		},
	],
};

// PRICING PAGE CONTENT
export const pricingPageContent = {
	hero: {
		badge: 'Pricing Plans',
		title: {
			line1: 'Choose the right plan',
			line2: 'for your business',
		},
		description:
			'Simple pricing options for Danish repair and service businesses. Choose a plan that fits your workflow, team size and daily operations.',
		highlights: ['Custom setup', 'DKK billing', 'Danish VAT / Moms ready', 'Demo before purchase'],
	},
	plans: {
		popular: 'Most Popular',
		button: 'Book Demo',
		noPlans: 'No plans available',
		noPlansText: 'Pricing plans will be displayed here once they are available.',
		loadFailed: 'Unable to load pricing plans.',
		unlimited: 'Unlimited',
	},
	planFeatures: [
		{
			label: 'Customers',
			key: 'maximum_allowed_customers',
		},
		{
			label: 'Products',
			key: 'maximum_allowed_products',
		},
		{
			label: 'Categories',
			key: 'maximum_allowed_categories',
		},
		{
			label: 'Brands',
			key: 'maximum_allowed_brands',
		},
		{
			label: 'Repair Orders',
			key: 'maximum_allowed_repair_orders',
		},
		{
			label: 'Sale Orders',
			key: 'maximum_allowed_sale_orders',
		},
		{
			label: 'Custom Bills',
			key: 'maximum_allowed_custom_bills',
		},
		{
			label: 'Buy From Customers',
			key: 'maximum_allowed_buy_from_customers',
		},
	],
	included: {
		badge: 'What is included',
		title: {
			line1: 'All plans are built',
			line2: 'for daily shop operations',
		},
		description:
			'SmartKasse is designed to help repair and service businesses manage customers, repairs, inventory, invoices and POS sales from one platform.',
		items: [
			'Repair order management',
			'POS checkout workflow',
			'Inventory and stock control',
			'Customer records',
			'Danish VAT / Moms support',
			'DKK billing',
			'Reports dashboard',
			'QR repair tracking',
		],
	},
};
