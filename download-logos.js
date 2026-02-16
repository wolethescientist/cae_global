const https = require('https');
const fs = require('fs');
const path = require('path');

const logos = [
    {
        name: 'dod.png',
        urls: [
            'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e0/United_States_Department_of_Defense_Seal.svg/600px-United_States_Department_of_Defense_Seal.svg.png',
            'https://upload.wikimedia.org/wikipedia/commons/e/e0/United_States_Department_of_Defense_Seal.svg' // Fallback (might get blocked but worth a try)
        ]
    },
    {
        name: 'navy.png',
        urls: [
            'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Seal_of_the_United_States_Department_of_the_Navy.svg/600px-Seal_of_the_United_States_Department_of_the_Navy.svg.png'
        ]
    },
    {
        name: 'cbp.png',
        urls: [
            'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a4/Seal_of_U.S._Customs_and_Border_Protection.svg/600px-Seal_of_U.S._Customs_and_Border_Protection.svg.png'
        ]
    },
    {
        name: 'nsib.png',
        urls: [
            'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/NSIB_LOGO.png/800px-NSIB_LOGO.png',
            'https://upload.wikimedia.org/wikipedia/commons/1/1a/NSIB_LOGO.png', // Try direct
            'https://nsib.gov.ng/wp-content/themes/nsib/assets/img/logo.png'
        ]
    }
];

const downloadImage = (url, filepath) => {
    return new Promise((resolve, reject) => {
        https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, (res) => {
            if (res.statusCode === 200) {
                const file = fs.createWriteStream(filepath);
                res.pipe(file);
                file.on('finish', () => {
                    file.close();
                    console.log(`Downloaded: ${filepath}`);
                    resolve(true);
                });
            } else if (res.statusCode === 301 || res.statusCode === 302) {
                downloadImage(res.headers.location, filepath).then(resolve).catch(reject);
            } else {
                reject(new Error(`Status Code: ${res.statusCode}`));
            }
        }).on('error', (err) => {
            reject(err);
        });
    });
};

const processLogos = async () => {
    const dir = path.join(__dirname, 'public', 'images');
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }

    for (const logo of logos) {
        let success = false;
        for (const url of logo.urls) {
            if (success) break;
            try {
                console.log(`Trying to download ${logo.name} from ${url}...`);
                await downloadImage(url, path.join(dir, logo.name));
                success = true;
            } catch (err) {
                console.error(`Failed to download ${logo.name} from ${url}: ${err.message}`);
            }
        }
        if (!success) {
            console.error(`Could not download ${logo.name} from any source.`);
        }
    }
};

processLogos();
