import { motion } from 'framer-motion';

import FAQSection from '@/components/sections/FAQSection';

import { contactInfo } from '@/data/siteData';
import { contactPageContent } from '@/data/content';
import SEO from '@/components/SEO';
import { seo } from '@/data/seo';

const ContactPage = () => {
    return (
        <>
            <SEO {...seo.contact} />

            <section className='relative overflow-hidden bg-white py-20 lg:py-24'>
                <div className='absolute inset-x-0 top-0 z-0 h-130 bg-linear-to-b from-blue-600/50 via-white to-transparent' />

                <div className='relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8'>
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className='text-center'
                    >
                        <div className='mx-auto mb-5 inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                            {contactPageContent.badge}
                        </div>

                        <h1 className='text-4xl font-medium tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-6xl'>
                            <span className='block'>
                                {contactPageContent.title.line1}
                            </span>

                            <span className='font-display block italic text-blue-600'>
                                {contactPageContent.title.line2}
                            </span>
                        </h1>

                        <p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg'>
                            {contactPageContent.description}
                        </p>
                    </motion.div>

                    <div className='mt-16 grid gap-5 md:grid-cols-3'>
                        {contactInfo.map((item) => {
                            const Icon = item.icon;

                            return (
                                <div
                                    key={item.label}
                                    className='rounded-[28px] border border-slate-200 bg-white p-6 text-center shadow-sm'
                                >
                                    <div className='mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-50 text-blue-600'>
                                        <Icon size={22} />
                                    </div>

                                    <h3 className='text-sm font-semibold text-slate-950'>
                                        {item.label}
                                    </h3>

                                    <div className='mt-2 text-sm text-slate-600'>
                                        {item.href ? (
                                            <a
                                                href={item.href}
                                                className='hover:text-blue-600'
                                            >
                                                {item.value}
                                            </a>
                                        ) : (
                                            item.value
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            <FAQSection className={'py-20 lg:py-24'} />
        </>
    );
};

export default ContactPage;