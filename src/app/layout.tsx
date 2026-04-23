import type { Metadata } from "next";
import "./globals.css";

// Standard Corporate System Font Stack
const systemFontStack = "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji'";

export const metadata: Metadata = {
  metadataBase: new URL("https://goldcrusher.vercel.app"),
  title: "GoldCrusher | Professional Gold Trading Solutions",
  description: "Experience institutional-grade gold trading algorithms. Optimized for MetaTrader 5 with secured risk protocols and high-fidelity execution.",
  keywords: ["GoldCrusher", "XAUUSD Bot", "Trading Software", "Forex AI", "Institutional Trading System"],
  authors: [{ name: "GoldCrusher Team" }],
  openGraph: {
    title: "GoldCrusher - Professional Trading Intelligence",
    description: "Institutional-grade automated trading for XAUUSD. Precision, security, and performance reliability.",
    images: ["/image/v6.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className="h-full antialiased dark"
      suppressHydrationWarning
      style={{ fontFamily: systemFontStack }}
    >
      <body className="min-h-full flex flex-col font-sans bg-background text-foreground selection:bg-white/10 selection:text-white">
        {children}
      </body>
    </html>
  );
}
