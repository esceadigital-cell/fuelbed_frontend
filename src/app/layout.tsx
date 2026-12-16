import type { Metadata } from "next";
import "./globals.scss";
import ServiceWorkerRegister from "@/components/nestedComponents/serviceWorkerRegister/ServiceWorkerRegister";
import localFont from "next/font/local";

// body text
const mainFont = localFont({
    src: [
        { path: "../fonts/die-grotesk-a-regular.woff2", weight: "400", style: "normal" },
        { path: "../fonts/die-grotesk-a-bold.woff2", weight: "700", style: "normal" },
    ],
    variable: "--font-main",
    display: "swap",
});

// large page titles
const displayFont = localFont({
    src: [{ path: "../fonts/die-grotesk-b-regular.woff2", weight: "400", style: "normal" }],
    variable: "--font-display",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Escea Fuelbed Guides",
    description: "Installation guides for Escea fuelbeds",
    icons: {
        apple: "/icons/apple-touch-icon.png",
    },
    appleWebApp: {
        capable: true,
        title: "Fuelbed Guides",
        statusBarStyle: "default",
    },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
    return (
        <html lang="en" className={`${mainFont.variable} ${displayFont.variable}`}>
            <body>
                <ServiceWorkerRegister />
                <main>{children}</main>
            </body>
        </html>
    );
}
