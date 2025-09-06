export default function Header() {
  return (
    <div className="text-center space-y-4">
            <div className="flex justify-center">
              {/* Logo ou emblème de la mairie */}
              <div className="w-10 h-10  rounded-full flex items-center justify-center shadow-lg">
                <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center">
                  <span className="text-gabon-green font-bold text-xl">LBV</span>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h1 className="text-3xl font-bold text-gray-900">
                Système Épaves
              </h1>
              <h2 className="text-lg text-gabon-green font-semibold">
                Mairie de Libreville
              </h2>
              <p className="text-sm text-gray-600 max-w-sm mx-auto">
                Plateforme de recensement et gestion des épaves de véhicules
                pour améliorer l'environnement urbain de notre capitale
              </p>
            </div>
          </div>
  );
}