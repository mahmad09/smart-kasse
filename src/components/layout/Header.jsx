import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Menu, X } from 'lucide-react';

import { siteConfig, navLinks } from '@/data/siteData';

export default function Header() {
	const [open, setOpen] = useState(false);
	const { pathname } = useLocation();
	const normalizePath = (path) => {
		if (!path || path === '/') {
			return '/';
		}
		return path.startsWith('/') ? path : `/${path}`;
	};

	return (
		<header className='sticky top-0 z-50 border-b border-slate-200/70 bg-linear-to-r from-white/80 via-blue-50/80 to-white/50 backdrop-blur-xl'>
			<div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
				<div className='flex h-16 gap-10 items-center justify-between'>
					<Link
						to='/'
						className='flex flex-col'
					>
						<h1 className='text-xl bg-linear-to-r from-slate-900 via-blue-600 to-blue-600 bg-clip-text text-transparent font-bold tracking-tight'>
							{siteConfig.name}
						</h1>
						<p className='text-xs font-semibold tracking-wider uppercase text-slate-600'>
							{siteConfig.country}
						</p>
					</Link>

					<nav className='hidden flex-1 items-center justify-end gap-8 xl:flex'>
						{navLinks.map((item) => {
							const isActive = pathname === normalizePath(item.href);
							return (
								<Link
									key={item.label}
									to={item.href}
									className={`${isActive ? 'text-blue-600 font-semibold' : 'text-slate-700'} text-sm font-medium  transition hover:text-blue-600`}
								>
									{item.label}
								</Link>
							);
						})}
					</nav>

					<div className='flex items-center gap-3'>
						<a
							href={`tel:${siteConfig.phone}`}
							className='hidden xs:flex rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-blue-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700'
						>
							{siteConfig.phone}
						</a>
						<Link
							to={siteConfig.headerCTA.path}
							className={`hidden sm:inline-flex group items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700`}
						>
							{siteConfig.headerCTA.label}
							<ArrowRight
								size={16}
								className='transition group-hover:translate-x-1'
							/>
						</Link>
						<button
							type='button'
							onClick={() => setOpen(!open)}
							className='flex xl:hidden h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-800'
						>
							{open ? <X size={20} /> : <Menu size={20} />}
						</button>
					</div>
				</div>
			</div>

			<AnimatePresence>
				{open && (
					<motion.div
						initial={{ opacity: 0, y: -10 }}
						animate={{ opacity: 1, y: 0 }}
						exit={{ opacity: 0, y: -10 }}
						transition={{ duration: 0.2 }}
						className='absolute w-full shadow-2xl shadow-blue-100 border-t px-4 py-5 sm:px-6 border-slate-200 bg-white xl:hidden'
					>
						<div className='space-y-1 divide-slate-100 divide-y'>
							{navLinks.map((item) => {
								const isActive = pathname === normalizePath(item.href);
								return (
									<Link
										key={item.label}
										to={item.href}
										className={`${isActive ? 'text-blue-600 font-semibold' : 'text-slate-700'} block py-3 text-sm font-medium transition hover:bg-blue-50 hover:text-blue-700`}
									>
										{item.label}
									</Link>
								);
							})}
						</div>
						<Link
							to={siteConfig.headerCTA.path}
							className='mt-3 group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700'
						>
							{siteConfig.headerCTA.label}
							<ArrowRight
								size={16}
								className='transition group-hover:translate-x-1'
							/>
						</Link>
					</motion.div>
				)}
			</AnimatePresence>
		</header>
	);
}