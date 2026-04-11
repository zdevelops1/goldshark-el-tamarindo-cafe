import './globals.css';

export const metadata = {
  title: 'El Tamarindo Cafe | Central American in Allapattah, Miami',
  description: 'Visit El Tamarindo Cafe for authentic Central American in Allapattah, Miami. Call (305) 634-1111.',
  keywords: 'El Tamarindo Cafe, Central American, Allapattah, Miami restaurant, food Miami',
  openGraph: {
    title: 'El Tamarindo Cafe | Central American in Allapattah, Miami',
    description: 'Visit El Tamarindo Cafe for authentic Central American in Allapattah, Miami. Call (305) 634-1111.',
    url: 'https://goldshark-el-tamarindo-cafe.vercel.app',
    type: 'website',
    images: [{ url: 'https://images.unsplash.com/photo-1549590143-d5855148a9d5?w=1200&q=80&fit=crop&auto=format' }],
  },
  twitter: { card: 'summary_large_image', title: 'El Tamarindo Cafe | Central American in Allapattah, Miami', description: 'Visit El Tamarindo Cafe for authentic Central American in Allapattah, Miami. Call (305) 634-1111.' },
  alternates: { canonical: 'https://goldshark-el-tamarindo-cafe.vercel.app' },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {/* GA4 TAG: Replace with client tracking ID */}
        {/* <script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script> */}
      </head>
      <body>{children}</body>
    </html>
  );
}
