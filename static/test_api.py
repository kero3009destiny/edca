import requests

def test_download():
    profile = '13226'
    download_url = f'https://cat.eduroam.org/user/API.php?action=downloadInstaller&lang=en&profile={profile}&device=apple_global&generatedfor=user&openroaming=0'
    headers = {
        'user-agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64)'
    }
    
    r = requests.get(download_url, headers=headers)
    print("Content start:")
    print(r.content[:500])
    
if __name__ == '__main__':
    test_download()
