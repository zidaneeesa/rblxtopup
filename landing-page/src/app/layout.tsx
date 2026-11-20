import type { Metadata } from "next";
import "../landing/styles.css";

export const metadata: Metadata = {
  title: "ROBUX VIA USERNAME by woksss - Top Up Robux Murah & Terpercaya",
  description:
    "Pemesanan Robux via Username resmi, murah, dan terpercaya by woksss. 100% tanpa password akun, proses legal via Gamepass, dan pembayaran mudah via QRIS & E-Wallet.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </head>
      <body>{children}</body>
    </html>
  );
}
