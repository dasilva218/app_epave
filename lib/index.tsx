import { Wreck } from "@/types"
import { divIcon } from "leaflet"
import { AlertTriangle, Car, CheckCircle } from "lucide-react"

// Configuration des icônes personnalisées pour les marqueurs
export const createCustomIcon = (status: Wreck["status"], index: number) => {
  const color = status === "signale" ? "#ef4444" : status === "en_cours" ? "#f97316" : "#22c55e"

  return divIcon({
    html: `
      <div style="
        background-color: ${color};
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 2px 4px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 12px;
      ">
        ${index + 1}
      </div>
    `,
    className: "custom-marker",
    iconSize: [30, 30],
    iconAnchor: [15, 15],
    popupAnchor: [0, -15],
  })
}


export const getConditionLabel = (condition: Wreck["condition"]) => {
  switch (condition) {
    case "bon":
      return "Bon état"
    case "moyen":
      return "État moyen"
    case "mauvais":
      return "Mauvais état"
    case "epave":
      return "Épave"
    default:
      return condition
  }
}

export const getConditionColor = (condition: Wreck["condition"]) => {
  switch (condition) {
    case "bon":
      return "bg-green-100 text-green-800"
    case "moyen":
      return "bg-yellow-100 text-yellow-800"
    case "mauvais":
      return "bg-orange-100 text-orange-800"
    case "epave":
      return "bg-red-100 text-red-800"
    default:
      return "bg-gray-100 text-gray-800"
  }
}

export const getStatusColor = (status: Wreck["status"]) => {
  switch (status) {
    case "signale":
      return "destructive"
    case "en_cours":
      return "default"
    case "traite":
      return "secondary"
    default:
      return "default"
  }
}

export const getStatusIcon = (status: Wreck["status"]) => {
  switch (status) {
    case "signale":
      return <AlertTriangle className="w-4 h-4" />
    case "en_cours":
      return <Car className="w-4 h-4" />
    case "traite":
      return <CheckCircle className="w-4 h-4" />
    default:
      return <AlertTriangle className="w-4 h-4" />
  }
}