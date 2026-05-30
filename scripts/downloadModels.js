import fs from 'fs';
import path from 'path';
import https from 'https';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const MODELS_DIR = path.join(__dirname, '../public/models');
const BASE_URL = 'https://raw.githubusercontent.com/justadudewhohacks/face-api.js/master/weights/';

const FILES = [
  'tiny_face_detector_model-weights_manifest.json',
  'tiny_face_detector_model-shard1',
  'face_expression_model-weights_manifest.json',
  'face_expression_model-shard1',
  'face_expression_model-shard2'
];

if (!fs.existsSync(MODELS_DIR)) {
  fs.mkdirSync(MODELS_DIR, { recursive: true });
}

const downloadFile = (fileName) => {
  return new Promise((resolve, reject) => {
    const filePath = path.join(MODELS_DIR, fileName);
    if (fs.existsSync(filePath)) {
      console.log(`Skipping ${fileName}, already exists.`);
      resolve();
      return;
    }

    console.log(`Downloading ${fileName}...`);
    const file = fs.createWriteStream(filePath);
    
    https.get(BASE_URL + fileName, (response) => {
      if (response.statusCode !== 200) {
        reject(new Error(`Failed to get '${fileName}' (${response.statusCode})`));
        return;
      }

      response.pipe(file);
      file.on('finish', () => {
        file.close();
        resolve();
      });
    }).on('error', (err) => {
      fs.unlinkSync(filePath); // Delete the file async.
      reject(err);
    });
  });
};

async function main() {
  try {
    console.log('Downloading face-api.js models...');
    for (const file of FILES) {
      await downloadFile(file);
    }
    console.log('Successfully downloaded all models!');
  } catch (error) {
    console.error('Error downloading models:', error);
    process.exit(1);
  }
}

main();
