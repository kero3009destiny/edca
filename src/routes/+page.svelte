<script lang="ts">
    import { Input } from "$lib/components/ui/input";
    import { Button } from "$lib/components/ui/button";
    import { Badge } from "$lib/components/ui/badge";
    import * as Card from "$lib/components/ui/card";
    
    let { data } = $props();
    
    let searchQuery = $state("");
    
    // Derived state for filtering
    let filteredInstitutions = $derived(
        data.institutions.filter(inst => 
            inst.institution_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            inst.country.toLowerCase().includes(searchQuery.toLowerCase())
        ).slice(0, 50) // Limit to 50 for performance on initial render, a full virtualized list could be added later
    );
</script>

<svelte:head>
    <title>Eduroam Trustless CA</title>
    <meta name="description" content="Browse and download eduroam EAP certificates directly without the installer tool." />
</svelte:head>

<div class="space-y-6">
    <div class="flex items-center gap-4">
        <Input 
            type="text" 
            placeholder="Search by institution name or country code (e.g. CZ)..." 
            bind:value={searchQuery}
            class="max-w-xl text-lg p-6 bg-secondary/50 border-secondary"
        />
        <Badge variant="secondary" class="text-sm">
            {data.institutions.length} Institutions
        </Badge>
    </div>

    <div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {#each filteredInstitutions as inst}
            <Card.Root class="flex flex-col border-secondary/50 bg-secondary/20 backdrop-blur transition-all hover:bg-secondary/30">
                <Card.Header>
                    <div class="flex justify-between items-start gap-2">
                        <Card.Title class="leading-tight text-xl">{inst.institution_name}</Card.Title>
                        <Badge>{inst.country}</Badge>
                    </div>
                    <Card.Description>Profile ID: {inst.profile_id}</Card.Description>
                </Card.Header>
                
                <Card.Content class="flex-1">
                    <p class="text-sm text-muted-foreground mb-4">
                        Includes {inst.certs.length} certificate{inst.certs.length === 1 ? '' : 's'}
                    </p>
                    <div class="space-y-2">
                        {#each inst.certs as cert, i}
                            <div class="text-xs bg-black/40 p-2 rounded border border-white/10 truncate" title={cert.issuing_authority}>
                                <span class="text-primary/70">Issuer:</span> {cert.issuing_authority}
                            </div>
                        {/each}
                    </div>
                </Card.Content>
                
                <Card.Footer>
                    <Button variant="default" class="w-full" href="/institution/{inst.profile_id}">
                        View & Install
                    </Button>
                </Card.Footer>
            </Card.Root>
        {/each}
    </div>
    
    {#if filteredInstitutions.length === 50}
        <div class="text-center text-muted-foreground pt-4">
            Showing first 50 results. Keep typing to filter more.
        </div>
    {/if}
</div>
