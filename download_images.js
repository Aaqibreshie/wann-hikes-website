const fs = require('fs');
const https = require('https');
const path = require('path');

const images = [
  {
    name: 'kgl-real.jpg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Vishansar_Lake_%28Kashmir%29.jpg/800px-Vishansar_Lake_%28Kashmir%29.jpg'
  },
  {
    name: 'tarsar-real.jpg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/7b/Tarsar_Lake_02.jpg/800px-Tarsar_Lake_02.jpg'
  },
  {
    name: 'kolahoi-real.jpg',
    url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/01/Kolahoi_Peak.jpg/800px-Kolahoi_Peak.jpg'
  }
];

const destDir = path.join(__dirname, 'public', 'images');

const options = {
  headers: {
    'User-Agent': 'WannHikeBot/1.0 (test@example.com)'
  }
};

images.forEach(img => {
  const destPath = path.join(destDir, img.name);
  const file = fs.createWriteStream(destPath);
  https.get(img.url, options, response => {
    response.pipe(file);
    file.on('finish', () => {
      file.close();
      console.log(`Downloaded ${img.name}`);
    });
  }).on('error', err => {
    fs.unlink(destPath, () => {});
    console.error(`Error downloading ${img.name}: ${err.message}`);
  });
});
