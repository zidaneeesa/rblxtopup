// Centralized site configuration and content data.

export interface RobuxPackage {
  id: string;
  name: string;
  robux: number;
  price: number;
  category: "ecer" | "no-ecer";
  originalPrice?: number;
  badge?: string;
  isPopular?: boolean;
  isOutOfStock?: boolean; // Set true jika paket tertentu ini sedang habis
}

export interface PaymentMethod {
  id: string;
  name: string;
  category: "QRIS" | "E-Wallet";
  icon: string;
  fee: number;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
}

export interface StepItem {
  step: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const siteConfig = {
  name: "WOKSSS STORE",
  brandTitle: "ROBUX VIA USERNAME",
  brandSubtitle: "by woksss",
  tagline: "Top Up Robux Murah & Terpercaya!",
  description:
    "Pemesanan Robux via Username resmi, murah, dan terpercaya by woksss. Tanpa password akun, proses legal via Gamepass, dan pembayaran mudah melalui QRIS & semua E-Wallet.",
  adminWhatsApp: "6285141021824", // Sesuai poster: 62851-4102-1824
  adminDisplayName: "Admin WOKSSS STORE",
  operatingHours: "Buka Setiap Hari (Fast Response)",
  deliveryNote: "Proses cepat via Gamepass setelah konfirmasi pembayaran",

  // ===========================================================================
  // STATUS STOK & MAINTENANCE (Ganti isOutOfStock ke `true` jika stok habis)
  // ===========================================================================
  isOutOfStock: false,
  outOfStockNotice: "Stok Robux saat ini sedang habis. Silakan chat admin via WhatsApp untuk mendapatkan antrean restock!",

  socialLinks: {
    whatsapp: "https://wa.me/6285141021824",
    tiktok: "https://tiktok.com/@woksss",
    discord: "https://discord.gg/woksss",
  },

  accountRequirement: {
    title: "AKUN HARUS 18+",
    description: "Akun harus berusia 18+ atau sudah tertaut dengan akun parent.",
    minOrder: "Minimal Order 100 Robux",
    method: "Via Username (100% Tanpa Password)",
  },

  paymentRules: [
    "Wajib mengisi metode pembayaran yang digunakan.",
    "Wajib menyertakan bukti transfer setelah melakukan pembayaran.",
    "Jika total TF di atas 400K, wajib TF 2x.",
  ],

  notice: "PENTING: Kami tidak pernah meminta password akun Roblox Anda. Hanya butuh Username & Display Name.",

  packages: [
    // === PAKET ECER ===
    { id: "rbx-100", name: "100 Robux", robux: 100, price: 16000, category: "ecer", badge: "Min. Order" },
    { id: "rbx-200", name: "200 Robux", robux: 200, price: 32000, category: "ecer" },
    { id: "rbx-300", name: "300 Robux", robux: 300, price: 48000, category: "ecer" },
    { id: "rbx-400", name: "400 Robux", robux: 400, price: 64000, category: "ecer" },

    // === PAKET NO ECER ===
    { id: "rbx-500", name: "500 Robux", robux: 500, price: 80000, category: "no-ecer", badge: "Populer", isPopular: true },
    { id: "rbx-600", name: "600 Robux", robux: 600, price: 96000, category: "no-ecer" },
    { id: "rbx-700", name: "700 Robux", robux: 700, price: 112000, category: "no-ecer" },
    { id: "rbx-800", name: "800 Robux", robux: 800, price: 128000, category: "no-ecer" },
    { id: "rbx-900", name: "900 Robux", robux: 900, price: 144000, category: "no-ecer" },
    { id: "rbx-1000", name: "1.000 Robux", robux: 1000, price: 160000, category: "no-ecer", badge: "Paling Laris" },
    { id: "rbx-1500", name: "1.500 Robux", robux: 1500, price: 240000, category: "no-ecer" },
    { id: "rbx-2000", name: "2.000 Robux", robux: 2000, price: 320000, category: "no-ecer", badge: "Hemat" },
    { id: "rbx-2500", name: "2.500 Robux", robux: 2500, price: 400000, category: "no-ecer" },
    { id: "rbx-3000", name: "3.000 Robux", robux: 3000, price: 480000, category: "no-ecer" },
    { id: "rbx-3500", name: "3.500 Robux", robux: 3500, price: 560000, category: "no-ecer" },
    { id: "rbx-4000", name: "4.000 Robux", robux: 4000, price: 640000, category: "no-ecer" },
    { id: "rbx-4500", name: "4.500 Robux", robux: 4500, price: 720000, category: "no-ecer" },
    { id: "rbx-5000", name: "5.000 Robux", robux: 5000, price: 800000, category: "no-ecer", badge: "Paket Sultan" },
  ] as RobuxPackage[],

  paymentMethods: [
    {
      id: "qris",
      name: "QRIS (Semua Bank & E-Wallet)",
      category: "QRIS",
      icon: "QrCode",
      fee: 0,
    },
    {
      id: "dana",
      name: "DANA",
      category: "E-Wallet",
      icon: "Wallet",
      fee: 0,
    },
    {
      id: "gopay",
      name: "GoPay",
      category: "E-Wallet",
      icon: "Wallet",
      fee: 0,
    },
    {
      id: "ovo",
      name: "OVO",
      category: "E-Wallet",
      icon: "Wallet",
      fee: 0,
    },
    {
      id: "spay",
      name: "ShopeePay",
      category: "E-Wallet",
      icon: "Wallet",
      fee: 0,
    },
    {
      id: "linkaja",
      name: "LinkAja",
      category: "E-Wallet",
      icon: "Wallet",
      fee: 0,
    },
  ] as PaymentMethod[],

  features: [
    {
      id: "feat-1",
      title: "Via Username (100% Tanpa Password)",
      description: "Kami tidak memerlukan password akun Anda sama sekali. Cukup cantumkan Username & Display Name Roblox Anda.",
      iconName: "Lock",
    },
    {
      id: "feat-2",
      title: "Jalur Legal via Gamepass",
      description: "Robux dikirim melalui pembelian Gamepass resmi pada akun Anda sehingga aman tanpa risiko ban.",
      iconName: "ShieldCheck",
    },
    {
      id: "feat-3",
      title: "Metode Bayar Lengkap (QRIS & E-Wallet)",
      description: "Dukung pembayaran instan melalui QRIS, DANA, GoPay, OVO, ShopeePay, dan LinkAja.",
      iconName: "QrCode",
    },
    {
      id: "feat-4",
      title: "Verifikasi Cepat Langsung ke Admin",
      description: "Pemesanan langsung ditangani Admin WOKSSS STORE di WhatsApp dengan respon cepat dan ramah.",
      iconName: "MessageCircle",
    },
  ] as FeatureItem[],

  steps: [
    {
      step: "1",
      title: "Kirim Rincian & Pembayaran",
      description:
        "Kirim format pesanan dari web ke WhatsApp admin woksss dan selesaikan transfer via QRIS atau E-Wallet pilihan Anda.",
    },
    {
      step: "2",
      title: "Setting Gamepass Roblox",
      description:
        "Admin akan memberikan panduan dan nominal Gamepass yang perlu Anda buat di akun Roblox Anda (tanpa perlu password).",
    },
    {
      step: "3",
      title: "Robux Masuk Legal (Pending)",
      description:
        "Admin membeli Gamepass Anda. Saldo Robux langsung tercatat resmi di akun Anda dengan status 'Pending Robux' dari Roblox.",
    },
  ] as StepItem[],

  faqs: [
    {
      question: "Mengapa akun harus berusia 18+ atau tertaut akun parent?",
      answer: "Roblox menerapkan regulasi keamanan transaksi di mana akun yang berusia 18+ atau yang sudah tertaut dengan parent account dapat membuat dan menerima transaksi Gamepass tanpa pembatasan.",
    },
    {
      question: "Berapa minimal pembelian Robux di WOKSSS STORE?",
      answer: "Minimal pembelian adalah 100 Robux (Rp 16.000) pada kategori Paket Ecer.",
    },
    {
      question: "Apakah saya perlu memberikan password akun Roblox?",
      answer: "Sama sekali TIDAK. Kami tidak pernah meminta password atau login ke akun Anda. Pengiriman murni melalui Username dan pembelian Gamepass.",
    },
    {
      question: "Bagaimana jika total transfer di atas 400K?",
      answer: "Sesuai Peraturan Pembayaran WOKSSS STORE, jika total transfer nominal di atas Rp 400.000 (misalnya 3.000 Robux seharga Rp 480.000), wajib melakukan transfer sebanyak 2 kali.",
    },
    {
      question: "Bagaimana alur pengiriman Robux ke akun saya?",
      answer: "Admin WOKSSS STORE akan memandu Anda membuat Gamepass dengan nominal harga tertentu. Admin akan membeli Gamepass tersebut, dan saldo Robux akan masuk ke akun Anda via sistem resmi Roblox.",
    },
    {
      question: "Berapa lama Robux masuk setelah transaksi?",
      answer: "Setelah admin membeli Gamepass Anda, status Robux akan langsung terlihat di tab 'Pending Robux' pada akun Roblox Anda. Estimasi pending dari Roblox adalah 3 hingga 5 hari kerja.",
    },
  ] as FaqItem[],
};

// Formats number to IDR currency string
export const formatRupiah = (amount: number): string => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
};

export interface OrderData {
  username: string;
  displayName: string;
  selectedPackage: RobuxPackage;
  selectedPayment: PaymentMethod;
  notes?: string;
}

// Generates WhatsApp click-to-chat URL with the exact format required by the user
export const generateWhatsAppLink = (order: OrderData): string => {
  const lines = [
    `username : ${order.username.trim()}`,
    `displayname : ${order.displayName.trim() || "-"}`,
    `jumlah robux : ${order.selectedPackage.robux.toLocaleString()} Robux (${formatRupiah(order.selectedPackage.price)})`,
    `metode pembayaran : ${order.selectedPayment.name}`,
    ``,
    `PERATURAN PEMBAYARAN`,
    `- Wajib mengisi metode pembayaran yang digunakan.`,
    `- Wajib menyertakan bukti transfer setelah melakukan pembayaran.`,
    `- Jika total TF di atas 400K, wajib TF 2x.`,
    ``,
    `Harap isi format order dengan lengkap dan benar yaa!`,
    `Terima kasih sudah order di WOKSSS STORE`,
  ];

  const message = lines.join("\n");
  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.adminWhatsApp}?text=${encodedMessage}`;
};
