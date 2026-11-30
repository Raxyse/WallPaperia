let wallpapers = [
  {
    id: 1,
    title: "Neon Cyber City",
    category: "cyberpunk",
    rating: 4.9,
    price: 15000,
    image:
      "https://images.unsplash.com/photo-1509198397868-475647b2a1e5?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 2,
    title: "Mount Fuji Sunset",
    category: "pemandangan",
    rating: 4.8,
    price: 12000,
    image:
      "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 3,
    title: "Minimalist Geometry",
    category: "minimalis",
    rating: 4.5,
    price: 10000,
    image:
      "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 4,
    title: "Anime Night Sky",
    category: "anime",
    rating: 5.0,
    price: 20000,
    image:
      "https://images.unsplash.com/photo-1534447677768-be436bb09401?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 5,
    title: "Dark Minimalist Wave",
    category: "minimalis",
    rating: 4.7,
    price: 10000,
    image:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 6,
    title: "Forest Misty Morning",
    category: "pemandangan",
    rating: 4.6,
    price: 15000,
    image:
      "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 7,
    title: "Futuristic Tokyo Street",
    category: "cyberpunk",
    rating: 4.9,
    price: 18000,
    image:
      "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 8,
    title: "Aesthetic Cherry Blossom",
    category: "anime",
    rating: 4.8,
    price: 15000,
    image:
      "https://images.unsplash.com/photo-1522383225653-ed111181a951?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 9,
    title: "Northern Lights Aurora",
    category: "pemandangan",
    rating: 4.9,
    price: 17000,
    image:
      "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 10,
    title: "Abstract Gold Lines",
    category: "minimalis",
    rating: 4.4,
    price: 12000,
    image:
      "https://images.unsplash.com/photo-1604076913837-52ab5629fba9?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 11,
    title: "Cyber Neon Samurai",
    category: "cyberpunk",
    rating: 4.9,
    price: 20000,
    image:
      "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 12,
    title: "Tropical Beach Sunset",
    category: "pemandangan",
    rating: 4.7,
    price: 13000,
    image:
      "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 13,
    title: "Minimal Smooth Gradient",
    category: "minimalis",
    rating: 4.3,
    price: 10000,
    image:
      "https://images.unsplash.com/photo-1579546929518-9e396f3cc809?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 14,
    title: "Anime Chill Vibes",
    category: "anime",
    rating: 4.8,
    price: 16000,
    image:
      "https://images.unsplash.com/photo-1563089145-599997674d42?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 15,
    title: "Neon Highway Speed",
    category: "cyberpunk",
    rating: 4.6,
    price: 15000,
    image:
      "https://images.unsplash.com/photo-1519501025264-65ba15a82390?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 16,
    title: "Autumn Forest Road",
    category: "pemandangan",
    rating: 4.8,
    price: 14000,
    image:
      "https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 17,
    title: "Minimal Space Planet",
    category: "minimalis",
    rating: 4.9,
    price: 11000,
    image:
      "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 18,
    title: "Cyberpunk Alley Rain",
    category: "cyberpunk",
    rating: 4.7,
    price: 19000,
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 19,
    title: "Magical Fantasy Night",
    category: "anime",
    rating: 4.9,
    price: 18000,
    image:
      "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80",
  },
  {
    id: 20,
    title: "Mountain Peak Stars",
    category: "pemandangan",
    rating: 4.8,
    price: 16000,
    image:
      "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80",
  },
];

/* =====================================================================
   WallPaperia - script.js
   Bagian:
     1. Utilitas      (escape HTML, format Rupiah, tanggal lokal, storage)
     2. State & data  (cart, wishlist, riwayat penjualan + persistensi)
     3. Elemen DOM
     4. Autentikasi (demo, sisi klien)
     5. Katalog, detail produk, wishlist, keranjang
     6. Pembayaran (simulasi Midtrans) & struk
     7. Laporan penjualan admin (periode, perhitungan, dashboard)
     8. Ekspor PDF laporan + struk
     9. Event global & inisialisasi
   ===================================================================== */

/* =====================================================================
   1. UTILITAS
   ===================================================================== */
const MONTH_NAMES = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

const PAYMENT_LABELS = {
  gopay: "GoPay",
  qris: "QRIS",
  bca_va: "BCA VA",
  bni_va: "BNI VA",
  bri_va: "BRI VA",
  credit_card: "Kartu Kredit",
  shopeepay: "ShopeePay",
  indomaret: "Indomaret",
};
function paymentLabel(method) {
  return PAYMENT_LABELS[method] || (method ? String(method).toUpperCase() : "-");
}

/** Escape teks sebelum disisipkan ke innerHTML (mencegah XSS). */
function escapeHTML(value) {
  return String(value ?? "").replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
}

const IMG_FALLBACK =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="400" viewBox="0 0 300 400">' +
      '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1e293b"/><stop offset="1" stop-color="#334155"/></linearGradient></defs>' +
      '<rect width="300" height="400" fill="url(#g)"/>' +
      '<text x="150" y="195" font-family="sans-serif" font-size="40" text-anchor="middle" fill="#64748b">🖼</text>' +
      '<text x="150" y="235" font-family="sans-serif" font-size="14" text-anchor="middle" fill="#94a3b8">Gambar tidak tersedia</text></svg>',
  );

/** Hanya izinkan URL gambar http(s) atau data:image; selain itu pakai placeholder. */
function safeImageUrl(url) {
  const value = String(url ?? "").trim();
  if (/^data:image\/(png|jpe?g|gif|webp);/i.test(value)) return value;
  try {
    const u = new URL(value);
    if (u.protocol === "https:" || u.protocol === "http:") return u.href;
  } catch (_) {
    /* URL tidak valid -> placeholder */
  }
  return IMG_FALLBACK;
}

/** Gambar yang gagal dimuat otomatis diganti placeholder (satu kali per elemen). */
document.addEventListener(
  "error",
  (e) => {
    const t = e.target;
    if (t && t.tagName === "IMG" && t.dataset.fallbackApplied !== "1") {
      t.dataset.fallbackApplied = "1";
      t.src = IMG_FALLBACK;
    }
  },
  true,
);

/** Format angka bulat dengan pemisah ribuan titik: 1234567 -> "1.234.567". */
function formatNumberID(n) {
  const v = Math.round(Number(n) || 0);
  return String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}
function formatRupiah(n) {
  const v = Math.round(Number(n) || 0);
  return (v < 0 ? "-Rp " : "Rp ") + formatNumberID(v);
}

/* ---- Tanggal: semua memakai zona waktu LOKAL dan format YYYY-MM-DD ---- */
function pad2(n) {
  return String(n).padStart(2, "0");
}
/** Date -> "YYYY-MM-DD" memakai komponen lokal (BUKAN toISOString/UTC). */
function toISODateLocal(date) {
  return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
}
function isoFromParts(year, month0, day) {
  return `${String(year).padStart(4, "0")}-${pad2(month0 + 1)}-${pad2(day)}`;
}
function todayISO() {
  return toISODateLocal(new Date());
}
/** "YYYY-MM-DD" -> Date lokal (00:00) atau null bila tidak valid. */
function parseISODate(str) {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(str ?? ""));
  if (!m) return null;
  const y = Number(m[1]);
  const mo = Number(m[2]);
  const d = Number(m[3]);
  const dt = new Date(2000, 0, 1);
  dt.setFullYear(y, mo - 1, d);
  dt.setHours(0, 0, 0, 0);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d)
    return null;
  return dt;
}
function daysInMonth(year, month0) {
  return new Date(year, month0 + 1, 0).getDate();
}
/** "2026-09-22" -> "22 September 2026" */
function formatDateID(iso) {
  const d = parseISODate(iso);
  if (!d) return String(iso ?? "-");
  return `${d.getDate()} ${MONTH_NAMES[d.getMonth()]} ${d.getFullYear()}`;
}
/** "2026-09" -> "September 2026" */
function formatMonthKeyID(key) {
  const [y, m] = String(key).split("-");
  return `${MONTH_NAMES[Number(m) - 1] || m} ${y}`;
}
/** Jumlah hari inklusif antara dua tanggal ISO (aman dari DST). */
function inclusiveDayCount(startISO, endISO) {
  const a = parseISODate(startISO);
  const b = parseISODate(endISO);
  if (!a || !b) return 0;
  return (
    Math.round(
      (Date.UTC(b.getFullYear(), b.getMonth(), b.getDate()) -
        Date.UTC(a.getFullYear(), a.getMonth(), a.getDate())) /
        86400000,
    ) + 1
  );
}

/* ---- localStorage aman (bisa gagal di mode privat) ---- */
const STORAGE_KEYS = {
  cart: "wallpaperia.cart.v1",
  wishlist: "wallpaperia.wishlist.v1",
  sales: "wallpaperia.sales.v1",
};
function storageGet(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (_) {
    return fallback;
  }
}
function storageSet(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (_) {
    /* abaikan: penyimpanan penuh / diblokir */
  }
}

/* =====================================================================
   2. STATE & DATA
   ===================================================================== */
let cart = [];
let wishlist = [];
let currentUser = null;
let lastOrder = null;
let selectedPaymentMethod = null;
let tempOrderId = null;

// Riwayat transaksi historis (TIDAK diubah). Tanggal memakai format lokal YYYY-MM-DD.
let salesHistory = [
  {
    orderId: "WLP-1001",
    date: "2026-09-20",
    customer: "Nazril",
    items: [{ title: "Anime Night Sky", category: "anime", price: 20000 }],
    total: 20000,
    payment: "gopay",
    trxId: "TRX-MID-001",
  },
  {
    orderId: "WLP-1002",
    date: "2026-09-21",
    customer: "Rakha",
    items: [{ title: "Neon Cyber City", category: "cyberpunk", price: 15000 }],
    total: 15000,
    payment: "bca_va",
    trxId: "TRX-MID-002",
  },
  {
    orderId: "WLP-1003",
    date: "2026-09-22",
    customer: "Rio",
    items: [
      { title: "Minimalist Geometry", category: "minimalis", price: 10000 },
    ],
    total: 10000,
    payment: "qris",
    trxId: "TRX-MID-003",
  },
];
const SEED_ORDER_IDS = new Set(salesHistory.map((s) => s.orderId));

