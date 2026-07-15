import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

import ContactCTASection from '@/components/sections/ContactCTASection';

import { trustPoints } from '@/data/siteData';
import { testimonials } from '@/data/testimonials';
import { testimonialsContent } from '@/data/content';
import SEO from '@/components/SEO';
import { seo } from '@/data/seo';

const TestimonialsPage = () => {
    return (
        <>
            <SEO {...seo.testimonials} />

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
                                {testimonialsContent.hero.badge}
                            </div>

                            <h1 className='text-4xl font-medium tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-6xl'>
                                <span className='block'>
                                    {testimonialsContent.hero.title.line1}
                                </span>

                                <span className='font-display block italic text-blue-600'>
                                    {testimonialsContent.hero.title.line2}
                                </span>
                            </h1>

                            <p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg'>
                                {testimonialsContent.hero.description}
                            </p>
                        </motion.div>
                    </div>

                    {testimonials.length > 0 ?
                        <div className='mt-16 grid gap-6 lg:grid-cols-3'>
                            {testimonials.map((testimonial, index) => (
                                <motion.div
                                    key={testimonial.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.4,
                                        delay: index * 0.05,
                                    }}
                                    className='rounded-4xl border border-slate-200 bg-white p-7 shadow-sm'
                                >
                                    <div className='mb-5 flex items-center justify-between'>
                                        <div className='flex gap-1'>
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <Star
                                                    key={star}
                                                    size={16}
                                                    className='fill-blue-500 text-blue-500'
                                                />
                                            ))}
                                        </div>

                                        <Quote
                                            size={22}
                                            className='text-blue-200'
                                        />
                                    </div>

                                    <p className='leading-8 text-slate-600'>
                                        "{testimonial.quote}"
                                    </p>

                                    <div className='mt-6 border-t border-slate-100 pt-5'>
                                        <p className='font-semibold text-slate-950'>
                                            {testimonial.name}
                                        </p>

                                        <p className='mt-1 text-sm text-slate-500'>
                                            {testimonial.business}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                        :
                        <span className='mt-16 flex justify-center text-center w-full'>
                            {testimonialsContent.comingsoon}
                        </span>
                    }
                </div>
            </section>

            <section className='relative overflow-hidden bg-slate-50 pt-20 pb-2 lg:pt-24'>
                <div className='absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent via-white/60 to-white' />
                <div className='absolute left-0 top-20 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl' />

                <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                    <div className='mx-auto max-w-3xl text-center'>
                        <div className='mx-auto mb-5 inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                            {testimonialsContent.benefits.badge}
                        </div>

                        <h2 className='text-3xl font-medium tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl'>
                            <span className='block'>
                                {testimonialsContent.benefits.title.line1}
                            </span>

                            <span className='font-display block italic text-blue-600'>
                                {testimonialsContent.benefits.title.line2}
                            </span>
                        </h2>

                        <p className='mx-auto mt-5 max-w-2xl text-base leading-8 text-slate-600'>
                            {testimonialsContent.benefits.description}
                        </p>
                    </div>

                    <div className='mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4'>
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
            </section>

            <ContactCTASection />
        </>
    );
};

export default TestimonialsPage;