import { motion } from 'framer-motion';

import ContactCTASection from '@/components/sections/ContactCTASection';

import { trustPoints, siteConfig } from '@/data/siteData';
import { aboutContent } from '@/data/content';
import SEO from '@/components/SEO';
import { seo } from '@/data/seo';

const AboutPage = () => {
    return (
        <>
            <SEO {...seo.about} />

            <section className='relative overflow-hidden bg-white py-20 lg:py-24'>
                <div className='absolute inset-x-0 top-0 z-0 h-130 bg-linear-to-b from-blue-600/50 via-white to-transparent' />

                <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                    <div className='mx-auto max-w-3xl text-center'>
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45 }}
                        >
                            <div className='mx-auto mb-5 inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                                {aboutContent.hero.badge}
                            </div>

                            <h1 className='text-4xl font-medium tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-6xl'>
                                <span className='block'>
                                    {aboutContent.hero.title.line1}
                                </span>

                                <span className='font-display block italic text-blue-600'>
                                    {aboutContent.hero.title.line2}
                                </span>
                            </h1>

                            <p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg'>
                                {aboutContent.hero.description}
                            </p>
                        </motion.div>
                    </div>

                    <div className='mx-auto mt-20 max-w-4xl'>
                        <div className='rounded-4xl border border-slate-200 bg-white p-8 shadow-sm lg:p-10'>
                            <h2 className='text-2xl font-semibold text-slate-950'>
                                {aboutContent.mission.title}
                            </h2>

                            <p className='mt-5 leading-8 text-slate-600'>
                                {aboutContent.mission.description}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <section className='bg-slate-50 py-20'>
                <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                    <div className='mx-auto max-w-3xl text-center'>
                        <h2 className='text-3xl font-medium tracking-[-0.03em] text-slate-950 sm:text-4xl'>
                            {aboutContent.why.title}
                        </h2>
                    </div>

                    <div className='mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
                        {aboutContent.why.items.map((item) => (
                            <div
                                key={item.title}
                                className='rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm'
                            >
                                <h3 className='text-base font-semibold text-slate-950'>
                                    {item.title}
                                </h3>

                                <p className='mt-3 text-sm leading-7 text-slate-600'>
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <section className='bg-white pt-20'>
                <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                    <div className='grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center'>
                        <div>
                            <h2 className='text-3xl font-medium tracking-[-0.03em] text-slate-950 sm:text-4xl'>
                                {aboutContent.audience.title}
                            </h2>

                            <p className='mt-5 leading-8 text-slate-600'>
                                {aboutContent.audience.description}
                            </p>
                        </div>

                        <div className='grid gap-4 sm:grid-cols-2'>
                            {aboutContent.audience.types.map((item) => (
                                <div
                                    key={item}
                                    className='rounded-2xl border border-slate-200 bg-slate-50 px-5 py-4 text-sm font-medium text-slate-700'
                                >
                                    {item}
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className='mt-20 grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
                        {trustPoints.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.title}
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
                                </div>
                            );
                        })}
                    </div>

                    <div className='mt-14 text-center'>
                        <p className='text-sm text-slate-500'>
                            {siteConfig.name} • {siteConfig.market}
                        </p>
                    </div>
                </div>
            </section>

            <ContactCTASection />
        </>
    );
};

export default AboutPage;