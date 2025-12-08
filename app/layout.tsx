import { Toaster } from "@/components/ui/sonner";
import type { Metadata } from "next";
// import { Inter } from "next/font/google";
// import "leaflet/dist/leaflet.css";
import "./globals.css";


// const inter = Inter({
//   subsets: ['latin'],
//   // Optimisation pour les caractères français et les caractères spéciaux africains
//   display: 'swap', // Améliore les performances de rendu sur connexions lentes
//   variable: '--font-inter',
// })

// Métadonnées de l'application - SEO et présentation dans les navigateurs/réseaux sociaux
export const metadata: Metadata = {
  title: {
    default: 'Système Épaves - Mairie de Libreville',
    template: '%s | Système Épaves - Mairie de Libreville'
  },
  description: 'Application de recensement et gestion des épaves de véhicules pour la Mairie de Libreville, Gabon. Signalement en temps réel par les agents municipaux.',
  keywords: [
    'épaves', 'véhicules', 'Libreville', 'Gabon', 'mairie', 'municipal',
    'signalement', 'urbanisme', 'environnement', 'collecte'
  ],

  // Métadonnées spécifiques au contexte gabonais
  authors: [{ name: 'Mairie de Libreville' }],
  creator: 'Services Informatiques - Mairie de Libreville',
  publisher: 'Mairie de Libreville',

  // Configuration pour le partage sur réseaux sociaux
  openGraph: {
    type: 'website',
    locale: 'fr_GA', // Français du Gabon
    url: process.env.NEXT_PUBLIC_APP_URL || 'https://epaves.mairie-libreville.ga',
    siteName: 'Système Épaves - Mairie de Libreville',
    title: 'Recensement des épaves de véhicules - Libreville',
    description: 'Outil de signalement et gestion des épaves de véhicules pour améliorer l\'environnement urbain de Libreville.',
    images: [
      {
        url: '/images/og-image.jpg', // Image représentant Libreville ou l'application
        width: 1200,
        height: 630,
        alt: 'Système de gestion des épaves - Mairie de Libreville'
      }
    ],
  },

  // Configuration PWA pour usage mobile optimisé
  manifest: '/manifest.json',

  // Optimisations pour les moteurs de recherche et l'accessibilité
  robots: {
    index: false, // Application interne, pas d'indexation publique
    follow: false,
  },

  // Configuration pour les navigateurs mobiles (important au Gabon)
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 1,
    userScalable: false, // Évite les zooms accidentels sur mobile
    viewportFit: 'cover', // Gestion des encoches sur mobile moderne
  },

  // Couleur de thème pour les navigateurs mobiles
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#009739' }, // Vert gabonais
    { media: '(prefers-color-scheme: dark)', color: '#009739' },
  ],

  // Configuration pour iOS/Safari
  appleWebApp: {
    capable: true,
    statusBarStyle: 'default',
    title: 'Épaves Libreville',
  },

  // Autres métadonnées techniques
  formatDetection: {
    telephone: true, // Permet la détection automatique des numéros de téléphone
    date: false,
    address: true, // Utile pour les adresses d'épaves
    email: true,
    url: false,
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="" >
      <body
        className={`min-h-screen bg-background font-sans antialiased`}
      >
        <div className="relative flex min-h-screen flex-col">
          <div className="flex-1">
            {children}
          </div>
          {/* <NetworkStatus /> */}
        </div>
        <Toaster
          position="top-right"
          richColors
          closeButton={false}
          toastOptions={{
            className: "bg-white text-black",
            style: {
              fontFamily: "var(--font-geist-sans)",
            },
          }} />
      </body>
    </html >
  );
}
