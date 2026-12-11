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
    "사내 시스템 운영 배포와 Mercury Lab의 AWS 이전, 데이터 보호, Terraform, 모니터링 경험을 담은 김어진의 DevOps 포트폴리오",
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
