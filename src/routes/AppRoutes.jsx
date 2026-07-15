/* eslint-disable react-refresh/only-export-components */

import { createBrowserRouter } from 'react-router-dom';
import { lazy } from 'react';

import FrontendLayout from '@/layout/FrontendLayout';
import ErrorPage from '@/pages/ErrorPage';
import NotFoundPage from '@/pages/NotFoundPage';

const HomePage = lazy(() => import('@/pages/HomePage'));
const FeaturesPage = lazy(() => import('@/pages/FeaturesPage'));
const IndustriesPage = lazy(() => import('@/pages/IndustriesPage'));
const PricingPage = lazy(() => import('@/pages/PricingPage'));
const AppsPage = lazy(() => import('@/pages/AppsPage'));
const AboutPage = lazy(() => import('@/pages/AboutPage'));
const ContactPage = lazy(() => import('@/pages/ContactPage'));
const FAQPage = lazy(() => import('@/pages/FAQPage'));
const TestimonialsPage = lazy(() => import('@/pages/TestimonialsPage'));
const TermsPage = lazy(() => import('@/pages/TermsPage'));
const PrivacyPage = lazy(() => import('@/pages/PrivacyPage'));

const router = createBrowserRouter([
    {
        path: '/',
        element: <FrontendLayout />,
        errorElement: <ErrorPage />,
        children: [
            { index: true, element: <HomePage /> },
            { path: 'features', element: <FeaturesPage /> },
            { path: 'industries', element: <IndustriesPage /> },
            { path: 'pricing', element: <PricingPage /> },
            { path: 'apps', element: <AppsPage /> },
            { path: 'about', element: <AboutPage /> },
            { path: 'contact', element: <ContactPage /> },
            { path: 'faq', element: <FAQPage /> },
            { path: 'testimonials', element: <TestimonialsPage /> },
            { path: 'terms', element: <TermsPage /> },
            { path: 'privacy', element: <PrivacyPage /> },
        ],
    },
    {
        path: '*',
        element: <NotFoundPage />,
    },
],
    {
        future: {
            v7_relativeSplatPath: true,
            v7_startTransition: true,
        },
    });


export default router;
