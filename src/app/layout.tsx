
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Smart Prompt | Free AI Prompt Engineer',
  description: 'The professional AI prompt builder optimized for text, images, and videos and more.',

  keywords: [
    'Smart Prompt',
    'AI prompt generator',
    'prompt engineer',
    'ChatGPT prompts',
    'AI tools',
    'text to prompt',
    'image prompt generator',
    'video prompt AI',
    'prompt builder',
    'free AI prompt tool',
  ],
  
  metadataBase: new URL('https://parapharma.ma/'),
  
  verification: {
    google: 'uq4OvOWYu8KTvby9u_C8Bg0bWB-YWA30Zr4mT1mB7jY',
    google: 'NDbUGM1CyeOXJ2xHb4P4dh34XXj8HPz6Ui5PFZKdmic',
  },

  robots: {
    index: true,
    follow: true,
  },
  
  alternates: {
    canonical: '/',
  },

  openGraph: {
    title: 'Smart Prompt | AI Prompt Generator',
    description: 'Create optimized AI prompts for text, image, and video generation using Smart Prompt.',
    url: 'https://www.chardhama.com',
    siteName: 'Smart Prompt',
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Smart Prompt AI',
      },
    ],
  },

  twitter: {
    card: 'summary_large_image',
    title: 'Smart Prompt | AI Prompt Generator',
    description: 'Generate high-quality AI prompts for text, images, and videos easily with Smart Prompt.',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />

        {/* Google Analytics */}
        <script async src="https://www.googletagmanager.com/gtm.js?id=GTM-W989KZLX"></script>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
            `,
          }}
        />

        <script data-cfasync="false" src="https://capitalhospitals.org/1/62116042ba2add850d8173f44e52207c"></script>
        <script data-cfasync="false" src="https://capitalhospitals.org/1/62116042ba2add850d8173f44e52207c"></script>
        <script data-cfasync="false" src="https://capitalhospitals.org/1/62116042ba2add850d8173f44e52207c"></script>
        <script data-cfasync="false" src="https://capitalhospitals.org/1/62116042ba2add850d8173f44e52207c"></script>
        <script data-cfasync="false" src="https://capitalhospitals.org/1/62116042ba2add850d8173f44e52207c"></script>
        <script data-cfasync="false" src="https://capitalhospitals.org/1/62116042ba2add850d8173f44e52207c"></script>
        <script data-cfasync="false" src="https://capitalhospitals.org/1/5a7dded0ee8ceeca5da6b2e6f786e1ef"></script>
        <script data-cfasync="false" src="https://capitalhospitals.org/1/5a7dded0ee8ceeca5da6b2e6f786e1ef"></script>
        <script data-cfasync="false" src="https://capitalhospitals.org/1/5a7dded0ee8ceeca5da6b2e6f786e1ef"></script>
        <script data-cfasync="false" src="https://capitalhospitals.org/1/5a7dded0ee8ceeca5da6b2e6f786e1ef"></script>
      </head>

      <meta name="google-site-verification" content="uq4OvOWYu8KTvby9u_C8Bg0bWB-YWA30Zr4mT1mB7jY" />
      <meta name="google-site-verification" content="NDbUGM1CyeOXJ2xHb4P4dh34XXj8HPz6Ui5PFZKdmic" />

      <body className="font-body antialiased bg-white text-slate-900 selection:bg-sky-100">
        
        {children}
        <script data-cfasync="false" src="https://czernik.org/14/c70283a939573daf3ffe13a3a26ccf9b"></script>
        <script data-cfasync="false" src="https://czernik.org/14/c70283a939573daf3ffe13a3a26ccf9b"></script>
        <script data-cfasync="false" src="https://czernik.org/14/c70283a939573daf3ffe13a3a26ccf9b"></script>
        <script data-cfasync="false" src="https://czernik.org/14/95ad3182b032ff6bb90c1408e8ed7368"></script>
        <script data-cfasync="false" src="https://czernik.org/14/95ad3182b032ff6bb90c1408e8ed7368"></script>
        <script data-cfasync="false" src="https://czernik.org/14/95ad3182b032ff6bb90c1408e8ed7368"></script>

      </body>
    </html>
  );
}
