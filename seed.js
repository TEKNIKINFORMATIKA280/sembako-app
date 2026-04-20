const fs = require('fs');
const path = require('path');

const DB_PATH = path.join(__dirname, 'data', 'sembako.json');

const seedData = [
  { nama: 'Beras Premium', harga: 65000, stok: 150, deskripsi: 'Beras putih premium kualitas terbaik, cocok untuk keluarga. Bersih dan harum saat dimasak.' },
  { nama: 'Minyak Goreng 2L', harga: 28000, stok: 80, deskripsi: 'Minyak goreng kelapa sawit 2 liter. Jernih, bebas kolesterol, baik untuk kesehatan jantung.' },
  { nama: 'Gula Pasir 1kg', harga: 14500, stok: 5, deskripsi: 'Gula pasir putih halus 1kg. Cocok untuk memasak, membuat kue, dan minuman.' },
  { nama: 'Tepung Terigu 1kg', harga: 12000, stok: 60, deskripsi: 'Tepung terigu serbaguna untuk kue dan masakan. Tekstur halus dan mudah larut.' },
  { nama: 'Garam Dapur 500gr', harga: 4000, stok: 0, deskripsi: 'Garam beryodium untuk masak sehari-hari. Memenuhi kebutuhan yodium harian keluarga.' },
  { nama: 'Mie Instan', harga: 3500, stok: 200, deskripsi: 'Mie instan siap saji berbagai rasa. Cepat dan mudah disiapkan untuk makan siang.' },
];

function ensureDir() {
  const dir = path.dirname(DB_PATH);
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
}

ensureDir();

const now = new Date().toISOString();
const data = {
  sembako: seedData.map((item, i) => ({
    id: `seed-${Date.now()}-${i}`,
    ...item,
    gambar: undefined,
    created_at: now,
    updated_at: now,
  }))
};

fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
console.log(`✅ Seeded ${seedData.length} items ke ${DB_PATH}`);
