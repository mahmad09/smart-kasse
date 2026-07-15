import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

import { contactInfo, siteConfig } from '@/data/siteData';
import { contactCtaSectionContent } from '@/data/content';

export default function ContactCTASection() {
    return (
        <section className='bg-white py-20 lg:py-24'>
            <div className='mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                <div className='overflow-hidden rounded-4xl border border-slate-200 bg-linear-to-br from-blue-600 to-blue-700 shadow-2xl shadow-blue-200/60'>
                    <div className='grid gap-10 p-8 lg:grid-cols-[1fr_0.85fr] lg:p-12'>
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className='mb-5 inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-blue-100'>
                                {contactCtaSectionContent.badge}
                            </div>

                            <h2 className='text-4xl font-medium tracking-[-0.03em] text-white lg:text-5xl'>
                                <span className='block'>
                                    {contactCtaSectionContent.title.line1}
                                </span>

                                <span className='font-display block italic text-blue-100'>
                                    {contactCtaSectionContent.title.line2}
                                </span>
                            </h2>

                            <p className='mt-6 max-w-xl text-base leading-8 text-blue-100'>
                                {contactCtaSectionContent.description}
                            </p>

                            <div className='mt-8 space-y-4'>
                                {contactCtaSectionContent.benefits.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.text}
                                            className='flex items-center gap-3 text-white'
                                        >
                                            <Icon size={18} />
                                            <span>{item.text}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, y: 24 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className='rounded-3xl bg-white p-6 lg:p-8'
                        >
                            <h3 className='text-2xl font-semibold text-slate-950'>
                                {contactCtaSectionContent.card.title}
                            </h3>

                            <p className='mt-3 text-sm leading-7 text-slate-600'>
                                {contactCtaSectionContent.card.description}
                            </p>

                            <div className='mt-8 space-y-4'>
                                {contactInfo.map((item) => {
                                    const Icon = item.icon;

                                    return (
                                        <div
                                            key={item.label}
                                            className='flex items-start gap-3'
                                        >
                                            <div className='flex h-10 w-10 items-center justify-center rounded-xl bg-blue-50 text-blue-600'>
                                                <Icon size={18} />
                                            </div>

                                            <div>
                                                <p className='text-xs font-semibold uppercase tracking-wider text-slate-400'>
                                                    {item.label}
                                                </p>

                                                {item.href ? (
                                                    <a
                                                        href={item.href}
                                                        className='text-sm font-medium text-slate-700 hover:text-blue-600'
                                                    >
                                                        {item.value}
                                                    </a>
                                                ) : (
                                                    <p className='text-sm font-medium text-slate-700'>
                                                        {item.value}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <Link
                                to='/contact'
                                className='group mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700'
                            >
                                {siteConfig.headerCTA.label}

                                <ArrowRight
                                    size={17}
                                    className='transition group-hover:translate-x-1'
                                />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}