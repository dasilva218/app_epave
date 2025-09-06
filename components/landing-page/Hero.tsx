import { Mail, Phone, Shield } from "lucide-react";

export default function Hero() {
  return (
    <section className="bg-gradient-to-br from-gabon-green/10 via-white to-gabon-yellow/10 py-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge officiel */}
          <div className="inline-flex items-center space-x-2 bg-gabon-green/10 text-gabon-green px-4 py-2 rounded-full text-sm font-medium mb-6">
            <Shield className="w-4 h-4" />
            <span>Initiative Municipale Officielle</span>
          </div>

          {/* Titre principal */}
          <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
            Un Libreville
            <span className="text-gabon-green"> plus propre</span>
            <br className="hidden sm:block" />
            et plus sûr
          </h1>

          {/* Description */}
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            La Mairie de Libreville lance une initiative ambitieuse pour recenser et éliminer
            les épaves de véhicules abandonnées, améliorant ainsi notre environnement urbain
            et la qualité de vie de tous les Librevillois.
          </p>

          {/* Statistiques impact */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-gabon-green mb-2">1,200+</div>
              <div className="text-sm text-gray-600">Épaves recensées</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gabon-green mb-2">45</div>
              <div className="text-sm text-gray-600">Agents mobilisés</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gabon-green mb-2">6</div>
              <div className="text-sm text-gray-600">Arrondissements</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gabon-green mb-2">80%</div>
              <div className="text-sm text-gray-600">Traitement réussi</div>
            </div>
          </div>

          {/* Call to action pour les citoyens */}
          <div className="bg-white rounded-2xl p-6 shadow-lg max-w-2xl mx-auto">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">
              Vous avez repéré une épave ?
            </h3>
            <p className="text-gray-600 mb-4">
              Signalez-la à nos services municipaux via le numéro vert ou par email
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <a href="tel:+24106000000" className="flex items-center justify-center space-x-2 bg-gabon-green text-white px-6 py-3 rounded-lg font-medium hover:bg-gabon-green/90 transition-colors">
                <Phone className="w-4 h-4" />
                <span>06 00 00 00</span>
              </a>
              <a href="mailto:epaves@mairie-libreville.ga" className="flex items-center justify-center space-x-2 border border-gabon-green text-gabon-green px-6 py-3 rounded-lg font-medium hover:bg-gabon-green/5 transition-colors">
                <Mail className="w-4 h-4" />
                <span>Signaler par email</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}