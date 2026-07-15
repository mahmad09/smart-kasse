import { motion } from 'framer-motion';
import { privacyContent } from '@/data/content';
import SEO from '@/components/SEO';
import { seo } from '@/data/seo';

const PrivacyPage = () => {
    return (
        <>
            <SEO {...seo.privacy} />

            <section className='relative overflow-hidden bg-white py-20 lg:py-24'>
                <div className='absolute inset-x-0 top-0 z-0 h-130 bg-linear-to-b from-blue-600/50 via-white to-transparent' />

                <div className='relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8'>
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className='mx-auto max-w-3xl text-center'
                    >
                        <div className='mx-auto mb-5 inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                            {privacyContent.hero.badge}
                        </div>

                        <h1 className='text-4xl font-medium tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-6xl'>
                            <span className='block'>
                                {privacyContent.hero.title.line1}
                            </span>

                            <span className='font-display block italic text-blue-600'>
                                {privacyContent.hero.title.line2}
                            </span>
                        </h1>

                        <p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg'>
                            {privacyContent.hero.description}
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45, delay: 0.1 }}
                        className='mt-16 rounded-4xl border border-slate-200 bg-white p-6 shadow-sm lg:p-10'
                    >
                        <div
                            className='prose prose-slate max-w-none prose-headings:font-semibold prose-headings:tracking-tight prose-headings:text-slate-950 prose-h2:mt-10 prose-h2:text-2xl prose-p:leading-8 prose-p:text-slate-600 prose-li:text-slate-600 prose-a:text-blue-600 hover:prose-a:text-blue-700 marker:text-blue-600'
                            dangerouslySetInnerHTML={{
                                __html: privacyContent.html,
                            }}
                        />

                        <div className='mt-10 border-t border-slate-200 pt-6'>
                            <p className='text-sm text-slate-500'>
                                {privacyContent.lastUpdated}
                            </p>
                        </div>
                    </motion.div>
                </div>
            </section>
        </>
    );
};

export default PrivacyPage;