const WA_NUMBER = "6285748028598";

// Data Produk dengan foto asli yubiee's dari folder assets/
const products = [
  {
    id: 1,
    name: "Pink Lily Pipe Cleaner Bouquet",
    category: "bouquet",
    price: "Rp45.000",
    desc: "Buket bunga lily kawat bulu pink lembut dengan wrapping krem elegan.",
    image: "assets/buket-lily.jpg"
  },
  {
    id: 2,
    name: "Pastel Butterfly Bouquet",
    category: "bouquet",
    price: "Rp55.000",
    desc: "Buket kupu-kupu estetik bernuansa soft pink, cocok untuk kado & wisuda.",
    image: "assets/buket-kupu.jpg"
  },
  {
    id: 3,
    name: "Sweet Snack Bouquet",
    category: "bouquet",
    price: "Rp50.000",
    desc: "Buket cokelat SilverQueen, Pocky, dan bunga mawar artificial biru pastel.",
    image: "assets/buket-snack.jpg"
  },
  {
    id: 4,
    name: "Fluffy Star Pipe Cleaner Keychain",
    category: "keychain",
    price: "Rp15.000",
    desc: "Gantungan kunci kawat bulu bentuk bintang dengan hiasan pita & mutiara.",
    image: "assets/keychain-bintang.jpg"
  },
  {
    id: 5,
    name: "Custom Photo Acrylic Keychain",
    category: "keychain",
    price: "Rp18.000",
    desc: "Keychain akrilik custom foto couple/sahabat dengan tali kepang & lonceng.",
    image: "assets/keychain-foto.jpg"
  },
  {
    id: 6,
    name: "Pom-Pom Braided Bag Charm",
    category: "keychain",
    price: "Rp20.000",
    desc: "Bag charm tali kepang pastel dengan bola pom-pom halus & charm bunga.",
    image: "assets/bag-charm-pink.jpg"
  },
  {
    id: 7,
    name: "Fairy Pastel Beaded Watch",
    category: "watch",
    price: "Rp55.000",
    desc: "Jam tangan analog manis dengan tali lilit manik-manik bunga pastel.",
    image: "assets/beaded-watch.jpg"
  },
  {
    id: 8,
    name: "Cute Pink Bead Bracelet / Strap",
    category: "bracelet",
    price: "Rp15.000",
    desc: "Gelang / phone strap manik-manik tema pink gemas, bisa request ukuran.",
    image: "assets/bracelet-pink.jpg"
  }
];

let selectedProduct = null;

function renderProducts(category = "all") {
  const grid = document.getElementById("product-grid");
  const filtered = category === "all"
    ? products
    : products.filter(p => p.category === category);

  grid.innerHTML = filtered.map(item => `
    <div class="product-card bg-white rounded-2xl border border-pink-100 overflow-hidden flex flex-col">
      <div class="aspect-square bg-blushSoft overflow-hidden">
        <img src="${item.image}" alt="${item.name}" class="w-full h-full object-cover" />
      </div>
      <div class="p-4 flex-1 flex flex-col justify-between space-y-3">
        <div>
          <h3 class="font-semibold text-sm text-sageDark line-clamp-1">${item.name}</h3>
          <p class="text-roseDark font-bold text-base mt-0.5">${item.price}</p>
          <p class="text-xs text-textMuted mt-1 line-clamp-2">${item.desc}</p>
        </div>
        <button onclick="openOrderModal(${item.id})"
                class="w-full bg-roseBtn hover:bg-roseDark text-white text-xs font-semibold py-2.5 rounded-xl transition shadow-xs">
          Pesan via WhatsApp
        </button>
      </div>
    </div>
  `).join("");
}

function filterProducts(category) {
  document.querySelectorAll(".filter-btn").forEach(btn => {
    if (btn.dataset.cat === category) {
      btn.classList.remove("bg-white", "text-textMain", "border", "border-pink-100");
      btn.classList.add("bg-roseBtn", "text-white", "shadow-xs");
    } else {
      btn.classList.remove("bg-roseBtn", "text-white", "shadow-xs");
      btn.classList.add("bg-white", "text-textMain", "border", "border-pink-100");
    }
  });
  renderProducts(category);
}

function openOrderModal(productId) {
  selectedProduct = products.find(p => p.id === productId);
  if (!selectedProduct) return;

  document.getElementById("modalProductName").textContent = selectedProduct.name;
  document.getElementById("modalProductPrice").textContent = "Estimasi Harga: " + selectedProduct.price;
  document.getElementById("orderModal").classList.remove("hidden");
}

function closeModal() {
  document.getElementById("orderModal").classList.add("hidden");
}

document.getElementById("waOrderForm").addEventListener("submit", function (e) {
  e.preventDefault();
  if (!selectedProduct) return;

  const name = document.getElementById("custName").value.trim();
  const date = document.getElementById("orderDate").value;
  const note = document.getElementById("orderNote").value.trim() || "-";

  const message = `Halo kak Yubiee's! Aku mau pesan produk ini ya:\n\n` +
    `• *Produk:* ${selectedProduct.name} (${selectedProduct.price})\n` +
    `• *Nama Pemesan:* ${name}\n` +
    `• *Tanggal Dibutuhkan:* ${date}\n` +
    `• *Catatan/Ucapan:* ${note}\n\n` +
    `Apakah slot masih tersedia kak?`;

  const waUrl = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(waUrl, "_blank");
  closeModal();
});

renderProducts("all");