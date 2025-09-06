import { Recycle, Shield, TreePine } from "lucide-react";
import { Card, CardContent } from "../ui/card";

export default function About() {
  return (
    <section id="apropos" className="py-20 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Une initiative pour notre environnement
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Les épaves de véhicules représentent un défi environnemental et esthétique
              majeur pour notre capitale. Notre système révolutionnaire de recensement
              et de gestion change la donne.
            </p>
          </div>

          {/* Bénéfices clés */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <Card className="text-center border-gabon-green/20">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-gabon-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <TreePine className="w-8 h-8 text-gabon-green" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Impact Environnemental
                </h3>
                <p className="text-gray-600">
                  Élimination des sources de pollution visuelle et chimique,
                  préservation de nos espaces verts urbains.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-gabon-green/20">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-gabon-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-gabon-green" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Sécurité Publique
                </h3>
                <p className="text-gray-600">
                  Réduction des risques d'accidents, élimination des refuges
                  pour activités illicites, amélioration de la circulation.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center border-gabon-green/20">
              <CardContent className="pt-8 pb-6">
                <div className="w-16 h-16 bg-gabon-green/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Recycle className="w-8 h-8 text-gabon-green" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  Économie Circulaire
                </h3>
                <p className="text-gray-600">
                  Récupération et recyclage des matériaux, création d'emplois
                  dans la filière de traitement des déchets métalliques.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}