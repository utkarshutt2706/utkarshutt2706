import type { Metadata, Viewport } from 'next';
import { Anek_Devanagari, Anek_Latin } from 'next/font/google';
import './globals.css';

const latin = Anek_Latin({
    subsets: ['latin'],
    axes: ['wdth'],
    variable: '--font-latin',
});

// Only the Umang translation demo uses this, so it loads on demand.
const devanagari = Anek_Devanagari({
    subsets: ['devanagari'],
    variable: '--font-devanagari',
    preload: false,
});

const title = 'Utkarsh Srivastava, Full Stack Engineer';
const description =
    'Full stack engineer at Anaplan. Since 2019, building platforms for government, SaaS, public transport and hospitality.';
const url = 'https://utkarshutt2706.github.io/utkarshutt2706/';

export const metadata: Metadata = {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
        title,
        description,
        url,
        siteName: 'Utkarsh Srivastava',
        locale: 'en_US',
        type: 'website',
        images: [{ url: `${url}og.png`, width: 1200, height: 630 }],
    },
    twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = { themeColor: '#0d1430' };

export default function RootLayout({
    children,
}: Readonly<{ children: React.ReactNode }>) {
    return (
        <html lang='en' className={`${latin.variable} ${devanagari.variable}`}>
            <body>{children}</body>
        </html>
    );
}
