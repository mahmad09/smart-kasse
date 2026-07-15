import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronDown } from 'lucide-react';

import { faqs } from '@/data/faqs';
import { homeFaqContent } from '@/data/content';

export default function FAQSection({ className }) {
    const [activeIndex, setActiveIndex] = useState(0);
    const homepageFaqs = faqs.slice(0, 5);

    return (
        <section className={`relative overflow-hidden bg-slate-50 ${className ? className : "pt-20 pb-2 lg:pt-24"}`}>
            <div className='absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent via-white/60 to-white' />
            <div className='absolute left-0 top-20 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl' />

            <div className='relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8'>
                <motion.div
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45 }}
                    className='mx-auto max-w-2xl text-center'
                >
                    <div className='mx-auto mb-5 inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                        {homeFaqContent.badge}
                    </div>

                    <h2 className='text-3xl font-medium tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl'>
                        <span className='block'>
                            {homeFaqContent.title.line1}
                        </span>

                        <span className='font-display block italic text-blue-600'>
                            {homeFaqContent.title.line2}
                        </span>
                    </h2>

                    <p className='mt-5 text-base leading-8 text-slate-600'>
                        {homeFaqContent.description}
                    </p>
                </motion.div>

                <div className='mt-12 space-y-4'>
                    {homepageFaqs.map((faq, index) => {
                        const isActive = activeIndex === index;

                        return (
                            <motion.div
                                key={faq.question}
                                initial={{ opacity: 0, y: 16 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    duration: 0.35,
                                    delay: index * 0.04,
                                }}
                                className='overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm'
                            >
                                <button
                                    type='button'
                                    onClick={() => setActiveIndex(isActive ? null : index)}
                                    className='flex w-full items-center justify-between gap-4 px-5 py-5 text-left'
                                >
                                    <span className='text-sm font-semibold text-slate-950 sm:text-base'>
                                        {faq.question}
                                    </span>

                                    <ChevronDown
                                        size={18}
                                        className={`shrink-0 text-slate-500 transition ${isActive ? 'rotate-180 text-blue-600' : ''
                                            }`}
                                    />
                                </button>

                                <AnimatePresence initial={false}>
                                    {isActive && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.22 }}
                                        >
                                            <div className='border-t border-slate-100 px-5 pb-5 pt-4'>
                                                <p className='text-sm leading-7 text-slate-600'>
                                                    {faq.answer}
                                                </p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>

                <div className='mt-12 flex justify-center'>
                    <Link
                        to={homeFaqContent.cta.path}
                        className='group inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md'
                    >
                        {homeFaqContent.cta.label}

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