function isValidSale(s) {
  return (
    s &&
    typeof s === "object" &&
    typeof s.orderId === "string" &&
    parseISODate(s.date) !== null &&
    Array.isArray(s.items) &&
    Number.isFinite(Number(s.total)) &&
    Number(s.total) >= 0
  );
}
/** Muat transaksi baru yang tersimpan di browser (data seed tidak disentuh). */
function loadPersistedSales() {
  const saved = storageGet(STORAGE_KEYS.sales, []);
  if (!Array.isArray(saved)) return;
  saved.filter(isValidSale).forEach((s) => {
    if (!salesHistory.some((x) => x.orderId === s.orderId)) {
      salesHistory.push({
        orderId: String(s.orderId),
        date: s.date,
        customer: String(s.customer ?? "-"),
        items: s.items.map((i) => ({
          title: String(i.title ?? "-"),
          category: String(i.category ?? "-"),
          price: Number(i.price) || 0,
        })),
        total: Number(s.total),
        payment: s.payment || "",
        trxId: s.trxId || "",
      });
    }
  });
}
function persistSales() {
  storageSet(
    STORAGE_KEYS.sales,
    salesHistory.filter((s) => !SEED_ORDER_IDS.has(s.orderId)),
  );
}
function persistCart() {
  storageSet(
    STORAGE_KEYS.cart,
    cart.map((i) => i.id),
  );
}
function persistWishlist() {
  storageSet(STORAGE_KEYS.wishlist, wishlist);
}
function loadCartAndWishlist() {
  const cartIds = storageGet(STORAGE_KEYS.cart, []);
  cart = (Array.isArray(cartIds) ? cartIds : [])
    .map((id) => wallpapers.find((w) => w.id === id))
    .filter(Boolean);
  const wl = storageGet(STORAGE_KEYS.wishlist, []);
  wishlist = (Array.isArray(wl) ? wl : []).filter(
    (id, idx, arr) =>
      arr.indexOf(id) === idx && wallpapers.some((w) => w.id === id),
  );
}

/* =====================================================================
   3. ELEMEN DOM
   ===================================================================== */
function showCustomAlert(pesan) {
  const alertModal = document.getElementById("customAlertModal");
  const alertText = document.getElementById("customAlertText");
  const closeBtn = document.getElementById("closeCustomAlertBtn");
  alertText.innerText = pesan;
  alertModal.style.display = "flex";
  closeBtn.onclick = () => {
    alertModal.style.display = "none";
  };
}

const wallpaperGrid = document.getElementById("wallpaperGrid");
const catalogEmpty = document.getElementById("catalogEmpty");
const filterBtns = document.querySelectorAll(".filter-btn");
const cartBtn = document.getElementById("cartBtn");
const cartModal = document.getElementById("cartModal");
const closeModal = document.getElementById("closeModal");
const cartItemsContainer = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const totalAmount = document.getElementById("totalAmount");
const checkoutBtn = document.getElementById("checkoutBtn");
const wishlistBtn = document.getElementById("wishlistBtn");
const wishlistModal = document.getElementById("wishlistModal");
const closeWishlistModal = document.getElementById("closeWishlistModal");
const wishlistItemsContainer = document.getElementById("wishlistItems");
const wishlistCount = document.getElementById("wishlistCount");
const salesBtn = document.getElementById("salesBtn");
const salesModal = document.getElementById("salesModal");
const closeSalesModal = document.getElementById("closeSalesModal");
const calendarDays = document.getElementById("calendarDays");
const calendarMonthYear = document.getElementById("calendarMonthYear");
const adminManageBtn = document.getElementById("adminManageBtn");
const adminManageModal = document.getElementById("adminManageModal");
const closeAdminManageModal = document.getElementById("closeAdminManageModal");
const btnAddWallpaper = document.getElementById("btnAddWallpaper");
const authGate = document.getElementById("authGate");
const btnShowCustomerLogin = document.getElementById("btnShowCustomerLogin");
const btnShowAdminLogin = document.getElementById("btnShowAdminLogin");
const btnGuest = document.getElementById("btnGuest");
const customerLoginForm = document.getElementById("customerLoginForm");
const adminLoginForm = document.getElementById("adminLoginForm");
const userInfo = document.getElementById("userInfo");
const searchInput = document.getElementById("searchInput");
const detailModal = document.getElementById("detailModal");
const closeDetail = document.getElementById("closeDetail");
const detailWishlistBtn = document.getElementById("detailWishlist");
const paymentModal = document.getElementById("paymentModal");
const closePaymentModal = document.getElementById("closePaymentModal");

function displayTopRatedWallpaper() {
  if (wallpapers.length === 0) return;
  const topRated = wallpapers.reduce((prev, current) =>
    prev.rating > current.rating ? prev : current,
  );
  const topImgElem = document.getElementById("topWallpaperImg");
  const topRatingText = document.getElementById("topRatingText");
  if (topImgElem) {
    topImgElem.src = safeImageUrl(topRated.image);
    topImgElem.alt = topRated.title;
    topImgElem.style.cursor = "pointer";
    topImgElem.onclick = () => openDetail(topRated.id);
  }
  if (topRatingText) {
    topRatingText.innerText = `${topRated.rating.toFixed(1)}/5`;
  }
}

/* =====================================================================
   4. AUTENTIKASI (DEMO, SISI KLIEN)
   Catatan: kredensial admin ada di JavaScript sehingga TIDAK aman untuk
   produksi. Otorisasi admin yang sebenarnya harus dilakukan di server.
   ===================================================================== */
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_RE = /^(?:\+62|62|0)8\d{7,12}$/;
function isValidContact(contact) {
  return EMAIL_RE.test(contact) || PHONE_RE.test(contact.replace(/[\s-]/g, ""));
}

btnShowCustomerLogin.onclick = () => {
  customerLoginForm.style.display = "block";
  adminLoginForm.style.display = "none";
};
btnShowAdminLogin.onclick = () => {
  adminLoginForm.style.display = "block";
  customerLoginForm.style.display = "none";
};
btnGuest.onclick = () => {
  currentUser = { name: "Guest", contact: "-", role: "guest" };
  authGate.style.display = "none";
  updateUserUI();
  renderWallpapers();
};
document.getElementById("doCustLogin").onclick = () => {
  const name = document.getElementById("custName").value.trim();
  const contact = document.getElementById("custContact").value.trim();
  if (!name || !contact) {
    showCustomAlert("Isi Nama + No HP/Gmail dulu!");
    return;
  }
  if (name.length < 2 || name.length > 50) {
    showCustomAlert("Nama harus 2-50 karakter.");
    return;
  }
  if (!isValidContact(contact)) {
    showCustomAlert(
      "Kontak tidak valid. Gunakan email (nama@contoh.com) atau No. HP Indonesia (08xxxxxxxxxx).",
    );
    return;
  }
  currentUser = { name, contact, role: "customer" };
  authGate.style.display = "none";
  updateUserUI();
  renderWallpapers();
};
document.getElementById("doAdminLogin").onclick = () => {
  const user = document.getElementById("adminUser").value.trim();
  const pass = document.getElementById("adminPass").value.trim();
  if (user === "admin" && pass === "admin123") {
    currentUser = {
      name: "Administrator",
      contact: "admin@wallpaperia.com",
      role: "admin",
    };
    authGate.style.display = "none";
    updateUserUI();
    renderWallpapers();
  } else {
    showCustomAlert(
      "Username atau Password Admin salah! (Default: admin / admin123)",
    );
  }
};

function updateUserUI() {
  const adminElements = document.querySelectorAll(".admin-only");
  if (currentUser?.role === "admin") {
    userInfo.innerHTML = `🔐 Panel Admin (${escapeHTML(currentUser.name)}) <button class="btn-secondary" style="padding: 3px 10px; font-size: 0.8rem; margin-left: 8px;" onclick="logout()">Logout</button>`;
    adminElements.forEach((el) => (el.style.display = "inline-block"));
  } else if (currentUser?.role === "customer") {
    userInfo.innerHTML = `👋 Hi, ${escapeHTML(currentUser.name)} <button class="btn-secondary" style="padding: 3px 10px; font-size: 0.8rem; margin-left: 8px;" onclick="logout()">Logout</button>`;
    adminElements.forEach((el) => (el.style.display = "none"));
  } else {
    userInfo.innerHTML = `<button class="btn-secondary" style="padding: 5px 12px; font-size: 0.85rem;" onclick="openAuthModal()">👤 Guest Mode</button>`;
    adminElements.forEach((el) => (el.style.display = "none"));
  }
}
function openAuthModal() {
  authGate.style.display = "flex";
  customerLoginForm.style.display = "none";
  adminLoginForm.style.display = "none";
}
function logout() {
  currentUser = null;
  // Tutup panel admin agar tidak tertinggal terbuka setelah logout.
  salesModal.style.display = "none";
  adminManageModal.style.display = "none";
  authGate.style.display = "flex";
  customerLoginForm.style.display = "none";
  adminLoginForm.style.display = "none";
  updateUserUI();
  renderWallpapers();
}

/* =====================================================================
   5. KATALOG, DETAIL, WISHLIST, KERANJANG
   ===================================================================== */
function getActiveCategory() {
  return document.querySelector(".filter-btn.active")?.dataset.category || "all";
}

function renderWallpapers(
  category = getActiveCategory(),
  keyword = searchInput ? searchInput.value : "",
) {
  wallpaperGrid.innerHTML = "";
  const needle = String(keyword).trim().toLowerCase();
  let filtered = wallpapers.filter((w) => {
    const matchCat = category === "all" || w.category === category;
    const matchKey =
      !needle ||
      w.title.toLowerCase().includes(needle) ||
      w.category.toLowerCase().includes(needle);
    return matchCat && matchKey;
  });
  if (catalogEmpty) catalogEmpty.hidden = filtered.length !== 0;
  filtered.forEach((item) => {
    const card = document.createElement("div");
    card.classList.add("card");
    const deleteBtnAdmin =
      currentUser?.role === "admin"
        ? `<button onclick="deleteWallpaper(${Number(item.id)})" style="background:#f43f5e; color:white; border:none; padding:4px 8px; border-radius:4px; font-size:0.75rem; margin-top:5px; cursor:pointer;">🗑 Hapus Wallpaper</button>`
        : "";
    card.innerHTML = `<img src="${escapeHTML(safeImageUrl(item.image))}" alt="${escapeHTML(item.title)}" loading="lazy" onclick="openDetail(${Number(item.id)})"><div class="card-info"><div class="card-title">${escapeHTML(item.title)}</div><small style="color:#94a3b8">⭐ ${item.rating.toFixed(1)} • ${escapeHTML(item.category)}</small><div class="card-price">${formatRupiah(item.price)}</div><button class="btn-buy" onclick="addToCart(${Number(item.id)})" ${currentUser?.role === "guest" ? 'disabled title="Klik Guest Mode untuk Login"' : ""}>${currentUser?.role === "guest" ? "Login untuk Beli" : "Beli Wallpaper"}</button>${deleteBtnAdmin}</div>`;
    wallpaperGrid.appendChild(card);
  });
}

