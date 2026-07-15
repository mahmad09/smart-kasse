import { motion } from 'framer-motion';
import {
    CheckCircle2,
    Clock3,
    Download,
} from 'lucide-react';

import ContactCTASection from '@/components/sections/ContactCTASection';
import { appsPageContent } from '@/data/content';
import SEO from '@/components/SEO';
import { seo } from '@/data/seo';

const AppsPage = () => {
    return (
        <>
            <SEO {...seo.apps} />

            <section className='relative overflow-hidden bg-white pt-20 pb-10 lg:pt-24'>
                <div className='absolute inset-x-0 top-0 z-0 h-130 bg-linear-to-b from-blue-600/50 via-white to-transparent' />

                <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className='mx-auto max-w-3xl text-center'
                    >
                        <div className='mx-auto mb-5 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                            <Clock3 size={15} />
                            {appsPageContent.hero.badge}
                        </div>

                        <h1 className='text-4xl font-medium tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-6xl'>
                            <span className='block'>
                                {appsPageContent.hero.title.line1}
                            </span>

                            <span className='font-display block italic text-blue-600'>
                                {appsPageContent.hero.title.line2}
                            </span>
                        </h1>

                        <p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg'>
                            {appsPageContent.hero.description}
                        </p>

                        <div className='mt-8 flex flex-wrap justify-center gap-3'>
                            {appsPageContent.hero.highlights.map((item) => (
                                <div
                                    key={item}
                                    className='inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600'
                                >
                                    <CheckCircle2
                                        size={15}
                                        className='text-blue-600'
                                    />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    <div className='mt-16 grid gap-6 sm:grid-cols-2'>
                        {appsPageContent.platforms.map((platform, index) => {
                            const Icon = platform.icon;

                            return (
                                <motion.article
                                    key={platform.id}
                                    initial={{ opacity: 0, y: 24 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.06,
                                    }}
                                    className='group relative overflow-hidden rounded-4xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/60'
                                >
                                    <div className='absolute right-5 top-5 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-500'>
                                        Coming Soon
                                    </div>

                                    <div className='mb-6 flex items-center gap-3'>
                                        <div className='flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600'>
                                            <Icon size={23} />
                                        </div>

                                        <div>
                                            <h2 className='text-base font-semibold text-slate-950'>
                                                {platform.name}
                                            </h2>

                                            <p className='mt-0.5 text-xs text-slate-500'>
                                                {platform.type}
                                            </p>
                                        </div>
                                    </div>

                                    <div className='mb-5 space-y-2 opacity-60'>
                                        <div className='h-2.5 w-full rounded-full bg-slate-100' />
                                        <div className='h-2.5 w-11/12 rounded-full bg-slate-100' />
                                        <div className='h-2.5 w-4/5 rounded-full bg-slate-100' />
                                    </div>

                                    <p className='text-sm leading-7 text-slate-600'>
                                        {platform.description}
                                    </p>

                                    <div className='mt-5 rounded-2xl bg-slate-50 p-4'>
                                        <p className='mb-1 text-[10px] font-semibold uppercase tracking-widest text-slate-400'>
                                            Status
                                        </p>

                                        <p className='text-xs leading-6 text-slate-500'>
                                            {platform.status}
                                        </p>
                                    </div>

                                    <button
                                        type='button'
                                        disabled
                                        className='mt-6 inline-flex cursor-not-allowed items-center gap-2 rounded-xl border border-slate-200 bg-slate-100 px-5 py-2.5 text-sm font-semibold text-slate-400'
                                    >
                                        <Download size={16} />
                                        Download unavailable
                                    </button>
                                </motion.article>
                            );
                        })}
                    </div>
                </div>
            </section>

            <ContactCTASection />
        </>
    );
};

export default AppsPage;