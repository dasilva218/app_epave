import LeafletMap from "@/components/map/LeafletMap";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Car, MapPinCheckIcon } from "lucide-react";
import WreckList from "./WreckList";

export default function Admin() {
  return (
    <main className="container mx-auto px-4 py-6">
      {/* Statistiques */}
      {/* <section className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total</CardTitle>
            <Car className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{"stats.total"}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Signalées</CardTitle>
            <AlertTriangle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-destructive">{"stats.signale"}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">En cours</CardTitle>
            <Car className="h-4 w-4 text-orange-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-500">{"stats.en_cours"}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Traitées</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-500">{"stats.traite"}</div>
          </CardContent>
        </Card>
      </section> */}

      {/* contenu principale */}
      <Tabs defaultValue="map" className="space-y-4" >
        <TabsList>
          <TabsTrigger value="map">
            <MapPinCheckIcon className="w-4 h-4 mr-2" />
            Carte
          </TabsTrigger>
          <TabsTrigger value="list">
            <Car className="w-4 h-4 mr-2" />
            Liste
          </TabsTrigger>
        </TabsList>

        <TabsContent value="map">
          <Card>
            <CardHeader>
              <CardTitle>Localisation des épaves</CardTitle>
              <CardDescription>
                Visualisez la position de toutes les épaves recensées sur la carte de Libreville
              </CardDescription>
            </CardHeader>
            <CardContent>
              {/* map */}
              <LeafletMap />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="list">
          {/* liste des épaves */}
          <WreckList />
        </TabsContent>


      </Tabs>

    </main>
  );
}