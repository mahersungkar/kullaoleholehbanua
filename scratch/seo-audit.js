const https = require('https');

const domain = 'kullaoleholehbanua.com';
const paths = [
    '/',
    '/favicon.ico',
    '/kulla_logo.png',
    '/icon.svg',
    '/icon.png',
    '/apple-icon.png'
];

async function checkUrl(path) {
    return new Promise((resolve) => {
        const url = `https://${domain}${path}`;
        https.get(url, (res) => {
            console.log(`[${res.statusCode}] ${url} - ${res.headers['content-type']}`);
            if (path === '/') {
                let data = '';
                res.on('data', (chunk) => { data += chunk; });
                res.on('end', () => {
                    const hasIcon = data.includes('rel="icon"') || data.includes('rel="shortcut icon"');
                    const hasAppleIcon = data.includes('rel="apple-touch-icon"');
                    console.log(`   HTML Check: Icon Meta? ${hasIcon}, Apple Icon Meta? ${hasAppleIcon}`);
                    // Check for specific verification or metadata
                    if (data.includes('U_AEggygcn9JuUEeRQls8EuL4sB_0ZhTesNzZm-5jBQ')) {
                        console.log('   HTML Check: Google Verification found!');
                    }
                    resolve();
                });
            } else {
                resolve();
            }
        }).on('error', (e) => {
            console.error(`Error checking ${url}: ${e.message}`);
            resolve();
        });
    });
}

async function runAudit() {
    console.log(`Starting Technical SEO Audit for ${domain}...\n`);
    for (const path of paths) {
        await checkUrl(path);
    }
}

runAudit();
