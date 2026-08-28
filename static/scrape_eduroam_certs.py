import requests
import json
import base64
import re
import os
import concurrent.futures
import logging
from cryptography import x509
from cryptography.hazmat.backends import default_backend

logging.basicConfig(level=logging.INFO, format='%(levelname)s: %(message)s')
logger = logging.getLogger(__name__)

DISCOVERY_URL = "https://discovery.eduroam.app/v1/discovery.json"
BASE_CAT_API = "https://cat.eduroam.org/user/API.php"
OUTPUT_DIR = "certs"
JSON_OUTPUT = "eduroam_certs_metadata.json"

def fetch_profiles():
    logger.info(f"Fetching discovery JSON from {DISCOVERY_URL}...")
    r = requests.get(DISCOVERY_URL, timeout=30)
    r.raise_for_status()
    data = r.json()
    
    profiles_to_scrape = []
    
    for instance in data.get('instances', []):
        inst_name = instance.get('name', 'Unknown')
        country = instance.get('country', 'Unknown')
        for profile in instance.get('profiles', []):
            profile_id_str = profile.get('id', '')
            if profile_id_str.startswith('cat_'):
                profile_id = profile_id_str[4:]
                profiles_to_scrape.append({
                    'idp_name': inst_name,
                    'country': country,
                    'profile_id': profile_id
                })
    
    # Deduplicate by profile_id
    unique_profiles = {p['profile_id']: p for p in profiles_to_scrape}
    logger.info(f"Found {len(unique_profiles)} unique profiles to scrape.")
    return list(unique_profiles.values())

def extract_certs_from_mobileconfig(content: bytes):
    """
    Extracts base64 encoded data from <data> tags in the mobileconfig.
    Returns a list of PEM formatted certificates.
    """
    matches = re.findall(b'<data>(.*?)</data>', content, re.DOTALL)
    certs = []
    for m in matches:
        # Clean up whitespace/newlines
        b64 = b''.join(m.split())
        try:
            raw = base64.b64decode(b64)
            # A DER encoded X.509 certificate usually starts with 0x30 0x82
            # We loosely check if it's a sequence (0x30)
            if len(raw) > 100 and raw[0] == 0x30:
                # Format as PEM
                b64_str = base64.b64encode(raw).decode('ascii')
                # Wrap every 64 characters
                wrapped = '\n'.join(b64_str[i:i+64] for i in range(0, len(b64_str), 64))
                pem = f"-----BEGIN CERTIFICATE-----\n{wrapped}\n-----END CERTIFICATE-----\n"
                certs.append(pem)
        except Exception:
            continue
    return certs

def clean_filename(name):
    """Remove characters that are invalid in filenames."""
    return re.sub(r'[\\/*?:"<>|]', "", name).strip()

def get_issuer_cn(pem_data: str):
    """Parses a PEM certificate and returns the Issuer's Common Name."""
    try:
        cert = x509.load_pem_x509_certificate(pem_data.encode('utf-8'), default_backend())
        # Try to get Common Name
        for attribute in cert.issuer:
            if attribute.oid == x509.oid.NameOID.COMMON_NAME:
                return attribute.value
        # Fallback to the whole issuer string if no CN
        return cert.issuer.rfc4514_string()
    except Exception as e:
        return f"Unknown ({str(e)})"

def process_profile(profile):
    profile_id = profile['profile_id']
    idp_name = profile['idp_name']
    country = profile['country']
    
    url = f"{BASE_CAT_API}?action=downloadInstaller&lang=en&profile={profile_id}&device=apple_global&generatedfor=user&openroaming=0"
    
    headers = {
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Eduroam-CA-Scraper/1.0'
    }
    
    metadata_entries = []
    
    try:
        r = requests.get(url, headers=headers, timeout=15)
        if r.status_code == 200:
            certs = extract_certs_from_mobileconfig(r.content)
            if certs:
                safe_name = clean_filename(idp_name)
                # Max path length mitigation
                if len(safe_name) > 100:
                    safe_name = safe_name[:100]
                    
                dir_path = os.path.join(OUTPUT_DIR, safe_name)
                os.makedirs(dir_path, exist_ok=True)
                
                for i, cert_pem in enumerate(certs):
                    file_path = os.path.join(dir_path, f"{profile_id}_cert_{i}.pem")
                    
                    # Write cert to disk
                    with open(file_path, 'w', encoding='utf-8') as f:
                        f.write(cert_pem)
                        
                    # Extract Issuer
                    issuer = get_issuer_cn(cert_pem)
                    
                    # Store metadata
                    metadata_entries.append({
                        "institution_name": idp_name,
                        "country": country,
                        "profile_id": profile_id,
                        "issuing_authority": issuer,
                        "certificate_path": file_path
                    })
                    
                logger.info(f"[{profile_id}] Extracted {len(certs)} cert(s) for {idp_name}")
            else:
                logger.debug(f"[{profile_id}] No certs found in mobileconfig for {idp_name}")
        else:
            logger.warning(f"[{profile_id}] Failed to download: HTTP {r.status_code}")
            
    except Exception as e:
        logger.error(f"[{profile_id}] Error: {str(e)}")
        
    return metadata_entries

def main():
    if not os.path.exists(OUTPUT_DIR):
        os.makedirs(OUTPUT_DIR)
        
    profiles = fetch_profiles()
    
    # We will test on just a few profiles if you want, 
    # but currently set up to scrape all with a ThreadPool.
    # To run a full scrape, remove the slice [:50]
    # profiles = profiles[:10] # Just testing the first 10
    
    all_metadata = []
    
    # Use max_workers=10 to avoid hammering the CAT API too hard
    with concurrent.futures.ThreadPoolExecutor(max_workers=10) as executor:
        results = executor.map(process_profile, profiles)
        for res_entries in results:
            if res_entries:
                all_metadata.extend(res_entries)
                
    # Save the JSON index
    with open(JSON_OUTPUT, 'w', encoding='utf-8') as f:
        json.dump(all_metadata, f, indent=4, ensure_ascii=False)
        
    logger.info(f"Finished scraping. Successfully extracted {len(all_metadata)} certs from {len(profiles)} profiles.")
    logger.info(f"Metadata index saved to {JSON_OUTPUT}")

if __name__ == '__main__':
    main()
