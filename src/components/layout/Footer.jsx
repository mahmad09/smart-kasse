import { Link, useLocation } from 'react-router-dom';
import { footerLinks, siteConfig, contactInfo } from '@/data/siteData';
import { footerContent } from '@/data/content';

export default function Footer() {
	const { pathname } = useLocation();
	const normalizePath = (path) => {
		if (!path || path === '/') {
			return '/';
		}
		return path.startsWith('/') ? path : `/${path}`;
	};
	return (
		<footer className=''>
			<div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
				{/* Main Footer */}
				<div className='grid gap-16 border-b border-slate-200 py-14 lg:grid-cols-4'>
					<div>
						<h3 className='text-2xl font-bold tracking-tight'>
							<span className='bg-linear-to-r from-slate-950 via-blue-600 to-blue-500 bg-clip-text text-transparent'>
								{siteConfig.name}
							</span>
						</h3>

						<p className='mt-2 text-sm text-slate-500'>
							{siteConfig.tagline}
						</p>

						<p className='mt-5 max-w-sm text-sm leading-7 text-slate-600'>
							{footerContent.description}
						</p>
					</div>

					<div className='flex flex-col sm:flex-row gap-12 sm:gap-20 lg:col-span-2'>
						{footerLinks.map((group) => (
							<div key={group.title}>
								<h4 className='mb-4 text-sm font-semibold text-slate-950'>
									{group.title}
								</h4>
								<div className='space-y-3'>
									{group.links.map((link) => {
										const isActive = pathname === normalizePath(link.href);
										return (
											<Link
												key={link.label}
												to={link.href}
												className={`${isActive ? 'text-blue-600 font-semibold' : 'text-slate-700'} block text-sm transition hover:text-blue-600`}
											>
												{link.label}
											</Link>
										);
									})}
								</div>
							</div>
						))}
					</div>

					<div>
						<h4 className='mb-4 text-sm font-semibold text-slate-950'>
							Contact
						</h4>

						<div className='space-y-4'>
							{contactInfo.map((item) => {
								const Icon = item.icon;

								return (
									<div
										key={item.label}
										className='flex items-start gap-3 text-sm text-slate-600'
									>
										<Icon
											className='min-w-4 w-4 h-auto mt-0.5 text-blue-600'
										/>

										{item.href ? (
											<a
												href={item.href}
												className='transition hover:text-blue-600'
											>
												{item.value}
											</a>
										) : (
											<span>{item.value}</span>
										)}
									</div>
								);
							})}
						</div>
					</div>
				</div>

				{/* Bottom */}
				<div className='flex flex-col gap-4 py-7 text-center md:flex-row md:items-center md:justify-between md:text-left'>
					<p className='text-sm text-slate-500'>
						© {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
					</p>

					<p className='text-sm text-slate-500'>
						{footerContent.bottomText}
					</p>
				</div>
			</div>
		</footer>
	);
}