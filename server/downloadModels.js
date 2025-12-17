const fs = require('fs');
const https = require('https');
const path = require('path');

const modelsDir = path.join(__dirname, '../client/public/models');

if (!fs.existsSync(modelsDir)) {
    fs.mkdirSync(modelsDir, { recursive: true });
}

const files = [
    'tiny_face_detector_model-weights_manifest.json',
    'tiny_face_detector_model-shard1',
    'face_landmark_68_model-weights_manifest.json',
    'face_landmark_68_model-shard1',
    'face_expression_model-weights_manifest.json',
    'face_expression_model-shard1',
    'ssd_mobilenetv1_model-weights_manifest.json',
    'ssd_mobilenetv1_model-shard1',
    'ssd_mobilenetv1_model-shard2'
];

const baseUrl = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights';

async function downloadFile(file) {
    return new Promise((resolve, reject) => {
        const filePath = path.join(modelsDir, file);
        if (fs.existsSync(filePath)) {
            console.log(`${file} already exists`);
            resolve();
            return;
        }

        const fileStream = fs.createWriteStream(filePath);
        https.get(`${baseUrl}/${file}`, (response) => {
            response.pipe(fileStream);
            fileStream.on('finish', () => {
                fileStream.close();
                console.log(`Downloaded ${file}`);
                resolve();
            });
        }).on('error', (err) => {
            fs.unlink(filePath, () => { });
            console.error(`Error downloading ${file}:`, err.message);
            reject(err);
        });
    });
}

async function downloadAll() {
    console.log('Starting model downloads...');
    try {
        for (const file of files) {
            await downloadFile(file);
        }
        console.log('All models downloaded!');
    } catch (err) {
        console.error('Download failed', err);
    }
}

downloadAll();
