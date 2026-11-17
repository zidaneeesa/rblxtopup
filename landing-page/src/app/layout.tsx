import type { Metadata } from "next";
import "../landing/styles.css";

export const metadata: Metadata = {
  title: "RbxTopup - Top Up Robux Langsung ke WhatsApp Admin",
  description:
    "Layanan pemesanan Robux aman tanpa password akun. Pilih paket dan konfirmasi langsung ke WhatsApp admin via sistem Gamepass resmi.",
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
