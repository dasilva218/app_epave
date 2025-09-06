'use client'
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";

export default function Header() {
  return (
    <header className="bg-white shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo et titre officiel */}
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-gradient-to-br from-gabon-green to-gabon-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-lg">LBV</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900">Mairie de Libreville</h1>
              <p className="text-sm text-gray-600">Système de Gestion des Épaves</p>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <a href="#apropos" className="text-gray-600 hover:text-gabon-green transition-colors">
              À propos
            </a>
            <a href="#fonctionnement" className="text-gray-600 hover:text-gabon-green transition-colors">
              Fonctionnement
            </a>
            <a href="#contact" className="text-gray-600 hover:text-gabon-green transition-colors">
              Contact
            </a>
            <Link href="/login">
              <Button variant="gabon">
                Accès Personnel
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </nav>
          {/* Menu mobile */}
          <div className="md:hidden">
            <Link href="/login">
              <Button variant="gabon" size="sm">
                Connexion
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}