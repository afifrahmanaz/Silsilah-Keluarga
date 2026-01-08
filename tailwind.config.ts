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
            },
            fontFamily: {
                "display": ["var(--font-playfair-display)", "serif"],
                "body": ["var(--font-lora)", "serif"]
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
            }
        },
    },
    plugins: [],
};
export default config;
