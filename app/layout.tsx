import type { Metadata } from "next";
import { Lora, Playfair_Display } from "next/font/google";
import "./globals.css";
import PageHeader from "@/components/PageHeader";

const lora = Lora({
    subsets: ["latin"],
    variable: "--font-lora",
    display: "swap",
});

const playfair = Playfair_Display({
    subsets: ["latin"],
    variable: "--font-playfair-display",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Keluarga Besar Wijaya - Vintage Heritage",
    description: "Silsilah & Sejarah Keluarga",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en" className="light">
            <body
                className={`${lora.variable} ${playfair.variable} bg-sepia-light dark:bg-paper-dark text-ink-dark dark:text-[#f3efe8] font-body antialiased min-h-screen flex flex-col`}
            >
                <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
                <PageHeader />
                {children}
            </body>
        </html>
    );
}