adminManageBtn.onclick = () => {
  if (currentUser?.role !== "admin") return;
  adminManageModal.style.display = "flex";
};
closeAdminManageModal.onclick = () => (adminManageModal.style.display = "none");
btnAddWallpaper.onclick = () => {
  if (currentUser?.role !== "admin") return;
  const title = document.getElementById("newTitle").value.trim();
  const category = document.getElementById("newCategory").value;
  const price = Number(document.getElementById("newPrice").value);
  const image = document.getElementById("newImage").value.trim();
  if (!title || !price || !image) {
    showCustomAlert("Isi semua data wallpaper!");
    return;
  }
  if (title.length < 2 || title.length > 60) {
    showCustomAlert("Judul wallpaper harus 2-60 karakter.");
    return;
  }
  if (!Number.isInteger(price) || price < 1000 || price > 100000000) {
    showCustomAlert("Harga harus bilangan bulat minimal Rp 1.000.");
    return;
  }
  if (!/^https?:\/\//i.test(image) || safeImageUrl(image) === IMG_FALLBACK) {
    showCustomAlert("URL gambar harus diawali http:// atau https:// dan valid.");
    return;
  }
  const newId = Date.now();
  wallpapers.push({ id: newId, title, category, rating: 5.0, price, image });
  renderWallpapers();
  showCustomAlert("Wallpaper berhasil ditambahkan!");
  adminManageModal.style.display = "none";
  ["newTitle", "newPrice", "newImage"].forEach(
    (id) => (document.getElementById(id).value = ""),
  );
};
function deleteWallpaper(id) {
  if (currentUser?.role !== "admin") return;
  if (confirm("Yakin ingin menghapus wallpaper ini dari katalog?")) {
    wallpapers = wallpapers.filter((w) => w.id !== id);
    // Bersihkan referensi agar counter wishlist/keranjang tetap akurat.
    wishlist = wishlist.filter((wid) => wid !== id);
    cart = cart.filter((c) => c.id !== id);
    persistWishlist();
    persistCart();
    renderWallpapers();
    updateWishlistUI();
    updateCartUI();
  }
}

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    renderWallpapers(btn.dataset.category, searchInput.value);
  });
});
searchInput.addEventListener("input", (e) => {
  renderWallpapers(getActiveCategory(), e.target.value);
});

function openDetail(id) {
  const item = wallpapers.find((w) => w.id === id);
  if (!item) return;
  document.getElementById("detailImg").src = safeImageUrl(item.image);
  document.getElementById("detailImg").alt = item.title;
  document.getElementById("detailTitle").innerText = item.title;
  document.getElementById("detailCat").innerText = item.category;
  document.getElementById("detailPrice").innerText = formatRupiah(item.price);
  const detailRatingElem = document.getElementById("detailRating");
  if (detailRatingElem) {
    detailRatingElem.innerText = `⭐ ${item.rating.toFixed(1)} | Resolusi: 2160x3840 4K`;
  }
  const detailMeta = document.getElementById("detailMeta");
  if (detailMeta) {
    detailMeta.innerText =
      "Wallpaper digital • Tanpa watermark • Link unduhan dikirim setelah pembayaran";
  }
  updateWishlistBtnUI(id);
  detailWishlistBtn.onclick = () => toggleWishlist(id);
  document.getElementById("detailBuyBtn").onclick = () => {
    addToCart(id);
    detailModal.style.display = "none";
  };
  detailModal.style.display = "flex";
}
function toggleWishlist(id) {
  const index = wishlist.indexOf(id);
  if (index > -1) {
    wishlist.splice(index, 1);
  } else {
    wishlist.push(id);
  }
  persistWishlist();
  updateWishlistBtnUI(id);
  updateWishlistUI();
}
function updateWishlistBtnUI(id) {
  const isWishlisted = wishlist.includes(id);
  if (isWishlisted) {
    detailWishlistBtn.innerHTML = "❤ Menyukai";
    detailWishlistBtn.classList.add("active");
  } else {
    detailWishlistBtn.innerHTML = "♡ Wishlist";
    detailWishlistBtn.classList.remove("active");
  }
}
function updateWishlistUI() {
  wishlistCount.innerText = wishlist.length;
  if (wishlist.length === 0) {
    wishlistItemsContainer.innerHTML = "<p>Belum ada wallpaper favorit.</p>";
    return;
  }
  wishlistItemsContainer.innerHTML = "";
  wishlist.forEach((id) => {
    const item = wallpapers.find((w) => w.id === id);
    if (!item) return;
    wishlistItemsContainer.innerHTML += `<div class="wishlist-item-card"><img src="${escapeHTML(safeImageUrl(item.image))}" alt="${escapeHTML(item.title)}"><div class="wishlist-item-info"><strong>${escapeHTML(item.title)}</strong><p style="color:#38bdf8; font-size:0.85rem;">${formatRupiah(item.price)}</p></div><div class="wishlist-actions"><button class="btn-wishlist-buy" onclick="buyFromWishlist(${Number(item.id)})">Beli</button><button class="btn-wishlist-remove" onclick="toggleWishlist(${Number(item.id)})">Hapus</button></div></div>`;
  });
}
function buyFromWishlist(id) {
  addToCart(id);
  // Hanya buka keranjang bila item benar-benar masuk (user sudah login).
  if (currentUser && currentUser.role !== "guest") {
    wishlistModal.style.display = "none";
    cartModal.style.display = "flex";
  }
}
closeDetail.onclick = () => (detailModal.style.display = "none");

function addToCart(id) {
  if (!currentUser) {
    openAuthModal();
    return;
  }
  if (currentUser.role === "guest") {
    showCustomAlert("Mode Guest hanya bisa lihat. Silakan Login untuk beli!");
    openAuthModal();
    return;
  }
  const item = wallpapers.find((i) => i.id === id);
  if (!item) return;
  cart.push(item);
  persistCart();
  updateCartUI();
}
function updateCartUI() {
  cartCount.innerText = cart.length;
  if (cart.length === 0) {
    cartItemsContainer.innerHTML = "<p>Keranjang kosong.</p>";
    totalAmount.innerText = "Rp 0";
    return;
  }
  cartItemsContainer.innerHTML = "";
  let total = 0;
  cart.forEach((item, index) => {
    total += item.price;
    cartItemsContainer.innerHTML += `<div class="cart-item"><div><strong>${escapeHTML(item.title)}</strong><p>${formatRupiah(item.price)}</p></div><button onclick="removeFromCart(${index})" style="background:none; border:none; color:#f43f5e; cursor:pointer;">Hapus</button></div>`;
  });
  totalAmount.innerText = formatRupiah(total);
}
function removeFromCart(i) {
  cart.splice(i, 1);
  persistCart();
  updateCartUI();
}

/* =====================================================================
   6. PEMBAYARAN (SIMULASI MIDTRANS) & STRUK
   Ini hanya simulasi UI - belum ada integrasi server / verifikasi Midtrans.
   ===================================================================== */
function generateOrderId() {
  let id;
  do {
    id = "WLP-" + (Date.now() + Math.floor(Math.random() * 1000)).toString().slice(-6);
  } while (salesHistory.some((s) => s.orderId === id));
  return id;
}

function openPaymentGateway() {
  if (cart.length === 0) return showCustomAlert("Keranjang kosong");
  tempOrderId = generateOrderId();
  const total = cart.reduce((s, i) => s + i.price, 0);
  let summaryHtml = cart
    .map(
      (it) =>
        `<div style="display:flex; justify-content:space-between; font-size:0.85rem; padding:3px 0; color:#cbd5e1;"><span>${escapeHTML(it.title)}</span><span>${formatRupiah(it.price)}</span></div>`,
    )
    .join("");
  document.getElementById("paymentOrderSummary").innerHTML = summaryHtml;
  document.getElementById("paymentTotalAmount").innerText = formatRupiah(total);
  document.getElementById("paymentOrderId").innerText = tempOrderId;
  document.getElementById("paymentCustomerName").innerText = currentUser.name;
  document.getElementById("paymentStep1").style.display = "block";
  document.getElementById("paymentStep2").style.display = "none";
  document.getElementById("paymentStep3").style.display = "none";
  paymentModal.style.display = "flex";
  cartModal.style.display = "none";
}

checkoutBtn.onclick = () => {
  openPaymentGateway();
};

if (closePaymentModal)
  closePaymentModal.onclick = () => {
    paymentModal.style.display = "none";
  };
const cancelBtn = document.getElementById("cancelPaymentBtn");
if (cancelBtn)
  cancelBtn.onclick = () => {
    paymentModal.style.display = "none";
    cartModal.style.display = "flex";
  };

document.querySelectorAll(".pay-method-card").forEach((card) => {
  card.addEventListener("click", () => {
    selectedPaymentMethod = card.dataset.method;
    showSnapSimulation(selectedPaymentMethod);
  });
});

