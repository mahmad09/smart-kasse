import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

import { homePricingCTAContent } from '@/data/content';

export default function PricingCTASection() {
    const CardIcon = homePricingCTAContent.card.icon;

    return (
        <section
            id='pricing'
            className='relative overflow-hidden bg-white pb-20 lg:pb-24'
        >
            <div className='absolute inset-x-0 top-0 h-64 bg-linear-to-b from-slate-50 to-white' />

            <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                <div className='rounded-4xl border border-slate-200 bg-slate-950 p-6 shadow-[0_20px_70px_-18px_rgba(15,23,42,0.45)] sm:p-8 lg:p-10'>
                    <div className='grid gap-10 lg:grid-cols-[1fr_0.85fr] lg:items-center'>
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45 }}
                        >
                            <div className='mb-5 inline-flex rounded-full border border-white/10 bg-white/10 px-4 py-2 text-xs font-semibold text-blue-100'>
                                {homePricingCTAContent.badge}
                            </div>

                            <h2 className='max-w-2xl text-3xl font-medium tracking-[-0.03em] text-white sm:text-4xl lg:text-5xl'>
                                <span className='block'>
                                    {homePricingCTAContent.title.line1}
                                </span>

                                <span className='font-display block italic text-blue-500/80'>
                                    {homePricingCTAContent.title.line2}
                                </span>
                            </h2>

                            <p className='mt-5 max-w-2xl text-base leading-8 text-slate-300'>
                                {homePricingCTAContent.description}
                            </p>

                            <div className='mt-8 grid gap-3 sm:grid-cols-2'>
                                {homePricingCTAContent.included.map((item) => (
                                    <div
                                        key={item}
                                        className='flex items-center gap-2 text-sm font-medium text-slate-200'
                                    >
                                        <CheckCircle2
                                            size={17}
                                            className='shrink-0 text-blue-400'
                                        />
                                        {item}
                                    </div>
                                ))}
                            </div>

                            <div className='mt-9 flex flex-col gap-3 sm:flex-row'>
                                <Link
                                    to={homePricingCTAContent.buttons.primary.path}
                                    className='group inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-blue-600 to-blue-500 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/25 transition hover:from-blue-500 hover:to-blue-500'
                                >
                                    {homePricingCTAContent.buttons.primary.label}

                                    <ArrowRight
                                        size={17}
                                        className='transition group-hover:translate-x-1'
                                    />
                                </Link>

                                <Link
                                    to={homePricingCTAContent.buttons.secondary.path}
                                    className='inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/15'
                                >
                                    {homePricingCTAContent.buttons.secondary.label}
                                </Link>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5 }}
                            className='rounded-[28px] border border-white/10 bg-white p-6 shadow-xl shadow-slate-950/10'
                        >
                            <div className='mb-6 flex items-center gap-3'>
                                <div className='flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600'>
                                    <CardIcon size={23} />
                                </div>

                                <div>
                                    <h3 className='text-lg font-semibold text-slate-950'>
                                        {homePricingCTAContent.card.title}
                                    </h3>

                                    <p className='text-sm text-slate-500'>
                                        {homePricingCTAContent.card.description}
                                    </p>
                                </div>
                            </div>

                            <div className='space-y-4'>
                                {homePricingCTAContent.card.highlights.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.title}
                                            className='rounded-2xl border border-slate-200 bg-slate-50 p-4'
                                        >
                                            <div className='flex gap-3'>
                                                <div className='flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-600'>
                                                    <Icon size={19} />
                                                </div>

                                                <div>
                                                    <h4 className='text-sm font-semibold text-slate-950'>
                                                        {item.title}
                                                    </h4>

                                                    <p className='mt-1 text-sm leading-6 text-slate-600'>
                                                        {item.description}
                                                    </p>
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}