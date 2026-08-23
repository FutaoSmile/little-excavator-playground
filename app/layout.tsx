import type { Metadata } from "next";
import "./globals.css";
import "./part-art.css";

export const metadata: Metadata = {
  title: "挖掘机，出发！｜宝宝的工程车乐园",
  description: "给三岁宝宝的挖掘机互动认知网站：看一看、听一听、玩一玩。",
  openGraph: { title: "挖掘机，出发！", description: "给三岁宝宝的挖掘机互动乐园", images: ["/og.png"] },
  twitter: { card: "summary_large_image", title: "挖掘机，出发！", description: "给三岁宝宝的挖掘机互动乐园", images: ["/og.png"] },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN"><body>{children}</body></html>
  );
}
