"use client"
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { useWreckContext } from "@/context/wreck_context";
import { getConditionColor, getConditionLabel, getStatusColor, getStatusIcon } from "@/lib";
import { Calendar, MapPin, MoreHorizontal, Trash2, User } from "lucide-react";

export default function WreckList() {

  const { wrecks } = useWreckContext()

  return (
    <section className={" space-y-4 border "} >
      {
        wrecks.length === 0 ?
          (<Card>
            <CardContent className="flex flex-col items-center justify-center py-12">
              <MapPin className="w-12 h-12 text-muted-foreground mb-4" />
              <p className="text-lg font-medium text-muted-foreground">Aucune épave recensée</p>
              <p className="text-sm text-muted-foreground">Commencez par signaler une épave</p>
            </CardContent>
          </Card>) :
          (wrecks.map((wreck) => (
            <Card key={wreck.id} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="space-y-1">
                    <CardTitle className="flex items-center gap-2">
                      {wreck.vehicleType}
                      {wreck.brand && <span className="text-muted-foreground">• {wreck.brand}</span>}
                      {wreck.model && <span className="text-muted-foreground">{wreck.model}</span>}
                      {wreck.color && (
                        <Badge variant="outline" className="text-xs">
                          {wreck.color}
                        </Badge>
                      )}
                    </CardTitle>
                    <CardDescription className="flex items-center gap-1">
                      <MapPin className="w-3 h-3" />
                      {wreck.location.address}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={getStatusColor(wreck.status) as any} className="flex items-center gap-1">
                      {getStatusIcon(wreck.status)}
                      {wreck.status === "signale" ? "Signalée" : wreck.status === "en_cours" ? "En cours" : "Traitée"}
                    </Badge>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <MoreHorizontal className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem >
                          Marquer comme signalée
                        </DropdownMenuItem>
                        <DropdownMenuItem >
                          Marquer en cours
                        </DropdownMenuItem>
                        <DropdownMenuItem >
                          Marquer comme traitée
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="w-4 h-4 mr-2" />
                          Supprimer
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4 text-muted-foreground" />
                      <span>Signalé le {new Date(wreck.reportedDate).toLocaleDateString("fr-FR")}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <User className="w-4 h-4 text-muted-foreground" />
                      <span>par {wreck.reportedBy}</span>
                    </div>
                    <Badge className={`text-xs ${getConditionColor(wreck.condition)}`}>
                      {getConditionLabel(wreck.condition)}
                    </Badge>
                  </div>

                  {wreck.description && (
                    <div className="text-sm text-muted-foreground bg-muted/50 p-3 rounded-md">
                      <p className="font-medium mb-1">Description :</p>
                      <p>{wreck.description}</p>
                    </div>
                  )}

                  <div className="text-xs text-muted-foreground">
                    <p>
                      Coordonnées GPS: {wreck.location.coordinates.lat.toFixed(6)},{" "}
                      {wreck.location.coordinates.lng.toFixed(6)}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          )))
      }
    </section>
  );
}