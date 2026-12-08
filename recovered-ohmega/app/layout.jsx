import './globals.css';
import './navigation-polish.css';
import './premium-engineer.css';
import './v3-2-polish.css';
import './virage-typography.css';
import './layout-refinements.css';
import SiteAnalytics from './SiteAnalytics';
import MotionEngine from './MotionEngine';
import Splash from './Splash';
import './bd-motion.css';
import './premium-v24.css';
import './premium-v25.css';
import './immersive-v05.css';
import './monochrome-system.css';

const siteUrl = 'https://b-diaw.com';
const orcidUrl = 'https://orcid.org/0009-0003-4015-7854';
const publicName = 'Birane DIAW';
// Production refresh: dynamic portfolio architecture.

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${publicName} — Electrical Power Systems & Control Systems Engineering`,
    template: `%s | ${publicName}`,
  },
  description:
    `Engineering portfolio of ${publicName}, Electrical Engineering and Intelligent Systems student at EMSI: electrical power systems, advanced control, power electronics, electrification, industrial automation and applied AI.`,
  authors: [{ name: 'Birane DIAW', url: siteUrl }],
  creator: 'Birane DIAW',
  publisher: 'Birane DIAW',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: 'profile',
    url: siteUrl,
    siteName: `${publicName} — BD`,
    title: `${publicName} — Electrical Power Systems & Control Systems Engineering`,
    description:
      'Engineering portfolio and research in electrical power systems, advanced control, power electronics, electrification and industrial automation.',
    images: [{ url: '/bd-share-v2.png', width: 1200, height: 630, alt: `BD — ${publicName}: Electrical Power Systems & Control Systems Engineering` }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${publicName} — Electrical Power Systems & Control Systems Engineering`,
    description:
      'Engineering portfolio and research in electrical power systems, advanced control, power electronics, electrification and industrial automation.',
    images: ['/bd-share-v2.png'],
  },
  icons: {
    icon: [{url:'/bd-icon-v2.png',type:'image/png',sizes:'48x48'},{url:'/bd-mark-v2.svg',type:'image/svg+xml'}],
    shortcut: '/favicon.ico',
    apple: [{url:'/apple-touch-icon.png?v=bd2',sizes:'180x180',type:'image/png'}],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
};

const profileJsonLd = [
  {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': siteUrl + '/#website',
    url: siteUrl,
    name: 'Birane DIAW — BD',
    inLanguage: 'en',
    publisher: {
      '@type': 'Person',
      '@id': siteUrl + '/#birane-diaw',
      name: 'Birane DIAW',
    },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ScholarlyArticle',
    '@id': siteUrl + '/#grid-forming-vsm-vsc-hvdc-paper',
    url: siteUrl + '/#research',
    headline:
      'Grid-Forming Virtual Synchronous Machine Control with Battery Storage for Frequency Stability in Multiterminal High-Voltage Direct-Current Systems',
    author: {
      '@type': 'Person',
      '@id': siteUrl + '/#birane-diaw',
      name: 'Birane DIAW',
      sameAs: [orcidUrl],
    },
    isPartOf: {
      '@type': 'Periodical',
      name: 'Journal of Undergraduate Research International',
    },
    identifier: 'JURI-00314-2026-02',
    creativeWorkStatus: 'Accepted for publication; DOI pending',
    about: [
      'Grid-forming control',
      'Virtual synchronous machine',
      'VSC-HVDC',
      'Battery energy storage',
      'Frequency stability',
      'Renewable power systems',
    ],
    inLanguage: 'en',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    '@id': siteUrl + '/#profile',
    url: siteUrl,
    name: 'Birane DIAW — Electrical Engineering Portfolio',
    isPartOf: { '@id': siteUrl + '/#website' },
    mainEntity: {
      '@type': 'Person',
      '@id': siteUrl + '/#birane-diaw',
      name: 'Birane DIAW',
      url: siteUrl,
      identifier: {
        '@type': 'PropertyValue',
        propertyID: 'ORCID',
        value: '0009-0003-4015-7854',
        url: orcidUrl,
      },
      jobTitle: 'State Engineering Student — Electrical Engineering & Intelligent Systems',
      sameAs: [
        orcidUrl,
        'https://github.com/diawbirane10-lgtm',
        'https://www.linkedin.com/in/birane-diaw-b83b47374',
        'https://x.com/epsilonp0',
      ],
      knowsAbout: [
        'Electrical engineering',
        'Power systems',
        'Control systems engineering',
        'Power electronics',
        'Smart grids',
        'HVDC',
        'HVAC',
        'Grid-forming control',
        'Renewable energy',
        'Industrial automation',
        'MATLAB/Simulink',
        'Digital twins',
        'Embedded systems',
      ],
    },
  },
];

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{__html:`try{if(location.pathname==="/"&&!matchMedia("(prefers-reduced-motion: reduce)").matches){window.__bdIntroStart=performance.now();document.documentElement.dataset.bdIntro="1";setTimeout(()=>{delete document.documentElement.dataset.bdIntro},2200)}}catch(e){}`}}/></head>
      <body>
        <Splash />
        <MotionEngine />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
        />
        {children}
        <SiteAnalytics />
      </body>
    </html>
  );
}
