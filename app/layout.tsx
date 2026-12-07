import type { Metadata } from "next";
import { Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const noto = Noto_Sans_KR({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "김어진 | DevOps Portfolio",
  description:
    "AWS k3s 이전, GitOps 배포, PostgreSQL 데이터 이전 경험을 담은 김어진의 DevOps 포트폴리오",
  icons: {
    icon: "/icons/mercury-lab.png",
    shortcut: "/icons/mercury-lab.png",
    apple: "/icons/mercury-lab.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko" className="scroll-smooth">
      <body className={noto.variable}>{children}</body>
    </html>
  );
}
