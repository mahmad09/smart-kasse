import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { homePosInvetoryContent, inventoryFeatures, posFeatures } from '@/data/content';

export default function PosInventorySection() {
    return (
        <section
            id='pos'
            className='relative overflow-hidden bg-white py-20 lg:py-24'
        >
            <div className='relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8'>
                <div className='grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center'>
                    <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.45 }}
                    >
                        <div className='mb-5 inline-flex rounded-full border border-blue-100 bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700'>
                            {homePosInvetoryContent.badge}
                        </div>

                        <h2 className='text-3xl font-medium tracking-[-0.03em] text-slate-950 sm:text-4xl lg:text-5xl'>
                            <span className='block'>
                                {homePosInvetoryContent.title.line1}
                            </span>

                            <span className='font-display block italic text-blue-600'>
                                {homePosInvetoryContent.title.line2}
                            </span>
                        </h2>

                        <p className='mt-5 max-w-xl text-base leading-8 text-slate-600'>
                            {homePosInvetoryContent.description}
                        </p>

                        <div className='mt-8 grid gap-4 sm:grid-cols-2'>
                            {posFeatures.map((item, index) => {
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
                                        className='group rounded-3xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-lg hover:shadow-blue-100/50'
                                    >
                                        <div className='mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600 transition group-hover:bg-blue-600 group-hover:text-white'>
                                            <Icon size={21} />
                                        </div>

                                        <h3 className='text-sm font-semibold text-slate-950'>
                                            {item.title}
                                        </h3>

                                        <p className='mt-2 text-sm leading-6 text-slate-600'>
                                            {item.description}
                                        </p>
                                    </motion.div>
                                );
                            })}
                        </div>

                        <Link
                            to={homePosInvetoryContent.cta.path}
                            className='group mt-8 inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:border-blue-200 hover:bg-blue-50 hover:text-blue-700 hover:shadow-md'
                        >
                            {homePosInvetoryContent.cta.label}

                            <ArrowRight
                                size={16}
                                className='transition group-hover:translate-x-1'
                            />
                        </Link>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5 }}
                        className='relative'
                    >
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{
                                duration: 4,
                                repeat: Infinity,
                                ease: 'easeInOut',
                            }}
                            className='absolute -right-5 top-10 z-10 hidden rounded-2xl bg-blue-600 px-4 py-3 text-white shadow-lg shadow-blue-200/60 lg:block'
                        >
                            <p className='text-xs font-medium text-blue-100'>
                                {homePosInvetoryContent.panel.alert.label}
                            </p>
                            <p className='mt-1 text-sm font-semibold'>
                                {homePosInvetoryContent.panel.alert.value}
                            </p>
                        </motion.div>

                        <div className='rounded-[28px] border border-blue-100/80 bg-white/80 p-3 shadow-[0_20px_60px_-12px_rgba(59,130,246,0.16)] backdrop-blur-xl'>
                            <div className='overflow-hidden rounded-[22px] border border-slate-200 bg-slate-50'>
                                <div className='border-b border-slate-200 bg-white px-5 py-4'>
                                    <p className='text-sm font-semibold text-slate-950'>
                                        {homePosInvetoryContent.panel.title}
                                    </p>
                                    <p className='mt-1 text-xs text-slate-500'>
                                        {homePosInvetoryContent.panel.description}
                                    </p>
                                </div>

                                <div className='grid gap-4 p-5 sm:grid-cols-2'>
                                    {inventoryFeatures.map((item) => {
                                        const Icon = item.icon;

                                        return (
                                            <div
                                                key={item.title}
                                                className='rounded-2xl border border-slate-200 bg-white p-5 shadow-sm'
                                            >
                                                <div className='mb-5 flex items-center justify-between'>
                                                    <div className='flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600'>
                                                        <Icon size={21} />
                                                    </div>

                                                    <span className='rounded-full bg-slate-50 px-3 py-1 text-xs font-medium text-slate-500'>
                                                        Live
                                                    </span>
                                                </div>

                                                <h3 className='text-sm font-semibold text-slate-950'>
                                                    {item.title}
                                                </h3>

                                                <div className='mt-5 h-2 overflow-hidden rounded-full bg-slate-100'>
                                                    <div
                                                        className='h-full rounded-full bg-blue-500'
                                                        style={{ width: item.progress }}
                                                    />
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className='border-t border-slate-200 bg-white p-5'>
                                    <div className='rounded-2xl bg-slate-950 p-5 text-white'>
                                        <p className='text-sm font-medium text-slate-300'>
                                            {homePosInvetoryContent.panel.sales.label}
                                        </p>

                                        <div className='mt-4 flex flex-col gap-4 xs:flex-row xs:items-end xs:justify-between'>
                                            <div>
                                                <p className='text-3xl font-semibold'>
                                                    {homePosInvetoryContent.panel.sales.value}
                                                </p>
                                                <p className='mt-2 text-sm leading-6 text-slate-300'>
                                                    {homePosInvetoryContent.panel.sales.description}
                                                </p>
                                            </div>

                                            <div className='w-fit rounded-xl bg-white/10 px-4 py-3 text-sm font-semibold'>
                                                {homePosInvetoryContent.panel.sales.change}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}