import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "笔记应用",
  description: "高级笔记应用 - 双模式编辑器 + AI智能整理",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="antialiased">{children}</body>
    </html>
  );
}
