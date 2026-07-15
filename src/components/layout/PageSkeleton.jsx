const PageSkeleton = () => {
	return (
		<div className="animate-pulse">
			{/* Header */}
			<div className="sticky top-0 z-50 border-b border-slate-200 bg-white/90 backdrop-blur-xl">
				<div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
					{/* Logo */}
					<div className="h-8 w-36 rounded-lg bg-slate-200" />

					{/* Desktop Nav */}
					<div className="hidden items-center gap-8 lg:flex">
						<div className="h-4 w-16 rounded bg-slate-200" />
						<div className="h-4 w-20 rounded bg-slate-200" />
						<div className="h-4 w-14 rounded bg-slate-200" />
						<div className="h-4 w-12 rounded bg-slate-200" />
						<div className="h-4 w-16 rounded bg-slate-200" />
					</div>

					{/* CTA */}
					<div className="hidden h-11 w-32 rounded-xl bg-slate-200 lg:block" />

					{/* Mobile Menu */}
					<div className="h-10 w-10 rounded-xl bg-slate-200 lg:hidden" />
				</div>
			</div>
			{/* Hero */}
			<section className="relative overflow-hidden py-20 lg:py-24">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="mx-auto max-w-3xl text-center">
						<div className="mx-auto mb-5 h-9 w-40 rounded-full bg-slate-200" />

						<div className="mx-auto h-12 w-3/4 rounded-xl bg-slate-200 sm:h-14" />
						<div className="mx-auto mt-4 h-12 w-2/3 rounded-xl bg-slate-200 sm:h-14" />

						<div className="mx-auto mt-8 h-5 w-full max-w-2xl rounded bg-slate-200" />
						<div className="mx-auto mt-3 h-5 w-5/6 max-w-xl rounded bg-slate-200" />

						<div className="mt-10 flex justify-center gap-4">
							<div className="h-12 w-36 rounded-xl bg-slate-200" />
							<div className="h-12 w-36 rounded-xl bg-slate-200" />
						</div>
					</div>
				</div>
			</section>

			{/* Content Section */}
			<section className="py-10 lg:py-16">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="mb-10 h-8 w-64 rounded-lg bg-slate-200" />

					<div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
						{Array.from({ length: 6 }).map((_, index) => (
							<div
								key={index}
								className="rounded-3xl border border-slate-200 bg-white p-6"
							>
								<div className="mb-5 h-12 w-12 rounded-2xl bg-slate-200" />

								<div className="h-5 w-3/4 rounded bg-slate-200" />

								<div className="mt-4 h-4 w-full rounded bg-slate-200" />
								<div className="mt-2 h-4 w-5/6 rounded bg-slate-200" />
								<div className="mt-2 h-4 w-4/6 rounded bg-slate-200" />
							</div>
						))}
					</div>
				</div>
			</section>

			{/* Secondary Section */}
			<section className="py-10 lg:py-16">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="grid gap-8 lg:grid-cols-2">
						<div className="rounded-4xl bg-slate-200 h-80" />
						<div className="rounded-4xl bg-slate-200 h-80" />
					</div>
				</div>
			</section>

			{/* FAQ Skeleton */}
			<section className="py-10 lg:py-16">
				<div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
					<div className="space-y-4">
						{Array.from({ length: 5 }).map((_, index) => (
							<div
								key={index}
								className="rounded-3xl border border-slate-200 bg-white p-5"
							>
								<div className="h-5 w-3/4 rounded bg-slate-200" />
							</div>
						))}
					</div>
				</div>
			</section>

			{/* CTA */}
			<section className="py-10 lg:py-16">
				<div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
					<div className="rounded-4xl bg-slate-200 h-72" />
				</div>
			</section>
		</div>
	);
};

export default PageSkeleton;