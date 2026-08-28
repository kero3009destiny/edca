<script lang="ts">
    import { Button } from "$lib/components/ui/button";
    import { Badge } from "$lib/components/ui/badge";
    import * as Card from "$lib/components/ui/card";
    import * as Accordion from "$lib/components/ui/accordion";
    
    let { data } = $props();
    
    // Structured Data for SEO
    let jsonLd = $derived(JSON.stringify({
        "@context": "https://schema.org",
        "@type": "Organization",
        "name": data.institution_name,
        "address": {
            "@type": "PostalAddress",
            "addressCountry": data.country
        },
        "description": `Eduroam CA certificates for ${data.institution_name}.`
    }));
</script>

<svelte:head>
    <title>{data.institution_name} - Eduroam CA Certificates</title>
    <meta name="description" content="Download and install eduroam EAP CA certificates for {data.institution_name} ({data.country})." />
    <meta property="og:title" content="{data.institution_name} - Eduroam CA Certificates" />
    <meta property="og:description" content="Direct download links for the eduroam certificates required for {data.institution_name} network access." />
    <script type="application/ld+json">{@html jsonLd}</script>
</svelte:head>

<div class="max-w-4xl mx-auto space-y-8">
    <a href="/" class="text-primary hover:underline flex items-center gap-2 mb-4">
        &larr; Back to all institutions
    </a>

    <div class="space-y-4">
        <h1 class="text-4xl font-extrabold tracking-tight text-white">{data.institution_name}</h1>
        <div class="flex items-center gap-3">
            <Badge variant="secondary" class="text-lg px-4 py-1">{data.country}</Badge>
            <span class="text-muted-foreground">Profile ID: {data.profile_id}</span>
        </div>
        <p class="text-lg text-muted-foreground">
            Below are the Certificate Authority (CA) certificates required for <strong>{data.institution_name}</strong>.
            Install these on your device to securely connect to their eduroam network.
        </p>
    </div>

    <div class="grid gap-6 md:grid-cols-2">
        {#each data.certs as cert, i}
            <Card.Root class="border-secondary/50 bg-secondary/10 hover:bg-secondary/20 transition-colors">
                <Card.Header>
                    <Card.Title class="text-xl">Certificate {i + 1}</Card.Title>
                </Card.Header>
                <Card.Content class="space-y-4">
                    <div class="bg-black/40 rounded p-4 border border-white/10 break-all text-sm font-mono">
                        <span class="text-primary/70 font-semibold block mb-1">ISSUER:</span>
                        {cert.issuing_authority}
                    </div>
                    
                    <p class="text-sm text-muted-foreground">
                        File: {cert.certificate_path.split('\\').pop()}
                    </p>
                </Card.Content>
                <Card.Footer class="flex flex-col gap-2">
                    <Button 
                        variant="default" 
                        class="w-full" 
                        href="/{cert.certificate_path.replace(/\\/g, '/')}" 
                        download
                    >
                        Download Certificate (PEM)
                    </Button>
                </Card.Footer>
            </Card.Root>
        {/each}

        <!-- iOS Mobileconfig Direct Post Form -->
        <Card.Root class="border-primary/50 bg-primary/5 hover:bg-primary/10 transition-colors md:col-span-2">
            <Card.Header>
                <Card.Title class="text-xl">Apple iOS / macOS Setup</Card.Title>
                <Card.Description>Automatically configure eduroam on Apple devices</Card.Description>
            </Card.Header>
            <Card.Content class="space-y-4 text-muted-foreground text-sm">
                <p>Since Apple devices require a specific Configuration Profile (.mobileconfig) to set up Wi-Fi securely, you can generate and download the official profile for <strong>{data.institution_name}</strong> directly below.</p>
            </Card.Content>
            <Card.Footer>
                <Button 
                    href="https://cat.eduroam.org/user/API.php?action=downloadInstaller&lang=en&profile={data.profile_id}&device=apple_global&generatedfor=user&openroaming=0" 
                    variant="secondary" 
                    class="w-full"
                    target="_blank"
                >
                    Generate & Download iOS Profile
                </Button>
            </Card.Footer>
        </Card.Root>
    </div>

    <!-- SEO Rich FAQ & Installation Guide -->
    <div class="mt-12 pt-8 border-t border-border/50">
        <h2 class="text-2xl font-bold mb-6">Frequently Asked Questions</h2>
        
        <Accordion.Root class="w-full border-border/50 bg-secondary/5 p-4 rounded-lg">
            <Accordion.Item value="item-1" class="border-b-0">
                <Accordion.Trigger class="text-lg">How to install the {data.institution_name} eduroam certificate?</Accordion.Trigger>
                <Accordion.Content class="text-muted-foreground text-base leading-relaxed space-y-4">
                    <p>Installing the <strong>{data.institution_name}</strong> CA certificate is a crucial step in securing your connection to the eduroam network. Depending on your operating system, the process differs slightly:</p>
                    <ul class="list-disc pl-6 space-y-2">
                        <li><strong>Android:</strong> Download the PEM certificate above. Go to your Wi-Fi settings, add a new network (SSID: <code>eduroam</code>), set EAP method to PEAP or TTLS, and select the downloaded certificate under the "CA certificate" dropdown.</li>
                        <li><strong>Windows:</strong> Download the PEM certificate and double-click to install it into your Trusted Root Certification Authorities store. Connect to the eduroam network using your institution credentials.</li>
                        <li><strong>Apple iOS/macOS:</strong> Use the "Generate & Download iOS Profile" button above to download the `.mobileconfig` file. Open your Settings app, tap "Profile Downloaded", and follow the prompts to install and trust the profile.</li>
                    </ul>
                </Accordion.Content>
            </Accordion.Item>
            
            <Accordion.Item value="item-2" class="border-b-0 border-t border-border/50 mt-2 pt-2">
                <Accordion.Trigger class="text-lg">Why do I need a Certificate Authority (CA) for {data.institution_name}?</Accordion.Trigger>
                <Accordion.Content class="text-muted-foreground text-base leading-relaxed space-y-4">
                    <p>Connecting to a public or university Wi-Fi network like eduroam without verifying the authentication server leaves your device vulnerable to <strong>Evil Twin attacks</strong>. In an Evil Twin attack, a malicious actor broadcasts a fake Wi-Fi network named "eduroam" to steal your username and password.</p>
                    <p>By downloading and strictly trusting the exact CA certificate provided by <strong>{data.institution_name}</strong>, your device cryptographically guarantees it is securely communicating with your university's genuine RADIUS authentication servers before ever transmitting your credentials.</p>
                </Accordion.Content>
            </Accordion.Item>

            <Accordion.Item value="item-3" class="border-b-0 border-t border-border/50 mt-2 pt-2">
                <Accordion.Trigger class="text-lg">What is eduroam?</Accordion.Trigger>
                <Accordion.Content class="text-muted-foreground text-base leading-relaxed">
                    <p><strong>eduroam</strong> (education roaming) is an international roaming service for users in research, higher education, and further education. It provides researchers, teachers, and students secure, easy access to internet connectivity across thousands of locations in over 100 countries worldwide. If your home institution is <strong>{data.institution_name}</strong>, you can use your standard institutional email and password to connect to eduroam at any participating campus globally.</p>
                </Accordion.Content>
            </Accordion.Item>
        </Accordion.Root>
    </div>
</div>
