import { useState } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

import ContactCTASection from '@/components/sections/ContactCTASection';
import { faqs } from '@/data/faqs';
import { faqPageContent } from '@/data/content';
import SEO from '@/components/SEO';
import { seo } from '@/data/seo';

const FAQPage = () => {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <>
            <SEO {...seo.faq} faqs={faqs} />

            <section className='relative overflow-hidden bg-white pt-20 pb-2 lg:pt-24'>
                <div className='absolute inset-x-0 top-0 z-0 h-130 bg-linear-to-b from-blue-600/50 via-white to-transparent' />

                <div className='relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8'>
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className='mx-auto max-w-3xl text-center'
                    >
                        <div className='mx-auto mb-5 inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                            {faqPageContent.hero.badge}
                        </div>

                        <h1 className='text-4xl font-medium tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-6xl'>
                            <span className='block'>
                                {faqPageContent.hero.title.line1}
                            </span>

                            <span className='font-display block italic text-blue-600'>
                                {faqPageContent.hero.title.line2}
                            </span>
                        </h1>

                        <p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg'>
                            {faqPageContent.hero.description}
                        </p>
                    </motion.div>

                    <div className='mt-16 space-y-4'>
                        {faqs.map((faq, index) => {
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
                                        onClick={() =>
                                            setActiveIndex(
                                                isActive ? null : index
                                            )
                                        }
                                        className='flex w-full items-center justify-between gap-4 px-6 py-5 text-left'
                                    >
                                        <span className='text-sm font-semibold text-slate-950 sm:text-base'>
                                            {faq.question}
                                        </span>

                                        <ChevronDown
                                            size={18}
                                            className={`shrink-0 transition ${isActive
                                                ? 'rotate-180 text-blue-600'
                                                : 'text-slate-500'
                                                }`}
                                        />
                                    </button>

                                    {isActive && (
                                        <div className='border-t border-slate-100 px-6 pb-5 pt-4'>
                                            <p className='text-sm leading-7 text-slate-600'>
                                                {faq.answer}
                                            </p>
                                        </div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <ContactCTASection />
        </>
    );
};

export default FAQPage;