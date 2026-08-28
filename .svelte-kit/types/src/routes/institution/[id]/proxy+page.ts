// @ts-nocheck
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load = async ({ fetch, params }: Parameters<PageLoad>[0]) => {
    const res = await fetch('/eduroam_certs_metadata.json');
    if (!res.ok) {
        throw error(500, 'Could not load metadata');
    }
    
    const certs: Array<any> = await res.json();
    
    const id = params.id;
    const instCerts = certs.filter(c => c.profile_id === id);
    
    if (instCerts.length === 0) {
        throw error(404, 'Institution not found');
    }
    
    return { 
        institution_name: instCerts[0].institution_name,
        country: instCerts[0].country,
        profile_id: id,
        certs: instCerts
    };
};
