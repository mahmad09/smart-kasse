import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { heroContent } from '@/data/content';

export default function HeroSection() {
    return (
        <section className='relative overflow-hidden bg-white'>
            <div className='absolute inset-x-0 top-0 h-130 bg-linear-to-b from-blue-600/50 via-white to-white' />

            <div className='relative mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-24'>
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45 }}
                    className='mx-auto max-w-3xl text-center'
                >
                    <div className='mx-auto mb-5 flex-1 xs:inline-flex truncate w-fit max-w-full items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                        <span className='h-2 min-w-2 w-2 animate-pulse rounded-full bg-blue-600' />
                        {heroContent.badge}
                    </div>
                    <h1 className='text-4xl font-medium tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-6xl'>
                        <span className='block'>{heroContent.title.line1}</span>
                        <span className='font-display block italic text-blue-600'>
                            {heroContent.title.line2}
                        </span>
                    </h1>
                    <p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg'>
                        {heroContent.description}
                    </p>
                    <div className='mt-8 flex flex-col justify-center gap-3 sm:flex-row'>
                        <Link
                            to={heroContent.buttons.primary.link}
                            className='group inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:from-blue-700 hover:to-blue-600'
                        >
                            {heroContent.buttons.primary.label}
                            <ArrowRight
                                size={17}
                                className='transition group-hover:translate-x-1'
                            />
                        </Link>
                        <Link
                            to={heroContent.buttons.secondary.link}
                            className='inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md'
                        >
                            {heroContent.buttons.secondary.label}
                        </Link>
                    </div>
                    <div className='mt-7 flex flex-wrap justify-center gap-3'>
                        {heroContent.quickFeatures.map((item) => (
                            <div
                                key={item}
                                className='inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600'
                            >
                                <CheckCircle2 size={15} className='text-blue-600' />
                                {item}
                            </div>
                        ))}
                    </div>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.12 }}
                    className='relative mx-auto mt-20 max-w-5xl'
                >
                    <motion.div
                        animate={{ y: [0, -8, 0] }}
                        transition={{
                            duration: 4,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                        className='absolute z-10 left-36 -top-4 hidden rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-lg shadow-blue-100/70 lg:block'
                    >
                        <p className='text-xs font-medium text-slate-500'>
                            {heroContent.floatingCards.left.title}
                        </p>
                        <p className='mt-1 text-sm font-semibold text-slate-900'>
                            {heroContent.floatingCards.left.value}
                        </p>
                    </motion.div>
                    <motion.div
                        animate={{ y: [0, 10, 0] }}
                        transition={{
                            duration: 5,
                            repeat: Infinity,
                            ease: 'easeInOut',
                        }}
                        className='absolute z-10 -right-6 bottom-76 hidden rounded-2xl bg-blue-600 px-4 py-3 shadow-lg shadow-blue-300/20 lg:block'
                    >
                        <p className='text-xs font-medium text-slate-100'>
                            {heroContent.floatingCards.right.title}
                        </p>
                        <p className='mt-1 text-sm font-semibold text-white'>
                            {heroContent.floatingCards.right.value}
                        </p>
                    </motion.div>
                    <div className='rounded-[28px] border border-blue-100/80 bg-white/80 p-3 shadow-[0_20px_60px_-12px_rgba(59,130,246,0.15)] backdrop-blur-xl'>
                        <div className='overflow-hidden rounded-[22px] border border-slate-200 bg-white'>
                            <div className='flex items-center justify-between border-b border-slate-200 bg-white px-5 py-4'>
                                <div className='flex items-center gap-2'>
                                    <span className='h-3 w-3 rounded-full bg-red-300' />
                                    <span className='h-3 w-3 rounded-full bg-yellow-300' />
                                    <span className='h-3 w-3 rounded-full bg-green-300' />
                                </div>
                                <span className='rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700'>
                                    {heroContent.dashboard.badge}
                                </span>
                            </div>
                            <div className='relative bg-linear-to-b from-slate-50 to-white p-5'>
                                <div className='mb-5 flex flex-col justify-between gap-3 sm:flex-row sm:items-center'>
                                    <div>
                                        <h3 className='text-base font-semibold text-slate-950'>
                                            {heroContent.dashboard.title}
                                        </h3>
                                        <p className='mt-1 text-sm text-slate-500'>
                                            {heroContent.dashboard.description}
                                        </p>
                                    </div>
                                    <div className='rounded-xl border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600'>
                                        {heroContent.dashboard.label}
                                    </div>
                                </div>
                                <div className='grid gap-4 sm:grid-cols-2 lg:grid-cols-4'>
                                    {heroContent.dashboardItems.map((item) => {
                                        const Icon = item.icon;
                                        return (
                                            <div
                                                key={item.label}
                                                className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/50'
                                            >
                                                <div className='flex mb-4 h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600'>
                                                    <Icon size={19} />
                                                </div>
                                                <p className='text-2xl font-semibold tracking-tight text-slate-950'>
                                                    {item.value}
                                                </p>
                                                <p className='mt-1 text-sm text-slate-500'>
                                                    {item.label}
                                                </p>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className='mt-4 grid gap-4 lg:grid-cols-[1.4fr_0.8fr]'>
                                    <div className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'>
                                        <div className='mb-4 flex items-center justify-between'>
                                            <h3 className='text-sm font-semibold text-slate-900'>
                                                {heroContent.dashboard.repairTitle}
                                            </h3>
                                            <span className='rounded-full min-w-fit bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700'>
                                                {heroContent.dashboard.repairBadge}
                                            </span>
                                        </div>
                                        <div className='space-y-3'>
                                            {heroContent.repairOrders.map((item) => (
                                                <div
                                                    key={item.id}
                                                    className='flex flex-wrap space-y-2 items-center justify-between rounded-xl bg-slate-50 px-4 py-3'
                                                >
                                                    <div>
                                                        <p className='text-sm font-medium text-slate-800'>
                                                            {item.title}
                                                        </p>
                                                        <p className='mt-0.5 text-xs text-slate-400'>
                                                            {item.id}
                                                        </p>
                                                    </div>
                                                    <span className='rounded-full bg-white px-3 py-1 text-xs font-medium text-slate-500'>
                                                        {item.status}
                                                    </span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className='rounded-2xl bg-slate-950 p-5 text-white shadow-lg shadow-slate-300/40'>
                                        <p className='text-sm font-medium text-slate-300'>
                                            {heroContent.dashboard.todayTitle}
                                        </p>
                                        <p className='mt-2 text-3xl font-semibold'>
                                            {heroContent.dashboard.todayValue}
                                        </p>
                                        <p className='mt-2 text-sm leading-6 text-slate-300'>
                                            {heroContent.dashboard.todayDescription}
                                        </p>
                                        <div className='mt-5 rounded-xl bg-white/10 p-4'>
                                            <p className='text-xs font-medium text-slate-300'>
                                                {heroContent.dashboard.progressTitle}
                                            </p>
                                            <div className='mt-3 h-2 overflow-hidden rounded-full bg-white/10'>
                                                <div className='h-full w-[76%] rounded-full bg-blue-400' />
                                            </div>
                                            <p className='mt-2 text-xs text-slate-400'>
                                                {heroContent.dashboard.progressDescription}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='mt-10 flex flex-wrap justify-center gap-8 tracking-wide border-t border-slate-200 pt-8'>
                        {heroContent.trustItems.map((item) => (
                            <span
                                key={item}
                                className='text-sm font-medium text-slate-600'
                            >
                                {item}
                            </span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}