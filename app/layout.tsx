import type { Metadata } from "next";
import type { ReactNode } from "react";
import { profile } from "../data/portfolio";
import "./globals.css";

export const metadata: Metadata = {
  title: `${profile.name} | ${profile.role} 포트폴리오`,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
