"use client"
import { useWreckContext } from "@/context/wreck_context";
import { createCustomIcon, getConditionColor, getConditionLabel, getStatusColor, getStatusIcon } from "@/lib";
import { Wreck } from "@/types";
import "leaflet/dist/leaflet.css";
import { Calendar1, MapPin, Navigation, User } from "lucide-react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Card, CardContent } from "../ui/card";


export default function LeafletMap() {

  const { wrecks } = useWreckContext()

  return (
    <div className="space-y-4">
      <div className="h-96 rounded-lg overflow-hidden border">
        <MapContainer
          center={[0.4162, 9.4673]} // Coordonnées de Libreville
          zoom={12}
          style={{ height: "100%", width: "100%" }}
          scrollWheelZoom={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {
            wrecks.map((wreck, index) => (
              <Marker
                key={wreck.id}
                position={[wreck.location.coordinates.lat, wreck.location.coordinates.lng]}
                icon={createCustomIcon(wreck.status, index)}
              >
                <PopupDisplay wreck={wreck} />
              </Marker>
            ))

          }

        </MapContainer>
      </div>

      {/* Légende */}
      <Card>
        <CardContent className="p-4">
          <h4 className="font-medium mb-3">Légende</h4>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-red-500 rounded-full border-2 border-white shadow-sm"></div>
              <span className="text-sm">Signalées ({wrecks.filter((w) => w.status === "signale").length})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-orange-500 rounded-full border-2 border-white shadow-sm"></div>
              <span className="text-sm">En cours ({wrecks.filter((w) => w.status === "en_cours").length})</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-green-500 rounded-full border-2 border-white shadow-sm"></div>
              <span className="text-sm">Traitées ({wrecks.filter((w) => w.status === "traite").length})</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}


export function PopupDisplay({ wreck }: { wreck: Wreck }) {
  return (
    <Popup maxWidth={300} className="custom-popup">
      <Card className="border-0 shadow-none">
        <CardContent className="p-0 space-y-3">
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-base">
                {wreck.vehicleType} {wreck.brand && `${wreck.brand}`} {wreck.model && `${wreck.model}`}
              </h3>
              <Badge
                variant={getStatusColor(wreck.status) as any}
                className="flex items-center gap-1 text-xs"
              >
                {getStatusIcon(wreck.status)}
                {wreck.status === "signale"
                  ? "Signalée"
                  : wreck.status === "en_cours"
                    ? "En cours"
                    : "Traitée"}
              </Badge>
            </div>

            {wreck.color && (
              <Badge variant="outline" className="text-xs">
                {wreck.color}
              </Badge>
            )}
          </div>

          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-muted-foreground mt-0.5 flex-shrink-0" />
              <span className="text-muted-foreground">{wreck.location.address}</span>
            </div>

            <div className="flex items-center gap-2">
              <Calendar1 className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">
                {new Date(wreck.reportedDate).toLocaleDateString("fr-FR")}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <User className="w-4 h-4 text-muted-foreground" />
              <span className="text-muted-foreground">{wreck.reportedBy}</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <Badge className={`text-xs ${getConditionColor(wreck.condition)}`}>
              {getConditionLabel(wreck.condition)}
            </Badge>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                const url = `https://www.google.com/maps/dir/?api=1&destination=${wreck.location.coordinates.lat},${wreck.location.coordinates.lng}`
                window.open(url, "_blank")
              }}
            >
              <Navigation className="w-3 h-3 mr-1" />
              Itinéraire
            </Button>
          </div>

          {wreck.description && (
            <div className="text-sm text-muted-foreground bg-muted/50 p-2 rounded-md">
              <p className="font-medium mb-1">Description :</p>
              <p>{wreck.description}</p>
            </div>
          )}

          <div className="flex gap-1">
            <Button
              size="sm"
              variant={wreck.status === "signale" ? "default" : "outline"}
              // onClick={() => onUpdateStatus(wreck.id, "signale")}
              className="flex-1 text-xs"
            >
              Signalée
            </Button>
            <Button
              size="sm"
              variant={wreck.status === "en_cours" ? "default" : "outline"}
              // onClick={() => onUpdateStatus(wreck.id, "en_cours")}
              className="flex-1 text-xs"
            >
              En cours
            </Button>
            <Button
              size="sm"
              variant={wreck.status === "traite" ? "default" : "outline"}
              // onClick={() => onUpdateStatus(wreck.id, "traite")}
              className="flex-1 text-xs"
            >
              Traitée
            </Button>
          </div>
        </CardContent>
      </Card>
    </Popup>
  )
}