function showSnapSimulation(method) {
  document.getElementById("paymentStep1").style.display = "none";
  document.getElementById("paymentStep2").style.display = "block";
  const methodNames = {
    gopay: { title: "GoPay", desc: "Scan QR / GoPay App", icon: "📱" },
    qris: { title: "QRIS", desc: "Scan QR dengan e-wallet apapun", icon: "🔳" },
    bca_va: {
      title: "BCA Virtual Account",
      desc: "Transfer via m-BCA / ATM BCA",
      icon: "🏦",
    },
    bni_va: {
      title: "BNI Virtual Account",
      desc: "Transfer via BNI Mobile",
      icon: "🏧",
    },
    bri_va: {
      title: "BRI Virtual Account (BRIVA)",
      desc: "Transfer via BRImo",
      icon: "💳",
    },
    credit_card: {
      title: "Kartu Kredit / Debit",
      desc: "Visa / Mastercard / JCB - 3D Secure",
      icon: "💎",
    },
    shopeepay: { title: "ShopeePay", desc: "Bayar via Shopee App", icon: "🛍️" },
    indomaret: {
      title: "Indomaret",
      desc: "Bayar di kasir Indomaret terdekat",
      icon: "🏪",
    },
  };
  const m = methodNames[method] || {
    title: method,
    desc: "Pembayaran Midtrans",
    icon: "💳",
  };
  document.getElementById("snapMethodTitle").innerText = `${m.icon} ${m.title}`;
  document.getElementById("snapMethodDesc").innerText = m.desc;
  const total = cart.reduce((s, i) => s + i.price, 0);
  const totalText = formatRupiah(total);
  const safeName = escapeHTML(currentUser.name);
  const safeOrder = escapeHTML(tempOrderId);
  const safeTitle = escapeHTML(m.title);
  let bodyHtml = "";
  const vaNumber = "70012" + Math.floor(100000000 + Math.random() * 900000000);
  const trxId = "TRX-MID-" + Date.now().toString().slice(-8);
  if (method.includes("va")) {
    bodyHtml = `<p style="font-size:0.9rem; margin-bottom:8px;">Silakan transfer ke Virtual Account berikut:</p><div class="va-number-box"><div style="font-size:0.8rem; color:#64748b;">No. Virtual Account</div><strong style="font-size:1.3rem; letter-spacing:1px;">${vaNumber}</strong><div style="font-size:0.75rem; color:#64748b; margin-top:4px;">a.n. WallPaperia - ${safeName}</div></div><div style="background:#f8fafc; padding:10px; border-radius:8px; font-size:0.85rem;"><div style="display:flex; justify-content:space-between;"><span>Order ID</span><strong>${safeOrder}</strong></div><div style="display:flex; justify-content:space-between;"><span>Total</span><strong style="color:#f43f5e;">${totalText}</strong></div><div style="display:flex; justify-content:space-between;"><span>Expired</span><span>23:59:59</span></div></div><p style="font-size:0.7rem; color:#94a3b8; margin-top:10px;">*Simulasi Midtrans: Klik Saya Sudah Bayar untuk settlement</p>`;
  } else if (
    method === "qris" ||
    method === "gopay" ||
    method === "shopeepay"
  ) {
    bodyHtml = `<div style="display:flex; flex-direction:column; align-items:center; gap:8px;"><p style="font-size:0.9rem;">Scan QR Code untuk bayar</p><div style="width:180px; height:180px; background:#0f172a; border-radius:12px; display:flex; align-items:center; justify-content:center; color:white; font-size:3rem;">QR</div><div style="font-size:0.8rem; color:#64748b;">${safeTitle} • ${totalText}</div><div class="va-number-box" style="width:100%;"><strong>${safeOrder}</strong><div style="font-size:0.7rem;">Order ID</div></div></div>`;
  } else if (method === "credit_card") {
    bodyHtml = `<div style="display:flex; flex-direction:column; gap:10px;"><input placeholder="Nomor Kartu 4111 1111 1111 1111 (Sandbox)" style="padding:10px; border-radius:8px; border:1px solid #e2e8f0;"><div style="display:flex; gap:10px;"><input placeholder="MM/YY" style="flex:1; padding:10px; border-radius:8px; border:1px solid #e2e8f0;"><input placeholder="CVV" style="flex:1; padding:10px; border-radius:8px; border:1px solid #e2e8f0;"></div><div style="background:#fef3c7; padding:8px; border-radius:6px; font-size:0.75rem; color:#92400e;">💡 Sandbox: 4811 1111 1111 1114 • OTP 112233</div><div style="background:#f1f5f9; padding:8px; border-radius:6px; font-size:0.8rem; display:flex; justify-content:space-between;"><span>Total</span><strong>${totalText}</strong></div></div>`;
  } else {
    bodyHtml = `<div style="text-align:center;"><div style="font-size:3rem; margin:10px 0;">🏪</div><p>Kode Pembayaran Indomaret</p><div class="va-number-box"><strong style="font-size:1.3rem;">${vaNumber}</strong></div><p style="font-size:0.8rem; color:#64748b;">Tunjukkan kode ini ke kasir Indomaret</p></div>`;
  }
  document.getElementById("snapSimulationBody").innerHTML = bodyHtml;
  document.getElementById("snapSimulationBody").dataset.trxId = trxId;
}

const confirmPayBtn = document.getElementById("confirmPayBtn");
if (confirmPayBtn)
  confirmPayBtn.onclick = () => {
    processPaymentSuccess();
  };
const continueBtn = document.getElementById("continueToReceiptBtn");
if (continueBtn)
  continueBtn.onclick = () => {
    finalizeOrderAfterPayment();
  };

function processPaymentSuccess() {
  const trxId =
    document.getElementById("snapSimulationBody").dataset.trxId ||
    "TRX-MID-" + Date.now().toString().slice(-8);
  document.getElementById("successMethodName").innerText = paymentLabel(
    selectedPaymentMethod,
  );
  document.getElementById("successTrxId").innerText = trxId;
  document.getElementById("paymentStep2").style.display = "none";
  document.getElementById("paymentStep3").style.display = "block";
  window._lastMidtransData = { method: selectedPaymentMethod, trxId };
}

function finalizeOrderAfterPayment() {
  if (cart.length === 0 || !currentUser) return; // cegah transaksi ganda/kosong
  // Tanggal transaksi: tanggal LOKAL (WIB di Indonesia), bukan UTC.
  const todayStr = toISODateLocal(new Date());
  const orderId = tempOrderId;
  const dateStr = new Date().toLocaleString("id-ID");
  const total = cart.reduce((s, i) => s + i.price, 0);
  const midtransData = window._lastMidtransData || {};
  const itemsSnapshot = cart.map((i) => ({
    title: i.title,
    category: i.category,
    price: i.price,
  }));
  lastOrder = {
    orderId,
    date: dateStr,
    total,
    items: itemsSnapshot,
    customer: currentUser,
    paymentMethod: midtransData.method,
    transactionId: midtransData.trxId,
    paymentStatus: "settlement",
  };
  salesHistory.push({
    orderId,
    date: todayStr,
    customer: currentUser.name,
    items: itemsSnapshot.map((i) => ({ ...i })),
    total,
    payment: midtransData.method,
    trxId: midtransData.trxId,
  });
  persistSales();
  let itemsHtml = lastOrder.items
    .map(
      (it) =>
        `<div class="receipt-item"><span>${escapeHTML(it.title)} (${escapeHTML(it.category)})</span><span>${formatRupiah(it.price)}</span></div>`,
    )
    .join("");
  const safeContact = escapeHTML(currentUser.contact);
  document.getElementById("receiptBody").innerHTML =
    `<p><b>Nama Pelanggan:</b> ${escapeHTML(currentUser.name)}</p><p><b>Kontak:</b> ${safeContact}</p><p><b>No Pesanan:</b> ${escapeHTML(orderId)}</p><p><b>Transaction ID:</b> ${escapeHTML(midtransData.trxId || "-")} (Midtrans)</p><p><b>Metode Bayar:</b> ${escapeHTML(midtransData.method ? midtransData.method.toUpperCase() : "-")} - <span style="color:#10b981; font-weight:bold;">LUNAS</span></p><p><b>Tanggal:</b> ${escapeHTML(dateStr)}</p><hr style="margin:15px 0; border:1px dashed #cbd5e1;">${itemsHtml}<div class="receipt-total"><span>TOTAL BAYAR</span><span>${formatRupiah(total)}</span></div><p style="margin-top:15px; font-size:0.8rem; text-align:center;">✅ Pembayaran terverifikasi Midtrans (settlement)<br/>Link download 4K akan dikirim ke ${safeContact}</p>`;
  paymentModal.style.display = "none";
  document.getElementById("receiptModal").style.display = "flex";
  // Jika modal laporan sedang dibuka, segarkan datanya.
  if (salesModal.style.display === "flex") renderReport();
}

function closeReceiptModal() {
  document.getElementById("receiptModal").style.display = "none";
  cart = [];
  persistCart();
  updateCartUI();
}

/* =====================================================================
   7. LAPORAN PENJUALAN ADMIN
   Empat mode periode: harian, bulanan, rentang tanggal, keseluruhan.
   Seluruh angka dihitung dari transaksi pada periode terpilih saja.
   ===================================================================== */
const REPORT_MODES = ["daily", "monthly", "range", "all"];
const REPORT_TITLES = {
  daily: "Laporan Penjualan Harian",
  monthly: "Laporan Penjualan Bulanan",
  range: "Laporan Penjualan Rentang Tanggal",
  all: "Laporan Penjualan Keseluruhan",
};

// Tanggal nyata saat ini (bukan hardcode). Dihitung saat halaman dimuat.
const _now = new Date();
let selectedReportDate = toISODateLocal(_now); // hari terpilih (mode harian)
let currentDate = new Date(_now.getFullYear(), _now.getMonth(), 1); // bulan yang tampil di kalender

const reportState = {
  mode: "daily",
  monthly: { year: _now.getFullYear(), month: _now.getMonth() }, // month: 0-11
  range: {
    start: toISODateLocal(new Date(_now.getFullYear(), _now.getMonth(), 1)),
    end: toISODateLocal(_now),
  },
};
let lastReport = null; // hasil render terakhir, dipakai oleh ekspor PDF

