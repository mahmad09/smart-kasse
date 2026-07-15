import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

import { homeWorkflowContent, workflowSteps } from '@/data/content';

export default function WorkflowSection({ bgInvert, className }) {
    return (
        <section
            id='workflow'
            className={`relative overflow-hidden bg-slate-50 ${className ? className : 'py-10 lg:pb-24'}`}
        >
            {bgInvert ?
                <>
                    <div className='absolute inset-x-0 bottom-0 h-48 bg-linear-to-b from-transparent via-white/60 to-white' />
                    <div className='absolute left-0 top-20 h-80 w-80 rounded-full bg-blue-100/40 blur-3xl' />
                </>
                :
                <>
                    <div className='absolute inset-x-0 top-0 h-64 bg-linear-to-b from-white to-transparent' />
                    <div className='absolute -right-24 top-24 h-72 w-72 rounded-full bg-blue-100/50 blur-3xl' />
                </>
            }

            <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                <div className='grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center'>
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45 }}
                    >
                        <div className='mb-5 inline-flex rounded-full border border-blue-100 bg-white px-4 py-2 text-xs font-semibold text-blue-700 shadow-sm'>
                            {homeWorkflowContent.badge}
                        </div>

                        <h2 className='text-3xl font-medium tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl'>
                            <span className='block'>
                                {homeWorkflowContent.title.line1}
                            </span>

                            <span className='font-display block italic text-blue-600'>
                                {homeWorkflowContent.title.line2}
                            </span>
                        </h2>

                        <p className='mt-5 max-w-xl text-base leading-8 text-slate-600'>
                            {homeWorkflowContent.description}
                        </p>

                        <div className='mt-8 rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_20px_60px_-12px_rgba(59,130,246,0.12)]'>
                            <p className='text-sm font-semibold text-slate-950'>
                                {homeWorkflowContent.highlight.title}
                            </p>

                            <p className='mt-3 text-sm leading-7 text-slate-600'>
                                {homeWorkflowContent.highlight.description}
                            </p>

                            <div className='mt-5 flex flex-wrap gap-3'>
                                {homeWorkflowContent.highlight.points.map((item) => (
                                    <div
                                        key={item}
                                        className='inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3.5 py-2 text-xs font-medium text-slate-600'
                                    >
                                        <CheckCircle2
                                            size={15}
                                            className='text-blue-600'
                                        />
                                        {item}
                                    </div>
                                ))}
                            </div>

                            <Link
                                to={homeWorkflowContent.cta.path}
                                className='group mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-600 transition hover:text-blue-700'
                            >
                                {homeWorkflowContent.cta.label}

                                <ArrowRight
                                    size={16}
                                    className='transition group-hover:translate-x-1'
                                />
                            </Link>
                        </div>
                    </motion.div>

                    <div className='relative'>
                        <div className='absolute left-6 top-8 hidden h-[calc(100%-4rem)] w-px bg-blue-100 md:block' />

                        <div className='space-y-5'>
                            {workflowSteps.map((step, index) => {
                                const Icon = step.icon;

                                return (
                                    <motion.div
                                        key={step.title}
                                        initial={{ opacity: 0, x: 24 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{
                                            duration: 0.45,
                                            delay: index * 0.06,
                                        }}
                                        className='relative rounded-[28px] border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl hover:shadow-blue-100/50'
                                    >
                                        <div className='flex gap-4'>
                                            <div className='relative z-10 flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-blue-600 text-white shadow-lg shadow-blue-600/20'>
                                                <Icon size={22} />
                                            </div>

                                            <div>
                                                <div className='mb-1 text-xs font-semibold uppercase tracking-[0.18em] text-blue-600'>
                                                    Step {index + 1}
                                                </div>

                                                <h3 className='text-base font-semibold text-slate-950'>
                                                    {step.title}
                                                </h3>

                                                <p className='mt-2 text-sm leading-7 text-slate-600'>
                                                    {step.description}
                                                </p>
                                            </div>
                                        </div>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}