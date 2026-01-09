import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#8C7335", // Antique Bronze/Gold
                "primary-dark": "#6b5828",
                "sepia-light": "#F9F6F0", // Very light cream
                "sepia-medium": "#F0EAD6", // Eggshell/Parchment - Header BG
                "sepia-dark": "#E6DCC3", // Darker antique paper
                "ink-dark": "#2C241B", // Dark brown ink - Main Text
                "ink-light": "#5D4E3C", // Lighter brown ink
                "paper-dark": "#1a160e",

                // New additions for Silsilah Section
                "vintage-paper": "#F0EAD6",
                "vintage-dark": "#4A3B32",
                "vintage-brown": "#8C705F",
                "vintage-gold": "#C1A173",
                "vintage-ink": "#2C241F",
                "sepia-overlay": "rgba(62, 39, 35, 0.4)",
            },
            fontFamily: {
                "display": ["var(--font-playfair-display)", "serif"],
                "body": ["var(--font-lora)", "serif"],
                // New font for Silsilah
                "newsreader": ["var(--font-newsreader)", "serif"],
            },
            borderRadius: {
                "DEFAULT": "0.375rem",
                "sm": "0.125rem",
                "md": "0.375rem",
                "lg": "0.5rem",
                "xl": "0.75rem"
            },
            boxShadow: {
                "vintage": "0 4px 20px -2px rgba(44, 36, 27, 0.1)",
                "vintage-inner": "inset 0 2px 4px 0 rgba(0, 0, 0, 0.05)",

                // New shadows
                'soft-vintage': '0 4px 20px -2px rgba(74, 59, 50, 0.1)',
                'deep-vintage': '0 10px 30px -5px rgba(44, 36, 31, 0.25)',
                'inner-border': 'inset 0 0 0 1px rgba(193, 161, 115, 0.3)',
            },
            backgroundImage: {
                'paper-texture': "url('https://www.transparenttextures.com/patterns/cream-paper.png')",
            }
        },
    },
    plugins: [],
};
export default config;
