// @ts-nocheck
import type { PageLoad } from './$types';

export const load = async ({ fetch }: Parameters<PageLoad>[0]) => {
    try {
        const res = await fetch('/eduroam_certs_metadata.json');
        if (!res.ok) {
            return { certs: [] };
        }
        const certs = await res.json();
        
        // Group by institution name or just return the raw array.
        // It's a flat array of certs, but some institutions have multiple certs.
        // Let's deduplicate institutions for the main list so we don't have 5 rows for one uni.
        
        const institutionsMap = new Map();
        for (const cert of certs) {
            if (!institutionsMap.has(cert.profile_id)) {
                institutionsMap.set(cert.profile_id, {
                    institution_name: cert.institution_name,
                    country: cert.country,
                    profile_id: cert.profile_id,
                    certs: []
                });
            }
            institutionsMap.get(cert.profile_id).certs.push(cert);
        }
        
        return { 
            institutions: Array.from(institutionsMap.values())
        };
    } catch (e) {
        console.error(e);
        return { institutions: [] };
    }
};
