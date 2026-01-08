import type { Metadata } from "next";
import { Lora, Playfair_Display } from "next/font/google";
import "./globals.css";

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
            <head>
                <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
            </head>
            <body
                className={`${lora.variable} ${playfair.variable} bg-sepia-light dark:bg-paper-dark text-ink-dark dark:text-[#f3efe8] font-body antialiased min-h-screen flex flex-col`}
            >
                {children}
            </body>
        </html>
    );
}
