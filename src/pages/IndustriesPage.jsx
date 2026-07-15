import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

import ContactCTASection from '@/components/sections/ContactCTASection';

import { trustPoints } from '@/data/siteData';
import { industries } from '@/data/industries';
import { industriesPageContent } from '@/data/content';
import SEO from '@/components/SEO';
import { seo } from '@/data/seo';

const IndustriesPage = () => {
    return (
        <>
            <SEO {...seo.industries} />
            <section className='relative overflow-hidden bg-white py-20 lg:py-24'>
                <div className='absolute inset-x-0 top-0 z-0 h-130 bg-linear-to-b from-blue-600/50 via-white to-transparent' />

                <div className='relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className='mx-auto max-w-3xl text-center'
                    >
                        <div className='mx-auto mb-5 inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                            {industriesPageContent.hero.badge}
                        </div>

                        <h1 className='text-4xl font-medium tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-6xl'>
                            <span className='block'>
                                {industriesPageContent.hero.title.line1}
                            </span>

                            <span className='font-display block italic text-blue-600'>
                                {industriesPageContent.hero.title.line2}
                            </span>
                        </h1>

                        <p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg'>
                            {industriesPageContent.hero.description}
                        </p>

                        <div className='mt-8 flex flex-wrap justify-center gap-3'>
                            {industriesPageContent.hero.highlights.map((item) => (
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

                    <div className='mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                        {industries.map((industry, index) => {
                            const Icon = industry.icon;

                            return (
                                <motion.div
                                    key={industry.title}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.04,
                                    }}
                                    className='group rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/60'
                                >
                                    <div className='mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white'>
                                        <Icon size={22} />
                                    </div>

                                    <h3 className='text-lg font-semibold text-slate-950'>
                                        {industry.title}
                                    </h3>

                                    <p className='mt-3 text-sm leading-7 text-slate-600'>
                                        {industry.description}
                                    </p>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <section className='relative overflow-hidden bg-slate-50 pt-20 pb-2 lg:pt-24'>
                <div className='absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent via-white/60 to-white' />
                <div className='absolute left-0 top-20 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl' />

                <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                    <div className='grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center'>
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45 }}
                        >
                            <div className='mb-5 inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                                {industriesPageContent.trust.badge}
                            </div>

                            <h2 className='text-3xl font-medium tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl'>
                                <span className='block'>
                                    {industriesPageContent.trust.title.line1}
                                </span>

                                <span className='font-display block italic text-blue-600'>
                                    {industriesPageContent.trust.title.line2}
                                </span>
                            </h2>

                            <p className='mt-5 max-w-xl text-base leading-8 text-slate-600'>
                                {industriesPageContent.trust.description}
                            </p>

                            <Link
                                to={industriesPageContent.cta.path}
                                className='group mt-8 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700'
                            >
                                {industriesPageContent.cta.label}

                                <ArrowRight
                                    size={16}
                                    className='transition group-hover:translate-x-1'
                                />
                            </Link>
                        </motion.div>

                        <div className='grid gap-5 sm:grid-cols-2'>
                            {trustPoints.map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <motion.div
                                        key={item.title}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.4,
                                            delay: index * 0.05,
                                        }}
                                        className='rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm'
                                    >
                                        <div className='mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600'>
                                            <Icon size={22} />
                                        </div>

                                        <h3 className='text-base font-semibold text-slate-950'>
                                            {item.title}
                                        </h3>

                                        <p className='mt-3 text-sm leading-7 text-slate-600'>
                                            {item.description}
                                        </p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </section>

            <ContactCTASection />
        </>
    );
};

export default IndustriesPage;