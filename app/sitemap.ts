import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://shapeslagos.com';
    const now = new Date();

    const routes = [
        { path: '', priority: 1.0, changeFrequency: 'daily' as const },
        { path: '/results', priority: 0.9, changeFrequency: 'weekly' as const },
        { path: '/about', priority: 0.8, changeFrequency: 'monthly' as const },
        { path: '/faq', priority: 0.8, changeFrequency: 'weekly' as const },
        { path: '/contact', priority: 0.7, changeFrequency: 'monthly' as const },
        { path: '/orders', priority: 0.6, changeFrequency: 'monthly' as const },
        { path: '/cart', priority: 0.5, changeFrequency: 'weekly' as const },
        { path: '/checkout', priority: 0.5, changeFrequency: 'weekly' as const },
        { path: '/shipping', priority: 0.4, changeFrequency: 'monthly' as const },
        { path: '/returns', priority: 0.4, changeFrequency: 'monthly' as const },
        { path: '/terms', priority: 0.3, changeFrequency: 'yearly' as const },
    ];

    return routes.map((route) => ({
        url: `${baseUrl}${route.path}`,
        lastModified: now,
        changeFrequency: route.changeFrequency,
        priority: route.priority,
    }));
}
