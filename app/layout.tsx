import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "ResumeMaker — Build a resume that gets noticed",
  description:
    "Create a professional, ATS-friendly resume with step-by-step career guidance. Download your resume as PDF or Word.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
