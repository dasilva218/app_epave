// Page d'accueil publique - Vitrine institutionnelle du système
// Cette page présente officiellement l'initiative municipale de gestion des épaves
import About from '@/components/landing-page/About'
import Contact from '@/components/landing-page/Contact'
import Fontion from '@/components/landing-page/Fontion'
import Footer from '@/components/landing-page/Footer'
import Header from '@/components/landing-page/Header'
import Hero from '@/components/landing-page/Hero'
import { Metadata } from 'next'

// Métadonnées pour la page d'accueil
export const metadata: Metadata = {
  title: 'Système de Gestion des Épaves - Mairie de Libreville',
  description: 'Initiative municipale pour le recensement et la gestion des épaves de véhicules à Libreville. Améliorer l\'environnement urbain et la qualité de vie des citoyens gabonais.',
  keywords: [
    'épaves', 'véhicules', 'Libreville', 'Gabon', 'environnement', 'urbanisme',
    'municipalité', 'développement durable', 'qualité de vie'
  ],
  openGraph: {
    title: 'Gestion des Épaves - Mairie de Libreville',
    description: 'Initiative municipale pour un Libreville plus propre et plus sûr',
    type: 'website',
    locale: 'fr_GA',
  }
}

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* Header avec navigation */}
      <Header />
      {/* Section héro */}
      <Hero />
      {/* Section à propos */}
      <About />
      {/* Section fonctionnement */}
      <Fontion />
      {/* Section contact */}
      <Contact />
      {/* Footer */}
      <Footer />
    </div>
  )
}