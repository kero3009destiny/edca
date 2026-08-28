import { E as escape_html, T as clsx, d as stringify, i as derived, n as attributes, o as ensure_array_like, r as bind_props, s as head, w as attr } from "../../chunks/server.js";
import { a as Card_description, c as Button, i as Card_footer, l as cn, n as Card_title, o as Card_content, r as Card_header, s as Badge, t as Card } from "../../chunks/card.js";
//#region src/lib/components/ui/input/input.svelte
function Input($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { ref = null, value = void 0, type, files = void 0, class: className, "data-slot": dataSlot = "input", $$slots, $$events, ...restProps } = $$props;
		if (type === "file") {
			$$renderer.push("<!--[0-->");
			$$renderer.push(`<input${attributes({
				"data-slot": dataSlot,
				class: clsx(cn("h-8 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors file:h-6 file:text-sm file:font-medium focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:bg-input/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50", className)),
				type: "file",
				...restProps
			}, void 0, void 0, void 0, 4)}/>`);
		} else {
			$$renderer.push("<!--[-1-->");
			$$renderer.push(`<input${attributes({
				"data-slot": dataSlot,
				class: clsx(cn("h-8 rounded-lg border border-input bg-transparent px-2.5 py-1 text-base transition-colors file:h-6 file:text-sm file:font-medium focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 disabled:bg-input/50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 md:text-sm dark:bg-input/30 dark:disabled:bg-input/80 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 w-full min-w-0 outline-none file:inline-flex file:border-0 file:bg-transparent file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50", className)),
				type,
				value,
				...restProps
			}, void 0, void 0, void 0, 4)}/>`);
		}
		$$renderer.push(`<!--]-->`);
		bind_props($$props, {
			ref,
			value,
			files
		});
	});
}
//#endregion
//#region src/routes/+page.svelte
function _page($$renderer, $$props) {
	$$renderer.component(($$renderer) => {
		let { data } = $$props;
		let searchQuery = "";
		let filteredInstitutions = derived(() => data.institutions.filter((inst) => inst.institution_name.toLowerCase().includes(searchQuery.toLowerCase()) || inst.country.toLowerCase().includes(searchQuery.toLowerCase())).slice(0, 50));
		let $$settled = true;
		let $$inner_renderer;
		function $$render_inner($$renderer) {
			head("1uha8ag", $$renderer, ($$renderer) => {
				$$renderer.title(($$renderer) => {
					$$renderer.push(`<title>Eduroam Trustless CA</title>`);
				});
				$$renderer.push(`<meta name="description" content="Browse and download eduroam EAP certificates directly without the installer tool."/>`);
			});
			$$renderer.push(`<div class="space-y-6"><div class="flex items-center gap-4">`);
			Input($$renderer, {
				type: "text",
				placeholder: "Search by institution name or country code (e.g. CZ)...",
				class: "max-w-xl text-lg p-6 bg-secondary/50 border-secondary",
				get value() {
					return searchQuery;
				},
				set value($$value) {
					searchQuery = $$value;
					$$settled = false;
				}
			});
			$$renderer.push(`<!----> `);
			Badge($$renderer, {
				variant: "secondary",
				class: "text-sm",
				children: ($$renderer) => {
					$$renderer.push(`<!---->${escape_html(data.institutions.length)} Institutions`);
				},
				$$slots: { default: true }
			});
			$$renderer.push(`<!----></div> <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3"><!--[-->`);
			const each_array = ensure_array_like(filteredInstitutions());
			for (let $$index_1 = 0, $$length = each_array.length; $$index_1 < $$length; $$index_1++) {
				let inst = each_array[$$index_1];
				if (Card) {
					$$renderer.push("<!--[-->");
					Card($$renderer, {
						class: "flex flex-col border-secondary/50 bg-secondary/20 backdrop-blur transition-all hover:bg-secondary/30",
						children: ($$renderer) => {
							if (Card_header) {
								$$renderer.push("<!--[-->");
								Card_header($$renderer, {
									children: ($$renderer) => {
										$$renderer.push(`<div class="flex justify-between items-start gap-2">`);
										if (Card_title) {
											$$renderer.push("<!--[-->");
											Card_title($$renderer, {
												class: "leading-tight text-xl",
												children: ($$renderer) => {
													$$renderer.push(`<!---->${escape_html(inst.institution_name)}`);
												},
												$$slots: { default: true }
											});
											$$renderer.push("<!--]-->");
										} else {
											$$renderer.push("<!--[!-->");
											$$renderer.push("<!--]-->");
										}
										$$renderer.push(` `);
										Badge($$renderer, {
											children: ($$renderer) => {
												$$renderer.push(`<!---->${escape_html(inst.country)}`);
											},
											$$slots: { default: true }
										});
										$$renderer.push(`<!----></div> `);
										if (Card_description) {
											$$renderer.push("<!--[-->");
											Card_description($$renderer, {
												children: ($$renderer) => {
													$$renderer.push(`<!---->Profile ID: ${escape_html(inst.profile_id)}`);
												},
												$$slots: { default: true }
											});
											$$renderer.push("<!--]-->");
										} else {
											$$renderer.push("<!--[!-->");
											$$renderer.push("<!--]-->");
										}
									},
									$$slots: { default: true }
								});
								$$renderer.push("<!--]-->");
							} else {
								$$renderer.push("<!--[!-->");
								$$renderer.push("<!--]-->");
							}
							$$renderer.push(` `);
							if (Card_content) {
								$$renderer.push("<!--[-->");
								Card_content($$renderer, {
									class: "flex-1",
									children: ($$renderer) => {
										$$renderer.push(`<p class="text-sm text-muted-foreground mb-4">Includes ${escape_html(inst.certs.length)} certificate${escape_html(inst.certs.length === 1 ? "" : "s")}</p> <div class="space-y-2"><!--[-->`);
										const each_array_1 = ensure_array_like(inst.certs);
										for (let i = 0, $$length = each_array_1.length; i < $$length; i++) {
											let cert = each_array_1[i];
											$$renderer.push(`<div class="text-xs bg-black/40 p-2 rounded border border-white/10 truncate"${attr("title", cert.issuing_authority)}><span class="text-primary/70">Issuer:</span> ${escape_html(cert.issuing_authority)}</div>`);
										}
										$$renderer.push(`<!--]--></div>`);
									},
									$$slots: { default: true }
								});
								$$renderer.push("<!--]-->");
							} else {
								$$renderer.push("<!--[!-->");
								$$renderer.push("<!--]-->");
							}
							$$renderer.push(` `);
							if (Card_footer) {
								$$renderer.push("<!--[-->");
								Card_footer($$renderer, {
									children: ($$renderer) => {
										Button($$renderer, {
											variant: "default",
											class: "w-full",
											href: `/institution/${stringify(inst.profile_id)}`,
											children: ($$renderer) => {
												$$renderer.push(`<!---->View &amp; Install`);
											},
											$$slots: { default: true }
										});
									},
									$$slots: { default: true }
								});
								$$renderer.push("<!--]-->");
							} else {
								$$renderer.push("<!--[!-->");
								$$renderer.push("<!--]-->");
							}
						},
						$$slots: { default: true }
					});
					$$renderer.push("<!--]-->");
				} else {
					$$renderer.push("<!--[!-->");
					$$renderer.push("<!--]-->");
				}
			}
			$$renderer.push(`<!--]--></div> `);
			if (filteredInstitutions().length === 50) {
				$$renderer.push("<!--[0-->");
				$$renderer.push(`<div class="text-center text-muted-foreground pt-4">Showing first 50 results. Keep typing to filter more.</div>`);
			} else $$renderer.push("<!--[-1-->");
			$$renderer.push(`<!--]--></div>`);
		}
		do {
			$$settled = true;
			$$inner_renderer = $$renderer.copy();
			$$render_inner($$inner_renderer);
		} while (!$$settled);
		$$renderer.subsume($$inner_renderer);
	});
}
//#endregion
export { _page as default };
