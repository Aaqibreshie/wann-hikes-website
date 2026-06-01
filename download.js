const fs = require('fs');
const https = require('https');
const path = require('path');

const images = [
  {
    name: 'mawarnag-real.png', // Keeping extension for compatibility
    url: 'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?w=800&q=80'
  },
  {
    name: 'shilsar-real.png', // Already downloaded successfully, but let's re-download just in case
    url: 'https://images.unsplash.com/photo-1595815771614-ade9d652a65d?w=800&q=80'
  },
  {
    name: 'gallery1.jpg',
    url: 'https://images.unsplash.com/photo-1544735716-392fe2489fee?w=800&q=80'
  },
  {
    name: 'gallery2.jpg',
    url: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80'
  }
];

const destDir = path.join(__dirname, 'public', 'images');

async function downloadImages() {
  for (const img of images) {
    try {
      const destPath = path.join(destDir, img.name);
      
      const response = await fetch(img.url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
        }
      });
      
      if (!response.ok) throw new Error(`unexpected response ${response.statusText}`);
      
      const arrayBuffer = await response.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);
      
      fs.writeFileSync(destPath, buffer);
      console.log(`Downloaded ${img.name} size: ${buffer.length} bytes`);
    } catch (e) {
      console.error(`Failed to download ${img.name}:`, e.message);
    }
  }
}

downloadImages();
