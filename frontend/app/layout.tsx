import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SBI Smart Advisor",
  description: "AI Powered Financial Future Advisor",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#070d1d] text-white">
        {children}
      </body>
    </html>
  );
}