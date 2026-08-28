//#region src/routes/+page.ts
var load = async ({ fetch }) => {
	try {
		const res = await fetch("/eduroam_certs_metadata.json");
		if (!res.ok) return { certs: [] };
		const certs = await res.json();
		const institutionsMap = /* @__PURE__ */ new Map();
		for (const cert of certs) {
			if (!institutionsMap.has(cert.profile_id)) institutionsMap.set(cert.profile_id, {
				institution_name: cert.institution_name,
				country: cert.country,
				profile_id: cert.profile_id,
				certs: []
			});
			institutionsMap.get(cert.profile_id).certs.push(cert);
		}
		return { institutions: Array.from(institutionsMap.values()) };
	} catch (e) {
		console.error(e);
		return { institutions: [] };
	}
};
//#endregion
export { load };
