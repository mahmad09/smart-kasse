import { BarChart3, Bell, ClipboardList, FileText, Package, QrCode, Receipt, Repeat2, ScanBarcode, Shield, Users } from 'lucide-react';

export const coreFeatures = [
	{
		title: 'Repair Order Management',
		shortDescription: 'Create and track repair jobs with technician assignments and status updates.',
		description:
			'Create and track repair jobs with status updates, technician assignments, customer details, device information and estimated completion times.',
		icon: ClipboardList,
		group: 'Repair & Order Management',
	},
	{
		title: 'Real-Time QR Tracking',
		shortDescription: 'Let customers scan a QR code to follow repair status in real time.',
		description: 'Customers can scan a QR code to track their repair status in real time, reducing calls and improving the service experience.',
		icon: QrCode,
		group: 'Repair & Order Management',
	},
	{
		title: 'Buyback & Sales Orders',
		shortDescription: 'Handle buy-back items and custom sales orders in the same workflow.',
		description: 'Manage buy-back items, customer purchases, sale orders and custom order workflows from the same SmartKasse system.',
		icon: Repeat2,
		group: 'Repair & Order Management',
	},
	{
		title: 'Advanced Inventory',
		shortDescription: 'Track parts, stock levels, suppliers and reorder points.',
		description: 'Track parts, products, stock levels, suppliers and reorder points with automated low-stock alerts for daily shop operations.',
		icon: Package,
		group: 'Inventory & Stock',
	},
	{
		title: 'Barcode & POS',
		shortDescription: 'Fast point-of-sale with barcode scanner support and payment methods.',
		description: 'Run a fast point-of-sale workflow with barcode scanner support, products, repair payments and multiple payment methods.',
		icon: ScanBarcode,
		group: 'Inventory & Stock',
	},
	{
		title: 'Customer Management',
		shortDescription: 'Manage customer profiles, repair history, devices and notes.',
		description: 'Keep full customer profiles with repair history, devices, notes, contact information and communication preferences.',
		icon: Users,
		group: 'Customers & Communication',
	},
	{
		title: 'SMS & Email Notifications',
		shortDescription: 'Send automated customer notifications at every repair stage.',
		description: 'Send automated customer notifications through SMS and email for repair stages such as waiting, ready and completed.',
		icon: Bell,
		group: 'Customers & Communication',
	},
	{
		title: 'Danish VAT (Moms) & DKK',
		shortDescription: 'Support Danish Moms rates, DKK currency and local invoicing needs.',
		description: 'Use native support for Danish Moms rates, DKK currency and local invoicing requirements for Danish service businesses.',
		icon: Receipt,
		group: 'Billing & Finance',
	},
	{
		title: 'Professional Invoicing',
		shortDescription: 'Generate branded invoices, receipts and quotes.',
		description: 'Generate professional invoices, receipts and quotes for repairs, products and services, with support for multiple payment methods.',
		icon: FileText,
		group: 'Billing & Finance',
	},
	{
		title: 'Reports & Analytics',
		shortDescription: 'View revenue, technician performance and inventory insights.',
		description: 'Track revenue reports, technician performance, repair times, inventory activity and business insights from one dashboard.',
		icon: BarChart3,
		group: 'Reports & Security',
	},
	{
		title: 'Role-Based Permissions',
		shortDescription: 'Control staff access with role-based permission management.',
		description: 'Control staff, cashier, technician and admin access with granular role-based permission management.',
		icon: Shield,
		group: 'Reports & Security',
	},
];

export const homeFeatures = coreFeatures.slice(0, 6);
