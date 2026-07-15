import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { homeFeaturesContent } from '@/data/content';
import { homeFeatures } from '@/data/features';

export default function FeaturesSection() {
    return (
        <section
            id='features'
            className='relative overflow-hidden bg-white py-20 lg:py-24'
        >
            <div className='absolute inset-x-0 top-0 h-60 bg-linear-to-b from-slate-50 to-white' />

            <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                <div className='mx-auto max-w-3xl text-center'>
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45 }}
                    >
                        <div className='mx-auto mb-5 inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700'>
                            {homeFeaturesContent.badge}
                        </div>

                        <h2 className='text-3xl font-medium tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl'>
                            <span className='block'>
                                {homeFeaturesContent.title.line1}
                            </span>

                            <span className='font-display block italic text-blue-600'>
                                {homeFeaturesContent.title.line2}
                            </span>
                        </h2>

                        <p className='mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600'>
                            {homeFeaturesContent.description}
                        </p>
                    </motion.div>
                </div>

                <div className='mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                    {homeFeatures.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <motion.div
                                key={feature.title}
                                initial={{ opacity: 0, y: 22 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.45,
                                    delay: index * 0.05,
                                }}
                                className='group rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/60'
                            >
                                <div className='mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white'>
                                    <Icon size={22} />
                                </div>

                                <h3 className='text-base font-semibold text-slate-950'>
                                    {feature.title}
                                </h3>

                                <p className='mt-3 text-sm leading-7 text-slate-600'>
                                    {feature.shortDescription}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>

                <div className='mt-14 rounded-4xl border border-blue-100 bg-linear-to-r from-blue-50 via-white to-white p-8 text-center'>
                    <h3 className='text-2xl font-semibold text-slate-950'>
                        {homeFeaturesContent.cta.title}
                    </h3>

                    <p className='mx-auto mt-3 max-w-2xl text-slate-600'>
                        {homeFeaturesContent.cta.description}
                    </p>

                    <Link
                        to={homeFeaturesContent.cta.path}
                        className='group mt-6 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-700'
                    >
                        {homeFeaturesContent.cta.label}

                        <ArrowRight
                            size={16}
                            className='transition group-hover:translate-x-1'
                        />
                    </Link>
                </div>
            </div>
        </section>
    );
}