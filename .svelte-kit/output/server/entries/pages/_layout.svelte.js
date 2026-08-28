import "../../chunks/server.js";
//#region src/routes/+layout.svelte
function _layout($$renderer, $$props) {
	let { children } = $$props;
	$$renderer.push(`<div class="dark min-h-screen bg-background text-foreground font-sans antialiased"><main class="container mx-auto p-4 md:p-8"><header class="mb-8"><h1 class="text-4xl font-bold tracking-tight text-white mb-2">Eduroam Trustless CA</h1> <p class="text-muted-foreground">Find and install your institution's EAP certificates directly.</p></header> `);
	children($$renderer);
	$$renderer.push(`<!----></main></div>`);
}
//#endregion
export { _layout as default };
