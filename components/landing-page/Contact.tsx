import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
export default function Contact() {
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Contactez-nous
            </h2>
            <p className="text-xl text-gray-600">
              Notre équipe est à votre disposition pour répondre à vos questions
              et traiter vos signalements d'épaves.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

            {/* Informations de contact */}
            <Card>
              <CardHeader>
                <CardTitle>Service Gestion des Épaves</CardTitle>
                <CardDescription>
                  Mairie de Libreville - Direction de l'Environnement
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-3">
                  <Phone className="w-5 h-5 text-gabon-green" />
                  <div>
                    <p className="font-medium">Numéro vert (gratuit)</p>
                    <p className="text-gray-600">06 00 00 00</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <Mail className="w-5 h-5 text-gabon-green" />
                  <div>
                    <p className="font-medium">Email</p>
                    <p className="text-gray-600">epaves@mairie-libreville.ga</p>
                  </div>
                </div>

                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-gabon-green" />
                  <div>
                    <p className="font-medium">Adresse</p>
                    <p className="text-gray-600">
                      Avenue de l'Indépendance<br />
                      BP 2111, Libreville, Gabon
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Horaires et liens utiles */}
            <Card>
              <CardHeader>
                <CardTitle>Horaires de service</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-medium mb-2">Signalements téléphoniques :</p>
                  <p className="text-gray-600">
                    Lundi - Vendredi : 07h00 - 18h00<br />
                    Samedi : 08h00 - 14h00<br />
                    Dimanche et jours fériés : Urgences uniquement
                  </p>
                </div>

                <div>
                  <p className="font-medium mb-2">Signalements par email :</p>
                  <p className="text-gray-600">24h/24, 7j/7</p>
                </div>

                <div className="pt-4 border-t">
                  <p className="font-medium mb-3">Liens utiles :</p>
                  <div className="space-y-2">
                    <a
                      href="https://mairie-libreville.ga"
                      className="flex items-center space-x-2 text-gabon-green hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ExternalLink className="w-4 h-4" />
                      <span>Site officiel de la Mairie</span>
                    </a>
                    <a
                      href="/politique-confidentialite"
                      className="flex items-center space-x-2 text-gabon-green hover:underline"
                    >
                      <span>Politique de confidentialité</span>
                    </a>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}