/** Membangun definisi periode (filter) untuk sebuah mode. */
function getReportPeriod(mode = reportState.mode) {
  const base = { mode, title: REPORT_TITLES[mode], valid: true, error: "" };
  if (mode === "daily") {
    const d = parseISODate(selectedReportDate);
    if (!d)
      return { ...base, valid: false, error: "Tanggal laporan tidak valid." };
    const iso = selectedReportDate;
    return {
      ...base,
      start: iso,
      end: iso,
      label: formatDateID(iso),
      fileTag: `Harian-${iso}`,
      match: (s) => s.date === iso,
    };
  }
  if (mode === "monthly") {
    const { year, month } = reportState.monthly;
    if (!Number.isInteger(year) || !(month >= 0 && month <= 11))
      return { ...base, valid: false, error: "Bulan atau tahun tidak valid." };
    const key = `${String(year).padStart(4, "0")}-${pad2(month + 1)}`;
    return {
      ...base,
      monthKey: key,
      start: `${key}-01`,
      end: `${key}-${pad2(daysInMonth(year, month))}`,
      label: `${MONTH_NAMES[month]} ${year}`,
      fileTag: `Bulanan-${key}`,
      // Cocokkan bulan DAN tahun sekaligus (YYYY-MM), jadi Sep 2025 != Sep 2026.
      match: (s) => s.date.slice(0, 7) === key,
    };
  }
  if (mode === "range") {
    const { start, end } = reportState.range;
    if (!start || !end)
      return {
        ...base,
        valid: false,
        error: "Pilih Tanggal Mulai dan Tanggal Akhir terlebih dahulu.",
      };
    if (!parseISODate(start) || !parseISODate(end))
      return { ...base, valid: false, error: "Format tanggal tidak valid." };
    if (start > end)
      return {
        ...base,
        valid: false,
        error: "Tanggal Mulai tidak boleh lebih besar dari Tanggal Akhir.",
      };
    return {
      ...base,
      start,
      end,
      label: `${formatDateID(start)} s/d ${formatDateID(end)}`,
      fileTag: `Periode-${start}-sd-${end}`,
      // Perbandingan string YYYY-MM-DD = perbandingan kronologis; batas inklusif.
      match: (s) => s.date >= start && s.date <= end,
    };
  }
  return { ...base, label: "Semua periode", fileTag: "Keseluruhan", match: () => true };
}

/** Hitung seluruh statistik dari daftar transaksi (fungsi murni). */
function computeStats(sales) {
  const sorted = [...sales].sort((a, b) =>
    a.date < b.date ? -1 : a.date > b.date ? 1 : 0,
  ); // sort stabil: urutan input dipertahankan pada tanggal yang sama
  let revenue = 0;
  let units = 0;
  const productMap = new Map();
  const monthMap = new Map();
  const dateMap = new Map();
  sorted.forEach((s) => {
    const total = Number(s.total) || 0;
    let saleUnits = 0;
    (s.items || []).forEach((it) => {
      const qty = Number(it.qty) > 0 ? Number(it.qty) : 1;
      saleUnits += qty;
      const key = String(it.title);
      const p = productMap.get(key) || {
        title: key,
        category: it.category,
        units: 0,
        revenue: 0,
      };
      p.units += qty;
      p.revenue += (Number(it.price) || 0) * qty;
      productMap.set(key, p);
    });
    revenue += total;
    units += saleUnits;
    const mKey = s.date.slice(0, 7);
    const m = monthMap.get(mKey) || { key: mKey, transactions: 0, units: 0, revenue: 0 };
    m.transactions += 1;
    m.units += saleUnits;
    m.revenue += total;
    monthMap.set(mKey, m);
    const d = dateMap.get(s.date) || { date: s.date, sales: [], units: 0, revenue: 0 };
    d.sales.push(s);
    d.units += saleUnits;
    d.revenue += total;
    dateMap.set(s.date, d);
  });
  const products = [...productMap.values()].sort(
    (a, b) =>
      b.units - a.units || b.revenue - a.revenue || a.title.localeCompare(b.title),
  );
  const transactions = sorted.length;
  return {
    revenue,
    transactions,
    units,
    average: transactions ? Math.round(revenue / transactions) : 0,
    products,
    bestSeller: products[0] || null,
    months: [...monthMap.values()], // sudah berurutan kronologis
    dates: [...dateMap.values()],
    earliest: sorted[0]?.date || null,
    latest: sorted[sorted.length - 1]?.date || null,
    sales: sorted,
  };
}

/** Bangun laporan lengkap untuk satu mode (periode + transaksi + statistik). */
function buildReport(mode = reportState.mode) {
  const period = getReportPeriod(mode);
  if (!period.valid) return { period, sales: [], stats: computeStats([]) };
  const sales = salesHistory.filter(
    (s) => parseISODate(s.date) !== null && period.match(s),
  );
  const stats = computeStats(sales);
  if (mode === "all") {
    period.start = stats.earliest;
    period.end = stats.latest;
    if (stats.earliest) {
      period.label =
        stats.earliest === stats.latest
          ? formatDateID(stats.earliest)
          : `${formatDateID(stats.earliest)} s/d ${formatDateID(stats.latest)}`;
      period.fileTag = `Keseluruhan-${stats.earliest}-sd-${stats.latest}`;
    }
  }
  return { period, sales: stats.sales, stats };
}

/* ---------- Kontrol: dropdown, kalender, rentang ---------- */
function reportYearBounds() {
  const cy = new Date().getFullYear();
  let min = cy - 5;
  let max = cy + 1;
  salesHistory.forEach((s) => {
    const y = Number(String(s.date).slice(0, 4));
    if (y && y < min) min = y;
    if (y && y > max) max = y;
  });
  const dailyYear = parseISODate(selectedReportDate)?.getFullYear();
  [dailyYear, reportState.monthly.year].forEach((y) => {
    if (y && y < min) min = y;
    if (y && y > max) max = y;
  });
  return { min, max };
}
function populateReportSelects() {
  const monthOpts = MONTH_NAMES.map(
    (n, i) => `<option value="${i}">${n}</option>`,
  ).join("");
  const { min, max } = reportYearBounds();
  let yearOpts = "";
  for (let y = min; y <= max; y++) yearOpts += `<option value="${y}">${y}</option>`;
  ["dailyMonthSelect", "monthlyMonthSelect"].forEach(
    (id) => (document.getElementById(id).innerHTML = monthOpts),
  );
  ["dailyYearSelect", "monthlyYearSelect"].forEach(
    (id) => (document.getElementById(id).innerHTML = yearOpts),
  );
}
function syncReportControls() {
  const d = parseISODate(selectedReportDate) || new Date();
  const dim = daysInMonth(d.getFullYear(), d.getMonth());
  let dayOpts = "";
  for (let i = 1; i <= dim; i++) dayOpts += `<option value="${i}">${i}</option>`;
  const daySel = document.getElementById("dailyDaySelect");
  daySel.innerHTML = dayOpts;
  daySel.value = String(d.getDate());
  document.getElementById("dailyMonthSelect").value = String(d.getMonth());
  document.getElementById("dailyYearSelect").value = String(d.getFullYear());
  document.getElementById("monthlyMonthSelect").value = String(
    reportState.monthly.month,
  );
  document.getElementById("monthlyYearSelect").value = String(
    reportState.monthly.year,
  );
  document.getElementById("rangeStartInput").value = reportState.range.start;
  document.getElementById("rangeEndInput").value = reportState.range.end;
}

function setSelectedDate(iso) {
  const d = parseISODate(iso);
  if (!d) return;
  selectedReportDate = iso;
  currentDate = new Date(d.getFullYear(), d.getMonth(), 1);
  renderReport();
}
/** Geser bulan pada mode harian; hari dijepit ke akhir bulan bila perlu. Aman lintas tahun. */
function shiftSelectedMonth(delta) {
  const d = parseISODate(selectedReportDate) || new Date();
  const target = new Date(d.getFullYear(), d.getMonth() + delta, 1);
  const day = Math.min(d.getDate(), daysInMonth(target.getFullYear(), target.getMonth()));
  setSelectedDate(isoFromParts(target.getFullYear(), target.getMonth(), day));
}
function shiftReportMonth(delta) {
  const target = new Date(
    reportState.monthly.year,
    reportState.monthly.month + delta,
    1,
  );
  reportState.monthly = { year: target.getFullYear(), month: target.getMonth() };
  renderReport();
}

function renderCalendar() {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  calendarMonthYear.innerText = `${MONTH_NAMES[month]} ${year}`;
  calendarDays.innerHTML = "";
  const firstDayIndex = new Date(year, month, 1).getDay();
  const totalDays = daysInMonth(year, month);
  const today = todayISO();
  const salesDates = new Set(salesHistory.map((s) => s.date));
  for (let i = 0; i < firstDayIndex; i++) {
    calendarDays.appendChild(document.createElement("div"));
  }
  for (let day = 1; day <= totalDays; day++) {
    const dayBtn = document.createElement("button");
    dayBtn.type = "button";
    dayBtn.classList.add("day-cell");
    dayBtn.innerText = day;
    const formattedDate = isoFromParts(year, month, day);
    dayBtn.setAttribute("aria-label", formatDateID(formattedDate));
    if (salesDates.has(formattedDate)) dayBtn.classList.add("has-sales");
    if (formattedDate === today) dayBtn.classList.add("today");
    if (formattedDate === selectedReportDate) {
      dayBtn.classList.add("selected");
      dayBtn.setAttribute("aria-pressed", "true");
    }
    dayBtn.onclick = () => setSelectedDate(formattedDate);
    calendarDays.appendChild(dayBtn);
  }
}

/* ---------- Render dashboard ---------- */
function kpiCard(icon, label, value, sub) {
  return `<div class="rp-kpi"><span class="rp-kpi-label">${icon} ${label}</span><strong class="rp-kpi-value">${value}</strong>${sub ? `<small>${sub}</small>` : ""}</div>`;
}

function buildTransactionTable(stats, grouped) {
  let rows = "";
  const renderSale = (s) => {
    const items = (s.items || [])
      .map(
        (i) =>
          `<li>${escapeHTML(i.title)} <small>(${escapeHTML(i.category)})</small></li>`,
      )
      .join("");
    return `<tr>
      <td data-label="Order ID"><strong>${escapeHTML(s.orderId)}</strong><small class="rp-date-sub">${escapeHTML(formatDateID(s.date))}</small></td>
      <td data-label="Pelanggan">${escapeHTML(s.customer)}</td>
      <td data-label="Item Dibeli"><ul class="rp-items">${items}</ul></td>
      <td data-label="Pembayaran"><span class="pay-pill">${escapeHTML(paymentLabel(s.payment))}</span></td>
      <td data-label="Total" class="num"><strong>${formatRupiah(s.total)}</strong></td>
    </tr>`;
  };
  if (grouped) {
    stats.dates.forEach((g) => {
      rows += `<tr class="rp-date-row"><td colspan="5"><span>${escapeHTML(formatDateID(g.date))}</span><small>${g.sales.length} transaksi • ${g.units} unit • ${formatRupiah(g.revenue)}</small></td></tr>`;
      g.sales.forEach((s) => (rows += renderSale(s)));
    });
  } else {
    stats.sales.forEach((s) => (rows += renderSale(s)));
  }
  return `<div class="rp-table-wrap"><table class="rp-table">
    <thead><tr><th>Order ID</th><th>Pelanggan</th><th>Item Dibeli</th><th>Pembayaran</th><th class="num">Total</th></tr></thead>
    <tbody>${rows}</tbody></table></div>`;
}

