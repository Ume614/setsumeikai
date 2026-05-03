import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "開智所沢 第一志望向け 学校見学ガイド",
  description: "新座駅から1時間以内で通える併願候補校の比較・説明会確認・申込導線を整理した受験サポートサイト"
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ja">
      <body>{children}</body>
    </html>
  );
}
