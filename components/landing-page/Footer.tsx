export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Informations municipales */}
          <div>
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-gabon-green to-gabon-blue rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">LBV</span>
              </div>
              <h3 className="text-xl font-bold">Mairie de Libreville</h3>
            </div>
            <p className="text-gray-400 text-sm">
              Œuvrons ensemble pour un Libreville plus propre, plus sûr et plus durable.
              Cette initiative s'inscrit dans notre vision d'une capitale gabonaise moderne
              et respectueuse de l'environnement.
            </p>
          </div>

          {/* Contact rapide */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Contact rapide</h4>
            <div className="space-y-2 text-sm">
              <p className="text-gray-400">Urgences épaves :</p>
              <p className="text-gabon-yellow font-medium">06 00 00 00</p>
              <p className="text-gray-400 mt-3">Email :</p>
              <p className="text-gabon-yellow">epaves@mairie-libreville.ga</p>
            </div>
          </div>

          {/* Copyright et mentions */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Mentions légales</h4>
            <div className="space-y-2 text-sm text-gray-400">
              <p>© {new Date().getFullYear()} Mairie de Libreville</p>
              <p>République Gabonaise</p>
              <p className="pt-2">
                Développé avec ❤️ pour un Gabon numérique
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm text-gray-400">
          <p>
            Système de Gestion des Épaves - Initiative Municipale 2025 |
            Tous droits réservés
          </p>
        </div>
      </div>
    </footer>
  );
}