function buildProductSection(stats) {
  const top = stats.bestSeller;
  const maxRev = Math.max(...stats.products.map((p) => p.revenue), 1);
  const rows = stats.products
    .map(
      (p, i) => `<tr>
      <td data-label="#">${i + 1}</td>
      <td data-label="Wallpaper"><strong>${escapeHTML(p.title)}</strong>${i === 0 ? ' <span class="best-pill">Terlaris</span>' : ""}<div class="rp-bar"><i style="width:${Math.max(4, Math.round((p.revenue / maxRev) * 100))}%"></i></div></td>
      <td data-label="Unit" class="num">${p.units}</td>
      <td data-label="Omzet" class="num">${formatRupiah(p.revenue)}</td>
    </tr>`,
    )
    .join("");
  return `<section class="rp-card">
    <h4>🏆 Performa Produk</h4>
    <p class="rp-best">Terlaris: <strong>${escapeHTML(top.title)}</strong> — ${top.units} unit • ${formatRupiah(top.revenue)}</p>
    <div class="rp-table-wrap"><table class="rp-table rp-table-compact">
      <thead><tr><th>#</th><th>Wallpaper</th><th class="num">Unit</th><th class="num">Omzet</th></tr></thead>
      <tbody>${rows}</tbody></table></div>
  </section>`;
}

function buildMonthlySection(stats) {
  const rows = stats.months
    .map(
      (m) => `<tr>
      <td data-label="Bulan"><strong>${escapeHTML(formatMonthKeyID(m.key))}</strong></td>
      <td data-label="Transaksi" class="num">${m.transactions}</td>
      <td data-label="Unit" class="num">${m.units}</td>
      <td data-label="Omzet" class="num">${formatRupiah(m.revenue)}</td>
    </tr>`,
    )
    .join("");
  return `<section class="rp-card">
    <h4>🗓 Ringkasan per Bulan</h4>
    <div class="rp-table-wrap"><table class="rp-table rp-table-compact">
      <thead><tr><th>Bulan</th><th class="num">Transaksi</th><th class="num">Unit</th><th class="num">Omzet</th></tr></thead>
      <tbody>${rows}</tbody></table></div>
  </section>`;
}

function buildReportHTML(report) {
  const { period, stats } = report;
  let html = `<div class="rp-head"><div><h3>${escapeHTML(period.title)}</h3><p class="rp-sub">${escapeHTML(period.label)}`;
  if (period.mode === "range" && period.start && period.end)
    html += ` <span class="rp-chip">${inclusiveDayCount(period.start, period.end)} hari</span>`;
  html += `</p></div></div>`;
  if (period.mode === "all" && stats.earliest) {
    html += `<p class="rp-meta">Transaksi pertama: <strong>${escapeHTML(formatDateID(stats.earliest))}</strong> • Transaksi terakhir: <strong>${escapeHTML(formatDateID(stats.latest))}</strong></p>`;
  }
  html += `<div class="rp-kpis">
    ${kpiCard("💰", "Total Omzet", formatRupiah(stats.revenue))}
    ${kpiCard("🧾", "Total Transaksi", String(stats.transactions))}
    ${kpiCard("🖼", "Wallpaper Terjual", `${stats.units}<small> unit</small>`)}
    ${kpiCard("📈", "Rata-rata Transaksi", formatRupiah(stats.average))}
  </div>`;
  if (stats.transactions === 0) {
    html += `<div class="rp-empty"><div class="rp-empty-icon">🗂️</div><h4>Belum ada transaksi</h4><p>Tidak ada transaksi pada periode <strong>${escapeHTML(period.label)}</strong>. Coba pilih tanggal, bulan, atau rentang lain.</p></div>`;
    return html;
  }
  const showMonths =
    period.mode === "all" || (period.mode === "range" && stats.months.length > 1);
  html += `<div class="rp-grid">${buildProductSection(stats)}${showMonths ? buildMonthlySection(stats) : ""}</div>`;
  html += `<section class="rp-card"><h4>📋 Riwayat Transaksi</h4>${buildTransactionTable(stats, period.mode !== "daily")}</section>`;
  return html;
}

function showReportError(message) {
  document.getElementById("reportBody").innerHTML =
    `<div class="rp-error" role="alert"><span>⚠️</span><div><strong>Laporan tidak dapat ditampilkan</strong><p>${escapeHTML(message)}</p></div></div>`;
}

function renderReport() {
  const main = document.getElementById("reportMain");
  main.setAttribute("aria-busy", "true");
  try {
    const mode = reportState.mode;
    // Tab & panel kontrol
    document.querySelectorAll(".report-tab").forEach((tab) => {
      const on = tab.dataset.mode === mode;
      tab.classList.toggle("active", on);
      tab.setAttribute("aria-selected", on ? "true" : "false");
    });
    const panels = {
      daily: "ctrlDaily",
      monthly: "ctrlMonthly",
      range: "ctrlRange",
      all: "ctrlAll",
    };
    Object.entries(panels).forEach(([m, id]) => {
      document.getElementById(id).hidden = m !== mode;
    });
    document.querySelectorAll(".btn-export").forEach((b) => {
      b.classList.toggle("active", b.dataset.export === mode);
    });
    syncReportControls();
    if (mode === "daily") renderCalendar();

    const report = buildReport(mode);
    lastReport = report;

    // Pesan validasi rentang tanggal
    const rangeErr = document.getElementById("rangeError");
    const showRangeErr = mode === "range" && !report.period.valid;
    rangeErr.hidden = !showRangeErr;
    rangeErr.innerText = showRangeErr ? report.period.error : "";
    ["rangeStartInput", "rangeEndInput"].forEach((id) =>
      document
        .getElementById(id)
        .setAttribute("aria-invalid", showRangeErr ? "true" : "false"),
    );

    if (mode === "all") {
      const s = report.stats;
      document.getElementById("allTimeHint").innerText = s.earliest
        ? `Rentang data: ${formatDateID(s.earliest)} s/d ${formatDateID(s.latest)}`
        : "Belum ada transaksi tercatat.";
    }

    if (!report.period.valid) showReportError(report.period.error);
    else document.getElementById("reportBody").innerHTML = buildReportHTML(report);
  } catch (err) {
    console.error("Gagal merender laporan:", err);
    lastReport = null;
    showReportError("Terjadi kesalahan saat menyusun laporan. Muat ulang halaman lalu coba lagi.");
  } finally {
    main.setAttribute("aria-busy", "false");
  }
}

function setReportMode(mode) {
  if (!REPORT_MODES.includes(mode)) return;
  reportState.mode = mode;
  renderReport();
}

function openSalesModal() {
  if (currentUser?.role !== "admin") {
    showCustomAlert("Laporan penjualan hanya dapat diakses oleh Admin.");
    return;
  }
  salesModal.style.display = "flex";
  populateReportSelects();
  renderReport();
}

/** Pasang semua event laporan sekali saja (tidak ada listener ganda). */
function initReportUI() {
  document.querySelectorAll(".report-tab").forEach((tab) =>
    tab.addEventListener("click", () => setReportMode(tab.dataset.mode)),
  );
  const onDailySelect = () => {
    const y = Number(document.getElementById("dailyYearSelect").value);
    const m = Number(document.getElementById("dailyMonthSelect").value);
    const dRaw = Number(document.getElementById("dailyDaySelect").value) || 1;
    setSelectedDate(isoFromParts(y, m, Math.min(dRaw, daysInMonth(y, m))));
  };
  ["dailyDaySelect", "dailyMonthSelect", "dailyYearSelect"].forEach((id) =>
    document.getElementById(id).addEventListener("change", onDailySelect),
  );
  document.getElementById("prevMonthBtn").onclick = () => shiftSelectedMonth(-1);
  document.getElementById("nextMonthBtn").onclick = () => shiftSelectedMonth(1);

  const onMonthlySelect = () => {
    reportState.monthly = {
      year: Number(document.getElementById("monthlyYearSelect").value),
      month: Number(document.getElementById("monthlyMonthSelect").value),
    };
    renderReport();
  };
  ["monthlyMonthSelect", "monthlyYearSelect"].forEach((id) =>
    document.getElementById(id).addEventListener("change", onMonthlySelect),
  );
  document.getElementById("reportPrevMonthBtn").onclick = () => shiftReportMonth(-1);
  document.getElementById("reportNextMonthBtn").onclick = () => shiftReportMonth(1);

  const onRangeInput = () => {
    reportState.range = {
      start: document.getElementById("rangeStartInput").value,
      end: document.getElementById("rangeEndInput").value,
    };
    renderReport();
  };
  ["rangeStartInput", "rangeEndInput"].forEach((id) =>
    document.getElementById(id).addEventListener("change", onRangeInput),
  );

  document
    .querySelectorAll(".btn-export")
    .forEach((btn) =>
      btn.addEventListener("click", () => exportReportPdf(btn.dataset.export, btn)),
    );
}

salesBtn.onclick = openSalesModal;
closeSalesModal.onclick = () => (salesModal.style.display = "none");

/* =====================================================================
   8. EKSPOR PDF
   ===================================================================== */
/** jsPDF (font standar) hanya mendukung Latin-1: buang emoji/aksara lain. */
function pdfSafe(value) {
  return String(value ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/[^\x20-\x7E -ÿ]/g, "")
    .trim();
}

/** Nama file mengikuti jenis laporan dan periode. */
function reportFileName(period) {
  return `Laporan-Penjualan-${period.fileTag}.pdf`.replace(/[^A-Za-z0-9._-]/g, "-");
}

