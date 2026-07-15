import { Link, useRouteError } from 'react-router-dom';
import { AlertTriangle, RefreshCw } from 'lucide-react';

const ErrorPage = () => {
    const error = useRouteError();

    return (
        <section className='relative overflow-hidden h-screen flex items-center justify-center bg-white py-24 lg:py-32'>
            <div className='absolute inset-x-0 top-0 h-120 bg-linear-to-b from-red-500/50 via-white to-transparent' />

            <div className='relative mx-auto max-w-3xl px-4 text-center'>
                <div className='mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-red-50 text-red-600'>
                    <AlertTriangle size={42} />
                </div>

                <h1 className='mt-8 text-4xl font-semibold text-slate-950'>
                    Something went wrong
                </h1>

                <p className='mt-5 text-slate-600'>
                    {error?.statusText ||
                        error?.message ||
                        'An unexpected error occurred.'}
                </p>

                <div className='mt-10 flex justify-center gap-4'>
                    <button
                        onClick={() => window.location.reload()}
                        className='inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 text-sm font-semibold text-white'
                    >
                        <RefreshCw size={16} />
                        Try Again
                    </button>

                    <Link
                        to='/'
                        className='rounded-xl border border-slate-200 px-6 py-3.5 text-sm font-semibold text-slate-700'
                    >
                        Home
                    </Link>
                </div>
            </div>
        </section>
    );
};

export default ErrorPage;