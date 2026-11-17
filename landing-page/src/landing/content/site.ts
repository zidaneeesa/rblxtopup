// Centralized site configuration and content data.

export interface RobuxPackage {
  id: string;
  name: string;
  robux: number;
  price: number;
  originalPrice?: number;
  badge?: string;
  isPopular?: boolean;
}

export interface PaymentMethod {
  id: string;
  name: string;
  category: "E-Wallet" | "QRIS" | "Bank Transfer";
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
  name: "RbxTopup",
  brandTag: "ROBLOX TOPUP CENTER",
  tagline: "Top Up Robux Cepat dan Aman via WhatsApp",
  description:
    "Pemesanan Robux langsung diarahkan ke WhatsApp Admin dengan format otomatis. Proses legal melalui Gamepass, pembayaran via QRIS, DANA, GoPay, dan Bank.",
  adminWhatsApp: "6281234567890", // Ganti dengan nomor WhatsApp admin tujuan (format internasional tanpa tanda plus)
  adminDisplayName: "Admin RbxTopup",
  operatingHours: "Buka Setiap Hari (08.00 - 22.00 WIB)",
  deliveryNote: "Estimasi proses 5 hingga 15 menit setelah konfirmasi transfer",

  socialLinks: {
    whatsapp: "https://wa.me/6281234567890",
    instagram: "https://instagram.com/rbxtopup",
    tiktok: "https://tiktok.com/@rbxtopup",
    discord: "https://discord.gg/rbxtopup",
  },

  notice: "PENTING: Kami tidak pernah meminta password akun Roblox Anda. Hanya butuh Username.",

  packages: [
    { id: "rbx-80", name: "80 Robux", robux: 80, price: 12000, originalPrice: 15000 },
    { id: "rbx-100", name: "100 Robux", robux: 100, price: 15000, originalPrice: 18000 },
    { id: "rbx-400", name: "400 Robux", robux: 400, price: 58000, originalPrice: 70000, badge: "Paling Laris", isPopular: true },
    { id: "rbx-800", name: "800 Robux", robux: 800, price: 114000, originalPrice: 135000, badge: "Hemat" },
    { id: "rbx-1000", name: "1.000 Robux", robux: 1000, price: 140000, originalPrice: 170000 },
    { id: "rbx-1700", name: "1.700 Robux", robux: 1700, price: 235000, originalPrice: 280000 },
    { id: "rbx-2000", name: "2.000 Robux", robux: 2000, price: 275000, originalPrice: 320000, badge: "Paket Sultan" },
    { id: "rbx-4500", name: "4.500 Robux", robux: 4500, price: 590000, originalPrice: 700000 },
    { id: "rbx-10000", name: "10.000 Robux", robux: 10000, price: 1250000, originalPrice: 1500000 },
  ] as RobuxPackage[],

  paymentMethods: [
    { id: "qris", name: "QRIS (Semua E-Wallet & Bank)", category: "QRIS", icon: "QrCode", fee: 0 },
    { id: "dana", name: "DANA", category: "E-Wallet", icon: "Wallet", fee: 0 },
    { id: "gopay", name: "GoPay", category: "E-Wallet", icon: "Wallet", fee: 0 },
    { id: "ovo", name: "OVO", category: "E-Wallet", icon: "Wallet", fee: 0 },
    { id: "spay", name: "ShopeePay", category: "E-Wallet", icon: "Wallet", fee: 0 },
    { id: "bca", name: "Bank BCA", category: "Bank Transfer", icon: "CreditCard", fee: 0 },
    { id: "bri", name: "Bank BRI", category: "Bank Transfer", icon: "CreditCard", fee: 0 },
    { id: "mandiri", name: "Bank Mandiri", category: "Bank Transfer", icon: "CreditCard", fee: 0 },
  ] as PaymentMethod[],

  features: [
    {
      id: "feat-1",
      title: "Jalur Legal via Gamepass",
      description: "Robux dikirim melalui pembelian Gamepass resmi yang Anda buat, aman tanpa risiko ban.",
      iconName: "ShieldCheck",
    },
    {
      id: "feat-2",
      title: "100% Tanpa Password",
      description: "Kami tidak memerlukan login akun Anda. Cukup tuliskan Username Roblox Anda.",
      iconName: "Lock",
    },
    {
      id: "feat-3",
      title: "Verifikasi Cepat via WhatsApp",
      description: "Pemesanan langsung ditangani admin via WhatsApp, chat langsung terhubung.",
      iconName: "MessageCircle",
    },
    {
      id: "feat-4",
      title: "Garansi Pembelian",
      description: "Jika terjadi kendala teknis atau stok kosong sebelum diproses, dana dikembalikan penuh.",
      iconName: "RefreshCw",
    },
  ] as FeatureItem[],

  steps: [
    {
      step: "1",
      title: "Masukkan Username Roblox",
      description: "Ketik Username akun Roblox tujuan Anda.",
    },
    {
      step: "2",
      title: "Pilih Nominal & Pembayaran",
      description: "Tentukan nominal Robux dan metode transfer yang Anda inginkan.",
    },
    {
      step: "3",
      title: "Kirim Rincian ke WhatsApp",
      description: "Klik Beli via WhatsApp. Teks pesanan otomatis terisi dan siap dikirim ke admin.",
    },
  ] as StepItem[],

  faqs: [
    {
      question: "Apakah saya perlu memberikan password Roblox saya?",
      answer: "Tidak. Jangan pernah membagikan password kepada siapa pun. Kami hanya meminta Username Roblox Anda untuk membeli Gamepass yang telah Anda buat.",
    },
    {
      question: "Bagaimana alur pengiriman Robux ke akun saya?",
      answer: "Admin akan memandu Anda membuat Gamepass dengan harga tertentu di akun Roblox Anda, kemudian admin akan membeli Gamepass tersebut sehingga saldo Robux masuk ke akun Anda.",
    },
    {
      question: "Kapan Robux akan masuk?",
      answer: "Setelah admin membeli Gamepass Anda, status Robux akan masuk ke 'Pending Robux' pada akun Roblox Anda (estimasi waktu pending dari sistem Roblox adalah 3 hingga 5 hari kerja).",
    },
    {
      question: "Bagaimana jika ada kesalahan ketik username?",
      answer: "Beri tahu admin di chat WhatsApp sebelum pembayaran diverifikasi agar admin dapat mencatat username yang benar.",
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
  selectedPackage: RobuxPackage;
  selectedPayment: PaymentMethod;
  notes?: string;
}

// Generates WhatsApp click-to-chat URL with prefilled order details
export const generateWhatsAppLink = (order: OrderData): string => {
  const invoiceId = `RBX-${Date.now().toString().slice(-6)}`;
  const message = [
    `Halo ${siteConfig.adminDisplayName}, saya mau order Topup Robux.`,
    ``,
    `RINCIAN PESANAN (${invoiceId}):`,
    `* Username Roblox: ${order.username.trim()}`,
    `* Paket: ${order.selectedPackage.name} (${order.selectedPackage.robux.toLocaleString()} R$)`,
    `* Metode Bayar: ${order.selectedPayment.name}`,
    `* Total Tagihan: ${formatRupiah(order.selectedPackage.price)}`,
    order.notes ? `* Catatan: ${order.notes}` : "",
    ``,
    `Mohon info rekening atau QRIS pembayarannya. Terima kasih.`,
  ]
    .filter(Boolean)
    .join("\n");

  const encodedMessage = encodeURIComponent(message);
  return `https://wa.me/${siteConfig.adminWhatsApp}?text=${encodedMessage}`;
};
