import "./globals.css";

export const metadata = {
  title: "Mawaddah Indonesia — Ta'aruf & Walimah Syar'i",
  description:
    "Mawaddah Indonesia membantu proses ta'aruf dan perkenalan menuju pernikahan dengan pendampingan yang sesuai syariat.",
  applicationName: "Mawaddah Indonesia",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#a855f7",
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-white text-slate-800 antialiased">{children}</body>
    </html>
  );
}
