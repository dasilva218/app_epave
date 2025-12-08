"use client"
import { cn } from "@/lib/utils";
import { AlertCircleIcon, CheckCircle2, Wifi, WifiOffIcon } from "lucide-react";
import { useEffect, useState } from "react";


interface NetworkStatusProps {
  className?: string
  showWhenOnline?: boolean // Afficher l'indicateur même quand en ligne
  position?: 'top-right' | 'top-left' | 'bottom-right' | 'bottom-left'
}

export default function NetworkStatus({ position = 'top-right' }: NetworkStatusProps) {

  const [isOnline, setIsOnline] = useState<boolean>(true)
  const [wasOffline, setWasOffline] = useState(false)
  const [showReconnectedMessage, setShowReconnectedMessage] = useState(false)
  // Classes de positionnement selon la prop position
  const positionClasses = {
    'top-right': 'top-4 right-4',
    'top-left': 'top-4 left-4',
    'bottom-right': 'bottom-4 right-4',
    'bottom-left': 'bottom-4 left-4',
  }

  // Fonction pour mettre à jour le statut de connectivité
  const updateNetworkStatus = (online: boolean) => {
    setIsOnline(online)

    if (!online) {
      setWasOffline(true)
    } else if (wasOffline) {
      // L'utilisateur vient de se reconnecter après une déconnexion
      setShowReconnectedMessage(true)
      setTimeout(() => {
        setShowReconnectedMessage(false)
        setWasOffline(false)
      }, 3000) // Afficher le message de reconnexion pendant 3 secondes
    }
  }

  // Effet pour surveiller les changements de connectivité
  useEffect(() => {
    // Etat initial basé sur navigator.onLine
    setIsOnline(navigator.onLine)

    // Gestionnaires d'événements pour les changements de connectivité
    const handleOffline = () => { updateNetworkStatus(false) };
    const handleOnline = () => updateNetworkStatus(true);

    // Ajout des écouteurs d'événements
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', (handleOffline))

    // Test de connectivité réelle (navigator.onLine n'est pas toujours fiable)
    // Particulièrement important au Gabon où la connexion peut être instable
    // const testRealConnectivity = async () => {
    //   try {
    //     // Tentative de récupération d'une ressource légère pour tester la connectivité réelle
    //     const controller = new AbortController()
    //     const timeoutId = setTimeout(() => controller.abort(), 5000) // Timeout de 5 secondes

    //     await fetch('/api/ping', {
    //       method: 'HEAD',
    //       cache: 'no-cache',
    //       signal: controller.signal,
    //     })

    //     clearTimeout(timeoutId)

    //     if (!isOnline) {
    //       updateNetworkStatus(true)
    //     }
    //   } catch (error) {
    //     // La requête a échoué, probablement pas de vraie connectivité
    //     if (isOnline) {
    //       updateNetworkStatus(false)
    //     }
    //   }
    // }
    // // Test initial de connectivité
    // testRealConnectivity()

    // Test périodique de connectivité (toutes les 30 secondes)
    // const connectivityInterval = setInterval(testRealConnectivity, 30000)

    // Nettoyage des événements et intervalles
    return () => {
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      // clearInterval(connectivityInterval)
    }

  }, [isOnline])

  return (
    <div className={cn('fixed z-50 flex items-center space-x-2 px-3 py-2 rounded-lg shadow-lg transition-all duration-300',
      positionClasses[position],
      {
        // Styles pour état hors ligne (rouge)
        'bg-red-500 text-white': !isOnline,
        // Styles pour état en ligne (vert)
        'bg-green-500 text-white': isOnline && !showReconnectedMessage,
        // Styles pour message de reconnexion (bleu)
        'bg-blue-500 text-white': showReconnectedMessage,
        // Animation de pulsation pour attirer l'attention quand hors ligne
        'animate-pulse': !isOnline,
      }

    )}
      data-network-status // Attribut pour le script dans layout.tsx
    >

      {/* Icône selon l'état de connectivité */}
      {!isOnline ? (
        <WifiOffIcon className="w-4 h-4" />
      ) : showReconnectedMessage ? (
        <CheckCircle2 className="w-4 h-4" />
      ) : (
        <Wifi className="w-4 h-4" />
      )}

      {/* Texte d'état */}
      <span className="text-sm font-medium">
        {!isOnline && 'Hors ligne'}
        {isOnline && !showReconnectedMessage && 'En ligne'}
        {showReconnectedMessage && 'Reconnecté'}
      </span>

      {/* Message d'aide contextuel pour état hors ligne */}
      {!isOnline && (
        <div className="ml-2">
          <AlertCircleIcon className="w-4 h-4" />
        </div>)
      }
    </div>
  );
}