/**
 * Membangun dokumen PDF laporan.
 * - Baris transaksi tidak pernah terpotong antar halaman.
 * - Header tabel diulang di halaman lanjutan.
 * - Nomor halaman "Halaman X dari Y" ditambahkan di akhir.
 */
function createReportPdf(report) {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");
  const { period, stats } = report;
  const PW = 210;
  const PH = 297;
  const M = 15;
  const CW = PW - M * 2;
  const BOTTOM = PH - 20;
  const C = {
    navy: [15, 23, 42],
    cyan: [56, 189, 248],
    pink: [244, 63, 94],
    slate: [51, 65, 85],
    muted: [100, 116, 139],
    light: [241, 245, 249],
    band: [226, 240, 253],
    line: [203, 213, 225],
  };
  const generatedAt = `${formatDateID(todayISO())} ${pad2(new Date().getHours())}:${pad2(new Date().getMinutes())}`;
  let y = 0;

  const brand = (x, baseY, size) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(size);
    doc.setTextColor(...C.cyan);
    doc.text("Wall", x, baseY);
    const w = doc.getTextWidth("Wall");
    doc.setTextColor(...C.pink);
    doc.text("Paperia", x + w, baseY);
  };
  const firstHeader = () => {
    doc.setFillColor(...C.navy);
    doc.rect(0, 0, PW, 40, "F");
    brand(M, 22, 20);
    doc.setTextColor(148, 163, 184);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(10);
    doc.text(`${pdfSafe(period.title).toUpperCase()} (ADMIN)`, M, 31);
    y = 52;
  };
  const contHeader = () => {
    doc.setFillColor(...C.navy);
    doc.rect(0, 0, PW, 14, "F");
    brand(M, 9.5, 12);
    doc.setTextColor(148, 163, 184);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(pdfSafe(period.title), PW - M, 9.5, { align: "right" });
    y = 22;
  };
  // Pastikan blok setinggi h muat; jika tidak, pindah halaman. Return true bila pindah.
  const ensure = (h, onNewPage) => {
    if (y + h <= BOTTOM) return false;
    doc.addPage();
    contHeader();
    if (onNewPage) onNewPage();
    return true;
  };
  const sectionTitle = (text) => {
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.setTextColor(...C.navy);
    doc.text(text, M, y);
    y += 6;
  };
  const tableHead = (cols) => {
    doc.setFillColor(...C.light);
    doc.rect(M, y, CW, 8, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...C.slate);
    cols.forEach((c) =>
      doc.text(c.label, c.x, y + 5.5, c.align ? { align: c.align } : undefined),
    );
    y += 8;
  };

  /* ---- Header + info periode ---- */
  firstHeader();
  doc.setTextColor(...C.navy);
  doc.setFontSize(10);
  const info = [
    ["JENIS LAPORAN", pdfSafe(period.title)],
    ["PERIODE", pdfSafe(period.label)],
    ["TANGGAL CETAK", generatedAt],
  ];
  info.forEach(([k, v]) => {
    doc.setFont("helvetica", "bold");
    doc.text(k, M, y);
    doc.setFont("helvetica", "normal");
    const lines = doc.splitTextToSize(`: ${v}`, CW - 40);
    doc.text(lines, M + 38, y);
    y += Math.max(lines.length, 1) * 5 + 1.5;
  });
  y += 4;

  /* ---- Ringkasan statistik ---- */
  const boxes = [
    ["TOTAL OMZET", formatRupiah(stats.revenue)],
    ["TOTAL TRANSAKSI", String(stats.transactions)],
    ["WALLPAPER TERJUAL", `${stats.units} unit`],
    ["RATA-RATA TRANSAKSI", formatRupiah(stats.average)],
  ];
  const gap = 3;
  const bw = (CW - gap * 3) / 4;
  boxes.forEach(([label, value], i) => {
    const bx = M + i * (bw + gap);
    doc.setFillColor(...C.light);
    doc.roundedRect(bx, y, bw, 17, 2, 2, "F");
    doc.setFont("helvetica", "normal");
    doc.setFontSize(6.5);
    doc.setTextColor(...C.muted);
    doc.text(label, bx + 3, y + 5.5);
    doc.setFont("helvetica", "bold");
    let fs = 11;
    doc.setFontSize(fs);
    while (doc.getTextWidth(value) > bw - 6 && fs > 6) {
      fs -= 0.5;
      doc.setFontSize(fs);
    }
    doc.setTextColor(...C.navy);
    doc.text(value, bx + 3, y + 12.5);
  });
  y += 23;
  if (period.mode === "all" && stats.earliest) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.setTextColor(...C.slate);
    doc.text(
      `Transaksi pertama: ${formatDateID(stats.earliest)}   |   Transaksi terakhir: ${formatDateID(stats.latest)}`,
      M,
      y,
    );
    y += 8;
  }

  /* ---- Performa produk ---- */
  if (stats.products.length) {
    ensure(8 + 8 + 8);
    sectionTitle("PERFORMA PRODUK");
    if (stats.bestSeller) {
      doc.setFont("helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(...C.slate);
      const best = doc.splitTextToSize(
        `Terlaris: ${pdfSafe(stats.bestSeller.title)} - ${stats.bestSeller.units} unit, ${formatRupiah(stats.bestSeller.revenue)}`,
        CW,
      );
      doc.text(best, M, y);
      y += best.length * 4.5 + 2;
    }
    const pcols = [
      { label: "#", x: M + 3 },
      { label: "WALLPAPER", x: M + 14 },
      { label: "UNIT", x: M + CW - 48, align: "right" },
      { label: "OMZET", x: M + CW - 3, align: "right" },
    ];
    ensure(16);
    tableHead(pcols);
    stats.products.forEach((p, i) => {
      const lines = doc.splitTextToSize(pdfSafe(p.title), CW - 70);
      const rh = Math.max(7, lines.length * 4.5 + 2.5);
      ensure(rh, () => tableHead(pcols));
      if (i % 2 === 1) {
        doc.setFillColor(248, 250, 252);
        doc.rect(M, y, CW, rh, "F");
      }
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(...C.navy);
      doc.text(String(i + 1), M + 3, y + 4.8);
      doc.text(lines, M + 14, y + 4.8);
      doc.text(String(p.units), M + CW - 48, y + 4.8, { align: "right" });
      doc.text(formatRupiah(p.revenue), M + CW - 3, y + 4.8, { align: "right" });
      y += rh;
    });
    y += 8;
  }

  /* ---- Ringkasan bulanan (keseluruhan / rentang lintas bulan) ---- */
  if (
    stats.months.length > 1 ||
    (period.mode === "all" && stats.months.length > 0)
  ) {
    ensure(8 + 16);
    sectionTitle("RINGKASAN PER BULAN");
    const mcols = [
      { label: "BULAN", x: M + 3 },
      { label: "TRANSAKSI", x: M + CW - 78, align: "right" },
      { label: "UNIT", x: M + CW - 52, align: "right" },
      { label: "OMZET", x: M + CW - 3, align: "right" },
    ];
    tableHead(mcols);
    stats.months.forEach((m, i) => {
      ensure(7, () => tableHead(mcols));
      if (i % 2 === 1) {
        doc.setFillColor(248, 250, 252);
        doc.rect(M, y, CW, 7, "F");
      }
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(...C.navy);
      doc.text(formatMonthKeyID(m.key), M + 3, y + 4.8);
      doc.text(String(m.transactions), M + CW - 78, y + 4.8, { align: "right" });
      doc.text(String(m.units), M + CW - 52, y + 4.8, { align: "right" });
      doc.text(formatRupiah(m.revenue), M + CW - 3, y + 4.8, { align: "right" });
      y += 7;
    });
    y += 8;
  }

  /* ---- Detail transaksi (dikelompokkan per tanggal) ---- */
  const tcols = [
    { label: "NO. PESANAN", x: M + 3 },
    { label: "PELANGGAN", x: M + 31 },
    { label: "ITEM TERJUAL", x: M + 64 },
    { label: "METODE", x: M + 136 },
    { label: "TOTAL", x: M + CW - 3, align: "right" },
  ];
  const itemW = 68;
  const dateBand = (g, cont) => {
    doc.setFillColor(...C.band);
    doc.rect(M, y, CW, 7, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(8.5);
    doc.setTextColor(...C.navy);
    doc.text(`${formatDateID(g.date)}${cont ? " (lanjutan)" : ""}`, M + 3, y + 4.8);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.text(
      `${g.sales.length} transaksi | ${g.units} unit | ${formatRupiah(g.revenue)}`,
      M + CW - 3,
      y + 4.8,
      { align: "right" },
    );
    y += 7;
  };
  const rowMetrics = (sale) => {
    const items = doc.splitTextToSize(
      (sale.items || []).map((i) => pdfSafe(i.title)).join(", "),
      itemW,
    );
    const cust = doc.splitTextToSize(pdfSafe(sale.customer), 30);
    const lines = Math.max(items.length, cust.length, 1);
    return { items, cust, h: Math.max(8, lines * 4.3 + 3.5) };
  };

  ensure(8 + 8 + 8 + 16);
  sectionTitle("DETAIL TRANSAKSI");
  tableHead(tcols);
  stats.dates.forEach((g) => {
    let first = true;
    g.sales.forEach((sale) => {
      const rm = rowMetrics(sale);
      // Pita tanggal tidak boleh sendirian di dasar halaman: butuh muat bersama baris pertama.
      const need = 7 + rm.h; // pita tanggal (bila perlu, termasuk "lanjutan") + baris
      let continued = false;
      const moved = ensure(need, () => {
        tableHead(tcols);
      });
      if (moved && !first) continued = true;
      if (first || continued) dateBand(g, continued);
      first = false;
      doc.setFont("helvetica", "normal");
      doc.setFontSize(8.5);
      doc.setTextColor(...C.navy);
      doc.text(pdfSafe(sale.orderId), M + 3, y + 5);
      doc.text(rm.cust, M + 31, y + 5);
      doc.text(rm.items, M + 64, y + 5);
      doc.text(pdfSafe(paymentLabel(sale.payment)), M + 136, y + 5);
      doc.text(formatRupiah(sale.total), M + CW - 3, y + 5, { align: "right" });
      doc.setDrawColor(...C.line);
      doc.setLineWidth(0.1);
      doc.line(M, y + rm.h, M + CW, y + rm.h);
      y += rm.h;
    });
  });

  /* ---- Total omzet ---- */
  ensure(30);
  y += 6;
  doc.setDrawColor(...C.line);
  doc.setLineWidth(0.4);
  doc.line(M, y, M + CW, y);
  y += 7;
  doc.setFillColor(...C.navy);
  doc.roundedRect(M + CW - 95, y, 95, 20, 2, 2, "F");
  doc.setFont("helvetica", "normal");
  doc.setFontSize(8);
  doc.setTextColor(148, 163, 184);
  doc.text(
    `${stats.transactions} transaksi | ${stats.units} unit`,
    M + CW - 91,
    y + 6.5,
  );
  doc.setFont("helvetica", "bold");
  doc.setFontSize(8.5);
  doc.setTextColor(255, 255, 255);
  doc.text("TOTAL OMZET", M + CW - 91, y + 14);
  doc.setFontSize(12);
  doc.setTextColor(...C.cyan);
  doc.text(formatRupiah(stats.revenue), M + CW - 4, y + 14.5, { align: "right" });

  /* ---- Footer + nomor halaman (setelah jumlah halaman final diketahui) ---- */
  const pages = doc.getNumberOfPages();
  for (let p = 1; p <= pages; p++) {
    doc.setPage(p);
    doc.setDrawColor(...C.line);
    doc.setLineWidth(0.2);
    doc.line(M, PH - 14, M + CW, PH - 14);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(...C.muted);
    doc.text(
      `WallPaperia | ${pdfSafe(period.title)} | Dicetak ${generatedAt}`,
      M,
      PH - 9,
    );
    doc.text(`Halaman ${p} dari ${pages}`, M + CW, PH - 9, { align: "right" });
  }
  return doc;
}

function exportReportPdf(mode, btn) {
  if (!REPORT_MODES.includes(mode)) return;
  if (currentUser?.role !== "admin") {
    showCustomAlert("Ekspor laporan hanya dapat dilakukan oleh Admin.");
    return;
  }
  setReportMode(mode); // layar & PDF selalu sama persis
  const report = lastReport;
  if (!report || !report.period.valid) {
    showCustomAlert(report?.period.error || "Periode laporan tidak valid.");
    return;
  }
  if (report.stats.transactions === 0) {
    showCustomAlert("Tidak ada transaksi pada periode ini untuk dicetak!");
    return;
  }
  if (!window.jspdf || !window.jspdf.jsPDF) {
    showCustomAlert(
      "Library PDF (jsPDF) belum termuat. Periksa koneksi internet lalu muat ulang halaman.",
    );
    return;
  }
  const originalText = btn ? btn.innerText : "";
  if (btn) {
    btn.disabled = true;
    btn.innerText = "Membuat PDF…";
  }
  // Beri browser satu frame untuk menampilkan status "memuat" sebelum pekerjaan berat.
  setTimeout(() => {
    try {
      createReportPdf(report).save(reportFileName(report.period));
    } catch (err) {
      console.error("Gagal membuat PDF:", err);
      showCustomAlert("Gagal membuat PDF: " + (err && err.message ? err.message : err));
    } finally {
      if (btn) {
        btn.disabled = false;
        btn.innerText = originalText;
      }
    }
  }, 30);
}

/* ---- Struk pembelian (PDF) ---- */
document.getElementById("downloadPdfBtn").onclick = () => {
  if (!lastOrder) {
    showCustomAlert("Belum ada pesanan untuk dicetak.");
    return;
  }
  if (!window.jspdf || !window.jspdf.jsPDF) {
    showCustomAlert("Library PDF (jsPDF) belum termuat. Periksa koneksi internet.");
    return;
  }
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF("p", "mm", "a4");
  doc.setFillColor(15, 23, 42);
  doc.rect(0, 0, 210, 40, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(56, 189, 248);
  doc.text("Wall", 20, 22);
  doc.setTextColor(244, 63, 94);
  doc.text("Paperia", 36.5, 22);
  doc.setTextColor(148, 163, 184);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text("Digital Wallpaper Store • Invoice Resmi - Midtrans Lunas", 20, 30);
  let y = 52;
  doc.setTextColor(15, 23, 42);
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("DIBELI OLEH:", 20, y);
  doc.setFont("helvetica", "normal");
  doc.text("Nama", 20, y + 6);
  doc.text(":", 38, y + 6);
  doc.text(`${pdfSafe(lastOrder.customer.name)}`, 42, y + 6);
  doc.text("Kontak", 20, y + 12);
  doc.text(":", 38, y + 12);
  doc.text(`${pdfSafe(lastOrder.customer.contact)}`, 42, y + 12);
  doc.setFont("helvetica", "bold");
  doc.text("RINCIAN TRANSAKSI:", 120, y);
  doc.setFont("helvetica", "normal");
  doc.text("No. Pesanan", 120, y + 6);
  doc.text(":", 145, y + 6);
  doc.text(`${lastOrder.orderId}`, 149, y + 6);
  doc.text("Trx ID", 120, y + 12);
  doc.text(":", 145, y + 12);
  doc.text(`${lastOrder.transactionId || "-"}`, 149, y + 12);
  doc.text("Metode", 120, y + 18);
  doc.text(":", 145, y + 18);
  doc.text(
    `${(lastOrder.paymentMethod || "-").toUpperCase()} - LUNAS`,
    149,
    y + 18,
  );
  y += 28;
  doc.setDrawColor(226, 232, 240);
  doc.setLineWidth(0.5);
  doc.line(20, y, 190, y);
  y += 8;
  const receiptHead = () => {
    doc.setFillColor(241, 245, 249);
    doc.rect(20, y, 170, 8, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(9);
    doc.setTextColor(51, 65, 85);
    doc.text("NO", 24, y + 5.5);
    doc.text("WALLPAPER", 40, y + 5.5);
    doc.text("KATEGORI", 120, y + 5.5);
    doc.text("HARGA", 186, y + 5.5, { align: "right" });
    y += 8;
  };
  receiptHead();
  doc.setFont("helvetica", "normal");
  doc.setTextColor(15, 23, 42);
  lastOrder.items.forEach((item, index) => {
    if (y + 8 > 270) {
      doc.addPage();
      y = 20;
      receiptHead();
      doc.setFont("helvetica", "normal");
      doc.setTextColor(15, 23, 42);
    }
    if (index % 2 === 1) {
      doc.setFillColor(248, 250, 252);
      doc.rect(20, y, 170, 8, "F");
    }
    doc.setFontSize(9);
    doc.text(`${index + 1}`, 24, y + 5.5);
    doc.text(`${pdfSafe(item.title)}`, 40, y + 5.5);
    doc.text(`${pdfSafe(item.category).toUpperCase()}`, 120, y + 5.5);
    doc.text(formatRupiah(item.price), 186, y + 5.5, {
      align: "right",
    });
    y += 8;
  });
  if (y + 60 > 285) {
    doc.addPage();
    y = 20;
  }
  doc.setDrawColor(203, 213, 225);
  doc.line(20, y, 190, y);
  y += 10;
  doc.setFillColor(248, 250, 252);
  doc.roundedRect(120, y, 70, 14, 2, 2, "F");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.setTextColor(51, 65, 85);
  doc.text("TOTAL BAYAR:", 125, y + 9);
  doc.setTextColor(244, 63, 94);
  doc.setFontSize(11);
  doc.text(formatRupiah(lastOrder.total), 185, y + 9, {
    align: "right",
  });
  y += 35;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(148, 163, 184);
  doc.text(`Terima kasih telah berbelanja di WallPaperia!`, 105, y, {
    align: "center",
  });
  doc.text(
    `Pembayaran ${(lastOrder.paymentMethod || "-").toUpperCase()} via Midtrans - ${lastOrder.transactionId}`,
    105,
    y + 5,
    { align: "center" },
  );
  doc.save(`Struk-WallPaperia-${lastOrder.orderId}.pdf`);
};

document.getElementById("closeReceipt").onclick = closeReceiptModal;

/* =====================================================================
   9. EVENT GLOBAL & INISIALISASI
   ===================================================================== */
wishlistBtn.onclick = () => (wishlistModal.style.display = "flex");
closeWishlistModal.onclick = () => (wishlistModal.style.display = "none");
cartBtn.onclick = () => (cartModal.style.display = "flex");
closeModal.onclick = () => (cartModal.style.display = "none");
window.onclick = (e) => {
  if (e.target === cartModal) cartModal.style.display = "none";
  if (e.target === wishlistModal) wishlistModal.style.display = "none";
  if (e.target === salesModal) salesModal.style.display = "none";
  if (e.target === adminManageModal) adminManageModal.style.display = "none";
  if (e.target === detailModal) detailModal.style.display = "none";
  if (e.target === document.getElementById("customAlertModal"))
    document.getElementById("customAlertModal").style.display = "none";
  // Menutup struk lewat klik latar juga harus mengosongkan keranjang.
  if (e.target === document.getElementById("receiptModal")) closeReceiptModal();
  if (e.target === paymentModal) paymentModal.style.display = "none";
};

// Esc menutup modal teratas yang sedang terbuka.
document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape") return;
  const order = [
    document.getElementById("customAlertModal"),
    salesModal,
    adminManageModal,
    detailModal,
    paymentModal,
    wishlistModal,
    cartModal,
  ];
  const open = order.find((m) => m && m.style.display === "flex");
  if (open) open.style.display = "none";
});
// Tombol close (span) dapat diaktifkan dengan keyboard.
document.querySelectorAll(".close-btn[role='button']").forEach((el) =>
  el.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      el.click();
    }
  }),
);

// Navigasi responsif (hamburger).
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
if (menuToggle && mainNav) {
  const setMenu = (open) => {
    mainNav.classList.toggle("open", open);
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
  };
  menuToggle.addEventListener("click", () =>
    setMenu(!mainNav.classList.contains("open")),
  );
  mainNav.querySelectorAll("a").forEach((a) =>
    a.addEventListener("click", () => setMenu(false)),
  );
}

loadPersistedSales();
loadCartAndWishlist();
initReportUI();
renderWallpapers();
displayTopRatedWallpaper();
updateWishlistUI();
updateCartUI();
