import { MetadataRoute } from 'next';
import menuData from '@/data/menu-items';

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

    // Static pages
    const routes = [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: 'weekly' as const,
            priority: 1,
        },
    ];

    // Helper to generate slug (must match logic in menu.tsx and page.tsx)
    const getSlug = (name: string) => name.toLowerCase().replace(/ /g, '-').replace(/[^\w-]+/g, '');

    // Dynamic menu item pages
    // Flatten the categories to get all items
    const allItems = menuData.menu.flatMap(category => category.items);

    const menuItemRoutes = allItems.map((item) => ({
        url: `${baseUrl}/menu-item/${getSlug(item.name)}`,
        lastModified: new Date(),
        changeFrequency: 'monthly' as const,
        priority: 0.8,
    }));

    return [...routes, ...menuItemRoutes];
}
