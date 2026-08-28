import { error } from "@sveltejs/kit";
//#region src/routes/institution/[id]/+page.ts
var load = async ({ fetch, params }) => {
	const res = await fetch("/eduroam_certs_metadata.json");
	if (!res.ok) throw error(500, "Could not load metadata");
	const certs = await res.json();
	const id = params.id;
	const instCerts = certs.filter((c) => c.profile_id === id);
	if (instCerts.length === 0) throw error(404, "Institution not found");
	return {
		institution_name: instCerts[0].institution_name,
		country: instCerts[0].country,
		profile_id: id,
		certs: instCerts
	};
};
//#endregion
export { load };
