import Link from "next/link";

export default function Footer() {
  return (
    <div className="text-center space-y-3">
      <div className="flex items-center justify-center space-x-4 text-xs text-gray-500">
        <span>Version 1.0.0</span>
        <span>•</span>
        <span>Fait avec ❤️ au Gabon</span>
      </div>

      {/* Liens utiles */}
      <div className="flex items-center justify-center space-x-4 text-xs">
        <Link
          href="/politique-confidentialite"
          className="text-gabon-green hover:underline"
        >
          Confidentialité
        </Link>
        <span className="text-gray-400">•</span>
        <Link
          href="/conditions-utilisation"
          className="text-gabon-green hover:underline"
        >
          Conditions d'utilisation
        </Link>
      </div>
    </div>
  );
}