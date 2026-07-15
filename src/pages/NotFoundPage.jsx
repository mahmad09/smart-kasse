import { Link } from 'react-router-dom';
import { ArrowLeft, SearchX } from 'lucide-react';
import SEO from '@/components/SEO';

const NotFoundPage = () => {
    return (
        <>
            <SEO
                title="Page Not Found | SmartKasse"
                description="The page you are looking for could not be found."
                noIndex
            />
            <section className='relative overflow-hidden h-screen bg-white py-24 lg:py-32'>
                <div className='absolute inset-x-0 top-0 h-120 bg-linear-to-b from-blue-600/50 via-white to-transparent' />

                <div className='relative mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8'>
                    <div className='mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-blue-50 text-blue-600'>
                        <SearchX size={42} />
                    </div>

                    <div className='mt-8 text-7xl font-bold tracking-tight text-slate-950'>
                        404
                    </div>

                    <h1 className='mt-4 text-3xl font-semibold text-slate-950 sm:text-4xl'>
                        Page not found
                    </h1>

                    <p className='mx-auto mt-5 max-w-xl text-base leading-8 text-slate-600'>
                        The page you are looking for does not exist or may have
                        been moved.
                    </p>

                    <div className='mt-10 flex justify-center'>
                        <Link
                            to='/'
                            className='inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-blue-700'
                        >
                            <ArrowLeft size={16} />
                            Back to Home
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
};

export default NotFoundPage;