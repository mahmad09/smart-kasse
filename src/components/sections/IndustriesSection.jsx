import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { homeIndustriesContent } from '@/data/content';
import { homeIndustries } from '@/data/industries';

export default function IndustriesSection() {
    return (
        <section
            id='industries'
            className='relative overflow-hidden bg-slate-50 py-20 lg:py-24'
        >
            <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                <div className='mx-auto max-w-3xl text-center'>
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45 }}
                    >
                        <div className='mx-auto mb-5 inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                            {homeIndustriesContent.badge}
                        </div>

                        <h2 className='text-3xl font-medium tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl'>
                            <span className='block'>
                                {homeIndustriesContent.title.line1}
                            </span>

                            <span className='font-display block italic text-blue-600'>
                                {homeIndustriesContent.title.line2}
                            </span>
                        </h2>

                        <p className='mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600'>
                            {homeIndustriesContent.description}
                        </p>
                    </motion.div>
                </div>

                <div className='mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                    {homeIndustries.map((industry, index) => {
                        const Icon = industry.icon;

                        return (
                            <motion.div
                                key={industry.title}
                                initial={{ opacity: 0, y: 22 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.45,
                                    delay: index * 0.05,
                                }}
                                className='group rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50'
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

                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className='mt-14 flex justify-center'
                >
                    <Link
                        to={homeIndustriesContent.cta.link}
                        className='group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md'
                    >
                        {homeIndustriesContent.cta.label}

                        <ArrowRight
                            size={16}
                            className='transition group-hover:translate-x-1'
                        />
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}