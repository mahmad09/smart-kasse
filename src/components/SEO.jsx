import { Helmet } from 'react-helmet-async';
import { seo } from '@/data/seo';

const softwareSchemaPaths = ['/', '/features', '/pricing', '/apps'];

const buildUrl = (path = '/') => {
    if (path.startsWith('http')) {
        return path;
    }
    if (path === '/') {
        return seo.siteUrl;
    }
    return `${seo.siteUrl}${path}`;
};

const getPageName = (title = '') => {
    return title.replace(` | ${seo.siteName}`, '').trim();
};

const createOrganizationSchema = () => ({
    '@context': 'https://schema.org',
    '@type': 'Organization',

    name: seo.siteName,
    url: seo.siteUrl,
    logo: seo.logo,

    contactPoint: {
        '@type': 'ContactPoint',
        telephone: seo.phone,
        email: seo.email,
        contactType: 'customer support',
        areaServed: 'DK',
        availableLanguage: ['en', 'da'],
    },

    sameAs: [seo.facebook, seo.linkedin, seo.instagram].filter(Boolean),
});

const createWebsiteSchema = () => ({
    '@context': 'https://schema.org',
    '@type': 'WebSite',

    name: seo.siteName,
    url: seo.siteUrl,
});

const createSoftwareSchema = ({ description, path }) => ({
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',

    name: seo.siteName,
    url: buildUrl(path),

    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',

    description,
    image: seo.defaultImage,

    publisher: {
        '@type': 'Organization',
        name: seo.siteName,
        url: seo.siteUrl,
        logo: seo.logo,
    },

    offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'DKK',
        availability: 'https://schema.org/InStock',
    },
    areaServed: {
        '@type': 'Country',
        name: 'Denmark',
    },
});

const createBreadcrumbSchema = ({ title, path }) => ({
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
        {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: seo.siteUrl,
        },
        {
            '@type': 'ListItem',
            position: 2,
            name: getPageName(title),
            item: buildUrl(path),
        },
    ]
});

const createFaqSchema = (faqs = []) => ({
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
        },
    })),
});

const SEO = ({
    title,
    description,
    keywords,
    path = '/',
    image,
    type = 'website',
    faqs,
    noIndex = false,
}) => {
    const canonicalUrl = buildUrl(path);
    const ogImage = image || seo.defaultImage;

    const schemas = [createOrganizationSchema(), createWebsiteSchema()];

    if (path !== '/') {
        schemas.push(createBreadcrumbSchema({ title, path }));
    }

    if (softwareSchemaPaths.includes(path)) {
        schemas.push(createSoftwareSchema({ description, path, }));
    }

    if (faqs?.length) {
        schemas.push(createFaqSchema(faqs));
    }

    return (
        <Helmet>
            <title>{title}</title>
            <meta name='description' content={description} />
            <meta name='robots' content={noIndex ? 'noindex,nofollow' : 'index,follow'} />
            {keywords && (<meta name='keywords' content={keywords} />)}

            <meta property='og:type' content={type} />
            <meta property='og:locale' content='en_DK' />
            <meta property='og:site_name' content={seo.siteName} />
            <meta property='og:title' content={title} />
            <meta property='og:description' content={description} />
            <meta property='og:url' content={canonicalUrl} />
            <meta property='og:image' content={ogImage} />
            <meta property="og:image:alt" content="SmartKasse Repair Shop Software" />
            <meta property='og:image:width' content='1200' />
            <meta property='og:image:height' content='630' />
            <meta property='og:image:type' content='image/png' />

            <meta name='twitter:card' content='summary_large_image' />
            <meta name='twitter:title' content={title} />
            <meta name='twitter:description' content={description} />
            <meta name='twitter:image' content={ogImage} />
            <meta name='twitter:url' content={canonicalUrl} />

            <link rel='canonical' href={canonicalUrl} />

            {schemas.map((schema, index) => (
                <script key={index} type='application/ld+json'>
                    {JSON.stringify(schema)}
                </script>
            ))}
        </Helmet>
    );
};

export default SEO;