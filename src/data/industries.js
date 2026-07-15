import {
	Armchair,
	Bike,
	Camera,
	Car,
	CircuitBoard,
	Footprints,
	Gamepad2,
	Gem,
	Printer,
	Scissors,
	Smartphone,
	Tv,
	Watch,
	Wind,
	Wrench,
} from 'lucide-react';

export const industries = [
	{
		title: 'Mobile, PC & Mac Repair',
		description: 'Manage repairs and service jobs for smartphones, laptops, tablets, computers and accessories.',
		icon: Smartphone,
	},
	{
		title: 'Auto Repair Shops',
		description: 'Handle vehicle repairs, diagnostics, parts, work orders, customer records and invoicing.',
		icon: Car,
	},
	{
		title: 'Motorcycle Repair',
		description: 'Track motorcycle and scooter repairs, spare parts, service history and customer jobs.',
		icon: CircuitBoard,
	},
	{
		title: 'Bicycle Repair Shops',
		description: 'Manage bicycle repairs, maintenance services, parts inventory and bike sales workflows.',
		icon: Bike,
	},
	{
		title: 'Home Appliance Repair',
		description: 'Organize refrigerator, washing machine, air conditioner and appliance repair operations.',
		icon: Wrench,
	},
	{
		title: 'Electronics Repair',
		description: 'Manage TVs, audio systems, gadgets and electronic device repair services.',
		icon: Tv,
	},
	{
		title: 'Gaming Console Repair',
		description: 'Track PlayStation, Xbox and Nintendo repair jobs, diagnostics and replacement parts.',
		icon: Gamepad2,
	},
	{
		title: 'Printer & Scanner Repair',
		description: 'Handle office and home printer servicing, maintenance and customer repair requests.',
		icon: Printer,
	},
	{
		title: 'Watch Repair Shops',
		description: 'Manage watch battery replacements, mechanical repairs and customer service records.',
		icon: Watch,
	},
	{
		title: 'Jewelry Repair',
		description: 'Track jewelry cleaning, resizing, restoration services and customer orders.',
		icon: Gem,
	},
	{
		title: 'Tailoring & Alterations',
		description: 'Manage clothing alterations, tailoring requests, fittings and customer orders.',
		icon: Scissors,
	},
	{
		title: 'Shoe Repair Shops',
		description: 'Handle shoe repairs, restoration services, polishing and customer pickups.',
		icon: Footprints,
	},
	{
		title: 'Camera Repair',
		description: 'Track DSLR, mirrorless and action camera repairs, diagnostics and spare parts.',
		icon: Camera,
	},
	{
		title: 'Furniture Repair',
		description: 'Manage furniture restoration projects, repair jobs and customer work orders.',
		icon: Armchair,
	},
	{
		title: 'HVAC & AC Repair',
		description: 'Organize heating, cooling and air conditioning maintenance and repair services.',
		icon: Wind,
	},
];

export const homeIndustries = industries.slice(0, 6);
