import type { Metadata, Viewport } from "next";
import { Providers } from "./providers";
import "./globals.css";

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
  themeColor: '#120026',
};

export const metadata: Metadata = {
  metadataBase: new URL('https://wolfandpravato.com'),
  title: {
    default: 'Wolf & Pravato | Personal Injury Lawyers in Florida | Free Consultation',
    template: '%s | Wolf & Pravato Law Firm',
  },
  description: 'Rated Top 10 Best Law Firms in Florida. Over $200 Million in Settlements. 75+ years of combined experience. Free Attorney Consultation available 24/7. Call (833) 704-4878.',
  keywords: [
    'personal injury lawyer',
    'Florida accident attorney',
    'car accident lawyer',
    'truck accident lawyer',
    'motorcycle accident attorney',
    'Fort Lauderdale lawyer',
    'Lakeland personal injury',
    'wrongful death attorney',
    'free consultation',
    'injury compensation',
    'Wolf and Pravato',
    'Florida law firm',
  ],
  authors: [{ name: 'Wolf & Pravato Law Firm' }],
  creator: 'Wolf & Pravato',
  publisher: 'Wolf & Pravato Law Firm',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  alternates: {
    canonical: '/',
    languages: {
      'en-US': '/en-US',
      'es-ES': '/es',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://wolfandpravato.com',
    siteName: 'Wolf & Pravato Law Firm',
    title: 'Wolf & Pravato | Top-Rated Personal Injury Lawyers in Florida',
    description: 'Rated Top 10 Best Law Firms in Florida. Over $200 Million in Settlements. Free 24/7 consultation. We don\'t get paid unless you win!',
    images: [
      {
        url: '/images/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'Wolf & Pravato - Florida Personal Injury Lawyers',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Wolf & Pravato | Personal Injury Lawyers in Florida',
    description: 'Top 10 Rated Law Firm in Florida. Over $200 Million in Settlements. Free Consultation Available.',
    images: ['/images/twitter-image.jpg'],
    creator: '@wolfandpravato',
    site: '@wolfandpravato',
  },
  robots: {
    index: true,
    follow: true,
    nocache: false,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: false,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
    other: [
      { rel: 'mask-icon', url: '/safari-pinned-tab.svg', color: '#713bb0' },
    ],
  },
  manifest: '/site.webmanifest',
  category: 'Legal Services',
  verification: {
    google: 'your-google-verification-code',
    yandex: 'your-yandex-verification-code',
    yahoo: 'your-yahoo-verification-code',
  },
};

// JSON-LD Structured Data for Law Firm
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'LegalService',
  name: 'Wolf & Pravato Law Firm',
  alternateName: 'The Law Offices of Wolf & Pravato',
  description: 'Top-rated personal injury law firm in Florida with over $200 million in settlements. Specializing in car accidents, truck accidents, motorcycle accidents, and wrongful death cases.',
  url: 'https://wolfandpravato.com',
  logo: 'https://wolfandpravato.com/images/logo.png',
  image: 'https://wolfandpravato.com/images/team.jpg',
  telephone: '+1-833-704-4878',
  email: 'info@wolfandpravato.com',
  priceRange: 'Free Consultation - No Win, No Fee',
  currenciesAccepted: 'USD',
  paymentAccepted: 'Contingency Fee',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '2101 W. Commercial Blvd. Suite 1500',
    addressLocality: 'Fort Lauderdale',
    addressRegion: 'FL',
    postalCode: '33309',
    addressCountry: 'US',
  },
  geo: {
    '@type': 'GeoCoordinates',
    latitude: 26.1901,
    longitude: -80.1695,
  },
  areaServed: [
    {
      '@type': 'State',
      name: 'Florida',
    },
    {
      '@type': 'City',
      name: 'Fort Lauderdale',
    },
    {
      '@type': 'City',
      name: 'Miami',
    },
    {
      '@type': 'City',
      name: 'Lakeland',
    },
    {
      '@type': 'City',
      name: 'Fort Myers',
    },
    {
      '@type': 'City',
      name: 'West Palm Beach',
    },
  ],
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: [
      'Monday',
      'Tuesday',
      'Wednesday',
      'Thursday',
      'Friday',
      'Saturday',
      'Sunday',
    ],
    opens: '00:00',
    closes: '23:59',
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '5.0',
    reviewCount: '500',
    bestRating: '5',
    worstRating: '1',
  },
  sameAs: [
    'https://www.facebook.com/wolfandpravato',
    'https://twitter.com/wolfandpravato',
    'https://www.linkedin.com/company/wolf-pravato',
    'https://www.tiktok.com/@wolfandpravato',
  ],
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Legal Services',
    itemListElement: [
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Personal Injury Law',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Car Accident Claims',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Truck Accident Claims',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Motorcycle Accident Claims',
        },
      },
      {
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: 'Wrongful Death Claims',
        },
      },
    ],
  },
};

// FAQ Structured Data
const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: [
    {
      '@type': 'Question',
      name: 'When Do You Need to Hire a Personal Injury Attorney in Lakeland?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'A personal injury lawyer can help you determine who is responsible for your personal injuries. A lawyer can also evaluate your losses, gather evidence to support your claim and handle negotiations with the at-fault party\'s insurer. You should consider hiring a personal injury attorney if you suffered an accident and want to file a claim for damages.',
      },
    },
    {
      '@type': 'Question',
      name: 'How much does a personal injury lawyer cost?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'At Wolf & Pravato, we work on a contingency fee basis. This means you pay us nothing unless we win your case. We offer free consultations to evaluate your case at no cost to you.',
      },
    },
    {
      '@type': 'Question',
      name: 'How long do I have to file a personal injury claim in Florida?',
      acceptedAnswer: {
        '@type': 'Answer',
        text: 'In Florida, the statute of limitations for most personal injury claims is four years from the date of the injury. However, it\'s best to contact an attorney as soon as possible to ensure you don\'t miss any important deadlines.',
      },
    },
  ],
};

// Organization Structured Data
const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Wolf & Pravato Law Firm',
  url: 'https://wolfandpravato.com',
  logo: 'https://wolfandpravato.com/images/logo.png',
  contactPoint: {
    '@type': 'ContactPoint',
    telephone: '+1-833-704-4878',
    contactType: 'customer service',
    availableLanguage: ['English', 'Spanish'],
    areaServed: 'US',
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
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&family=Tilt+Warp&display=swap" 
          rel="stylesheet" 
        />
        {/* Proxima Nova alternative - using system fonts as fallback */}
        <style>{`
          @font-face {
            font-family: 'Proxima Nova';
            src: local('Proxima Nova'), local('ProximaNova-Regular'), local('Arial');
            font-weight: 400;
            font-style: normal;
          }
          @font-face {
            font-family: 'Proxima Nova';
            src: local('Proxima Nova Semibold'), local('ProximaNova-Semibold'), local('Arial');
            font-weight: 600;
            font-style: normal;
          }
          @font-face {
            font-family: 'Proxima Nova';
            src: local('Proxima Nova Bold'), local('ProximaNova-Bold'), local('Arial');
            font-weight: 700;
            font-style: normal;
          }
        `}</style>
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        
        {/* JSON-LD Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
