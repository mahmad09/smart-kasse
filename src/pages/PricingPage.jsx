import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

import { siteConfig } from '@/data/siteData';
import { pricingPageContent } from '@/data/content';

import { ArrowRight, CheckCircle2, ShieldCheck } from 'lucide-react';

import ContactCTASection from '@/components/sections/ContactCTASection';
import SEO from '@/components/SEO';
import { seo } from '@/data/seo';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://app.smartkasse.dk';
const pricingUrl = `${API_BASE_URL}/website-api/get-pricing`;

const PricingPage = () => {
    const [plans, setPlans] = useState([]);
    const [plansLoading, setPlansLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const formatCurrency = (value) => {
        const amount = Number(value || 0);

        try {
            return new Intl.NumberFormat('da-DK', {
                style: 'currency',
                currency: 'DKK',
                maximumFractionDigits: amount % 1 === 0 ? 0 : 2,
            }).format(amount);
        } catch {
            return `${amount} DKK`;
        }
    };

    const formatLimit = (value) => {
        if (value === null || value === undefined || value === '') {
            return pricingPageContent.plans.unlimited;
        }

        if (Number(value) < 0) {
            return pricingPageContent.plans.unlimited;
        }

        return value;
    };

    const getPlanFeatures = (plan) => {
        return pricingPageContent.planFeatures.map((feature) => ({
            label: feature.label,
            value: formatLimit(plan[feature.key]),
        }));
    };

    const isFeaturedPlan = (plan) => {
        const name = String(plan.name || '').toLowerCase();
        return (
            plan.is_popular ||
            name.includes('business') ||
            name.includes('pro')
        );
    };

    useEffect(() => {
        const getPlans = async () => {
            setPlansLoading(true);
            setErrorMessage('');

            try {
                const response = await fetch(pricingUrl, {
                    method: 'GET',
                    headers: {
                        Accept: 'application/json',
                    },
                });

                if (!response.ok) {
                    throw new Error(pricingPageContent.plans.loadFailed);
                }

                const data = await response.json();

                setPlans(Array.isArray(data) ? data : data.data || data.items || []);
            } catch (error) {
                setPlans([]);
                setErrorMessage(error.message || pricingPageContent.plans.loadFailed);
            } finally {
                setPlansLoading(false);
            }
        };

        getPlans();
    }, []);

    return (
        <>
            <SEO {...seo.pricing} />

            <section className='relative overflow-hidden bg-white py-20 lg:py-24'>
                <div className='absolute inset-x-0 top-0 z-0 h-130 bg-linear-to-b from-blue-600/50 via-white to-transparent' />

                <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.45 }}
                        className='mx-auto max-w-3xl text-center'
                    >
                        <div className='mx-auto mb-5 inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                            {pricingPageContent.hero.badge}
                        </div>

                        <h1 className='text-4xl font-medium tracking-[-0.03em] text-slate-950 sm:text-5xl lg:text-6xl'>
                            <span className='block'>
                                {pricingPageContent.hero.title.line1}
                            </span>

                            <span className='font-display block italic text-blue-600'>
                                {pricingPageContent.hero.title.line2}
                            </span>
                        </h1>

                        <p className='mx-auto mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg'>
                            {pricingPageContent.hero.description}
                        </p>

                        <div className='mt-8 flex flex-wrap justify-center gap-3'>
                            {pricingPageContent.hero.highlights.map((item) => (
                                <div
                                    key={item}
                                    className='inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600'
                                >
                                    <CheckCircle2
                                        size={15}
                                        className='text-blue-600'
                                    />
                                    {item}
                                </div>
                            ))}
                        </div>
                    </motion.div>

                    {plansLoading && (
                        <div className='mt-16 grid gap-6 lg:grid-cols-3'>
                            {[1, 2, 3].map((item) => (
                                <div
                                    key={item}
                                    className='rounded-4xl border border-slate-200 bg-white p-7 shadow-sm'
                                >
                                    <div className='h-8 w-36 animate-pulse rounded-xl bg-slate-100' />
                                    <div className='mt-5 h-4 w-full animate-pulse rounded-xl bg-slate-100' />
                                    <div className='mt-8 h-10 w-28 animate-pulse rounded-xl bg-slate-100' />
                                    <div className='mt-8 space-y-4'>
                                        {[1, 2, 3, 4, 5].map((row) => (
                                            <div
                                                key={row}
                                                className='h-4 animate-pulse rounded-xl bg-slate-100'
                                            />
                                        ))}
                                    </div>
                                    <div className='mt-10 h-12 w-full animate-pulse rounded-xl bg-slate-100' />
                                </div>
                            ))}
                        </div>
                    )}

                    {!plansLoading && errorMessage && (
                        <div className='mx-auto mt-16 max-w-2xl rounded-3xl border border-red-200 bg-red-50 p-6 text-center text-sm font-semibold text-red-700'>
                            {errorMessage}
                        </div>
                    )}

                    {!plansLoading && plans.length === 0 && !errorMessage && (
                        <div className='mx-auto mt-16 max-w-2xl rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center'>
                            <h3 className='text-lg font-semibold text-slate-950'>
                                {pricingPageContent.plans.noPlans}
                            </h3>

                            <p className='mt-3 text-sm leading-7 text-slate-600'>
                                {pricingPageContent.plans.noPlansText}
                            </p>
                        </div>
                    )}

                    {!plansLoading && plans.length > 0 && (
                        <div className='mt-16 grid gap-6 lg:grid-cols-3'>
                            {plans.map((plan, index) => {
                                const featured = isFeaturedPlan(plan);

                                return (
                                    <motion.article
                                        key={plan.id || plan.name}
                                        initial={{ opacity: 0, y: 22 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.4,
                                            delay: index * 0.06,
                                        }}
                                        className={`relative flex h-full flex-col rounded-4xl border p-7 shadow-sm transition hover:-translate-y-1 hover:shadow-xl ${featured
                                            ? 'border-blue-200 bg-slate-950 text-white shadow-blue-100/60'
                                            : 'border-slate-200 bg-white text-slate-950 hover:border-blue-200 hover:shadow-blue-100/60'
                                            }`}
                                    >
                                        {featured && (
                                            <div className='absolute -top-3 right-6 inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-1.5 text-xs font-semibold text-white shadow-lg shadow-blue-600/20'>
                                                <ShieldCheck size={14} />
                                                {pricingPageContent.plans.popular}
                                            </div>
                                        )}

                                        <h2 className='text-2xl font-semibold tracking-tight'>
                                            {plan.name}
                                        </h2>

                                        {plan.description && (
                                            <p
                                                className={`mt-3 text-sm leading-7 ${featured
                                                    ? 'text-slate-300'
                                                    : 'text-slate-600'
                                                    }`}
                                            >
                                                {plan.description}
                                            </p>
                                        )}

                                        <div className='mt-8 border-b border-current/10 pb-8'>
                                            <p className='text-4xl font-semibold tracking-tight'>
                                                {formatCurrency(plan.price)}
                                            </p>

                                            <p
                                                className={`mt-2 text-sm ${featured
                                                    ? 'text-slate-300'
                                                    : 'text-slate-500'
                                                    }`}
                                            >
                                                /{plan.period || 'month'}
                                            </p>
                                        </div>

                                        <ul className='mt-8 flex-1 space-y-4'>
                                            {getPlanFeatures(plan).map((feature) => (
                                                <li
                                                    key={feature.label}
                                                    className='flex items-start justify-between gap-4'
                                                >
                                                    <div className='flex items-start gap-3'>
                                                        <CheckCircle2
                                                            size={17}
                                                            className={`mt-0.5 shrink-0 ${featured ? 'text-blue-400' : 'text-blue-600'
                                                                }`}
                                                        />

                                                        <span
                                                            className={`text-sm ${featured ? 'text-slate-200' : 'text-slate-600'
                                                                }`}
                                                        >
                                                            {feature.label}
                                                        </span>
                                                    </div>

                                                    <span
                                                        className={`rounded-full px-3 py-1 text-xs font-semibold ${featured
                                                            ? 'bg-white/10 text-white'
                                                            : 'bg-slate-100 text-slate-700'
                                                            }`}
                                                    >
                                                        {feature.value}
                                                    </span>
                                                </li>
                                            ))}
                                        </ul>

                                        <Link
                                            to={siteConfig.headerCTA.path}
                                            className={`group mt-10 inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition ${featured
                                                ? 'bg-blue-600 text-white hover:bg-blue-500'
                                                : 'bg-blue-600 text-white shadow-lg shadow-blue-600/15 hover:bg-blue-700'
                                                }`}
                                        >
                                            {pricingPageContent.plans.button}

                                            <ArrowRight
                                                size={16}
                                                className='transition group-hover:translate-x-1'
                                            />
                                        </Link>
                                    </motion.article>
                                );
                            })}
                        </div>
                    )}
                </div>
            </section>

            <section className='relative overflow-hidden bg-slate-50 pt-20 lg:pt-24'>
                <div className='absolute inset-x-0 bottom-0 h-24 bg-linear-to-b from-transparent via-white/60 to-white' />

                <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                    <div className='grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center'>
                        <motion.div
                            initial={{ opacity: 0, y: 18 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.45 }}
                        >
                            <div className='mb-5 inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                                {pricingPageContent.included.badge}
                            </div>

                            <h2 className='text-3xl font-medium tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl'>
                                <span className='block'>
                                    {pricingPageContent.included.title.line1}
                                </span>

                                <span className='font-display block italic text-blue-600'>
                                    {pricingPageContent.included.title.line2}
                                </span>
                            </h2>

                            <p className='mt-5 max-w-xl text-base leading-8 text-slate-600'>
                                {pricingPageContent.included.description}
                            </p>
                        </motion.div>

                        <div className='grid gap-4 sm:grid-cols-2'>
                            {pricingPageContent.included.items.map((item, index) => (
                                <motion.div
                                    key={item}
                                    initial={{ opacity: 0, y: 18 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{
                                        duration: 0.35,
                                        delay: index * 0.04,
                                    }}
                                    className='flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm'
                                >
                                    <CheckCircle2
                                        size={18}
                                        className='shrink-0 text-blue-600'
                                    />

                                    <span className='text-sm font-medium text-slate-700'>
                                        {item}
                                    </span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <ContactCTASection />
        </>
    );
};

export default PricingPage;