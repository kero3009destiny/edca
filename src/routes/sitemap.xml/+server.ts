import type { RequestHandler } from './$types';

export const GET: RequestHandler = async ({ fetch, url }) => {
    const res = await fetch('/eduroam_certs_metadata.json');
    const certs: Array<any> = res.ok ? await res.json() : [];
    
    // Get unique profile IDs
    const uniqueIds = new Set(certs.map(c => c.profile_id));
    
    const baseUrl = url.origin; // Dynamically gets the host (e.g. your cloudflare pages URL)

    let xml = `<?xml version="1.0" encoding="UTF-8" ?>
<urlset
    xmlns="https://www.sitemaps.org/schemas/sitemap/0.9"
    xmlns:xhtml="https://www.w3.org/1999/xhtml"
    xmlns:mobile="https://www.google.com/schemas/sitemap-mobile/1.0"
    xmlns:news="https://www.google.com/schemas/sitemap-news/0.9"
    xmlns:image="https://www.google.com/schemas/sitemap-image/1.1"
    xmlns:video="https://www.google.com/schemas/sitemap-video/1.1"
>
    <!-- Home Page -->
    <url>
        <loc>${baseUrl}/</loc>
        <changefreq>weekly</changefreq>
        <priority>1.0</priority>
    </url>
`;

    // Add an entry for every institution
    for (const id of uniqueIds) {
        xml += `
    <url>
        <loc>${baseUrl}/institution/${id}</loc>
        <changefreq>monthly</changefreq>
        <priority>0.8</priority>
    </url>`;
    }

    xml += `
</urlset>`;

    return new Response(xml, {
        headers: {
            'Content-Type': 'application/xml',
            'Cache-Control': 'max-age=0, s-maxage=3600'
        }
    });
};
