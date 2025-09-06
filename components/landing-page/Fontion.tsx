export default function Fontion() {
  return (
    <section id="fonctionnement" className="py-20 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">

          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Comment ça fonctionne
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Un processus en 4 étapes simples et efficaces pour transformer
              notre ville et améliorer notre cadre de vie.
            </p>
          </div>

          {/* Processus étape par étape */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

            {/* Étape 1 */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
                <div className="w-12 h-12 bg-gabon-green text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  1
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Signalement
                </h3>
                <p className="text-gray-600 text-sm">
                  Nos agents parcourent Libreville et signalent chaque épave
                  avec géolocalisation précise via l'application mobile.
                </p>
              </div>
              {/* Connecteur */}
              <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gabon-green/30 transform -translate-y-1/2"></div>
            </div>

            {/* Étape 2 */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
                <div className="w-12 h-12 bg-gabon-green text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  2
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Analyse
                </h3>
                <p className="text-gray-600 text-sm">
                  L'équipe administrative analyse chaque signalement, évalue
                  la priorité et planifie l'intervention appropriée.
                </p>
              </div>
              <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gabon-green/30 transform -translate-y-1/2"></div>
            </div>

            {/* Étape 3 */}
            <div className="relative">
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
                <div className="w-12 h-12 bg-gabon-green text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  3
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Intervention
                </h3>
                <p className="text-gray-600 text-sm">
                  Les équipes spécialisées interviennent pour enlever l'épave
                  selon les procédures environnementales en vigueur.
                </p>
              </div>
              <div className="hidden lg:block absolute top-1/2 -right-4 w-8 h-0.5 bg-gabon-green/30 transform -translate-y-1/2"></div>
            </div>

            {/* Étape 4 */}
            <div>
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
                <div className="w-12 h-12 bg-gabon-green text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                  4
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">
                  Recyclage
                </h3>
                <p className="text-gray-600 text-sm">
                  Les matériaux récupérables sont orientés vers la filière
                  de recyclage pour une seconde vie utile.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}