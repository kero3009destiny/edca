import type { RequestHandler } from './$types';

export const GET: RequestHandler = ({ url }) => {
    const baseUrl = url.origin;

    const robots = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;

    return new Response(robots, {
        headers: {
            'Content-Type': 'text/plain'
        }
    });
};
