import { motion } from 'framer-motion';
import { Link } from "react-router-dom";

import ContactCTASection from "@/components/sections/ContactCTASection";
import WorkflowSection from "@/components/sections/WorkflowSection";

import { featuresContent } from "@/data/content";
import { coreFeatures } from '@/data/features';

import { ArrowRight } from "lucide-react";
import SEO from '@/components/SEO';
import { seo } from '@/data/seo';

const FeaturesPage = () => {
    const groupedFeatures = coreFeatures.reduce((groups, feature) => {
        const groupName = feature.group || 'Other Features';
        if (!groups[groupName]) {
            groups[groupName] = [];
        }
        groups[groupName].push(feature);
        return groups;
    }, {});

    return (
        <>
            <SEO {...seo.features} />

            <section className='relative overflow-hidden bg-white py-20 lg:py-24'>
                <div className='absolute inset-x-0 top-0 z-0 h-130 bg-linear-to-b from-blue-600/50 via-white to-transparent' />
                <div className='relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                    <div className='mx-auto max-w-3xl text-center'>
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.45 }}
                        >
                            <div className='mx-auto mb-5 inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                                {featuresContent.badge}
                            </div>
                            <h1 className='text-4xl font-medium tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-6xl'>
                                <span className='block'>
                                    {featuresContent.title.line1}
                                </span>
                                <span className='font-display block italic text-blue-600'>
                                    {featuresContent.title.line2}
                                </span>
                            </h1>
                            <p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg'>
                                {featuresContent.description}
                            </p>
                        </motion.div>
                    </div>
                    <div className='mt-16 space-y-16'>
                        {Object.entries(groupedFeatures).map(
                            ([groupName, features], groupIndex) => (
                                <motion.div
                                    key={groupName}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.45,
                                        delay: groupIndex * 0.05,
                                    }}
                                >
                                    <div className='mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between'>
                                        <div>
                                            <div className="h-0.5 w-16 rounded-full bg-linear-to-r from-slate-900 via-blue-500 to-blue-600" />
                                            <h2 className='mt-2 text-2xl font-semibold tracking-tight text-slate-950'>
                                                {groupName}
                                            </h2>
                                        </div>
                                        <p className='text-sm text-slate-500'>
                                            {features.length} {featuresContent.featuresIncluded}
                                        </p>
                                    </div>
                                    <div className='grid gap-5 sm:grid-cols-2 lg:grid-cols-3'>
                                        {features.map((feature, index) => {
                                            const Icon = feature.icon;
                                            return (
                                                <motion.div
                                                    key={feature.title}
                                                    initial={{ opacity: 0, y: 18 }}
                                                    whileInView={{ opacity: 1, y: 0 }}
                                                    viewport={{ once: true }}
                                                    transition={{
                                                        duration: 0.35,
                                                        delay: index * 0.04,
                                                    }}
                                                    className='group rounded-[26px] border border-slate-200 bg-white p-6 transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/60'
                                                >
                                                    <div className='mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-white text-blue-600 shadow-sm transition group-hover:bg-blue-600 group-hover:text-white'>
                                                        <Icon size={22} />
                                                    </div>
                                                    <h3 className='text-base font-semibold text-slate-950'>
                                                        {feature.title}
                                                    </h3>
                                                    <p className='mt-3 text-sm leading-7 text-slate-600'>
                                                        {feature.description}
                                                    </p>
                                                </motion.div>
                                            );
                                        })}
                                    </div>
                                </motion.div>
                            )
                        )}
                    </div>
                    <div className='mt-14 flex justify-center'>
                        <Link
                            to={featuresContent.cta.link}
                            className='group inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-blue-600/15 transition hover:bg-blue-700'
                        >
                            {featuresContent.cta.label}
                            <ArrowRight
                                size={16}
                                className='transition group-hover:translate-x-1'
                            />
                        </Link>
                    </div>
                </div>
            </section>

            <WorkflowSection bgInvert className={'pt-20 pb-2 lg:pt-24'} />
            <ContactCTASection />
        </>
    );
};

export default FeaturesPage;