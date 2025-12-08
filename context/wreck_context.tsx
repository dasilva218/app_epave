"use client"

import { Wreck } from "@/types";
import React, { createContext, Dispatch, SetStateAction, useContext, useState } from "react";


type dataContext = {
  wrecks: Wreck[];
  setWrecks: Dispatch<SetStateAction<Wreck[]>>;
}

const WreckContext = createContext<dataContext>({
  wrecks: [],
  setWrecks: () => { }
})

export const useWreckContext = () => useContext(WreckContext)

export default function WreckContextProvider({ children }: Readonly<{ children: React.ReactNode }>) {

  const [wrecks, setWrecks] = useState<Wreck[]>([
    {
      id: "1",
      vehicleType: "Voiture",
      brand: "Toyota",
      model: "Corolla",
      color: "Blanc",
      location: {
        address: "Avenue Bouët, Quartier Louis, Libreville",
        coordinates: { lat: 0.4162, lng: 9.4673 },
      },
      condition: "epave",
      reportedDate: "2024-01-15",
      reportedBy: "Mairie de Libreville",
      status: "signale",
      description: "Véhicule abandonné depuis plusieurs mois, moteur défaillant",
    },
    {
      id: "2",
      vehicleType: "Moto",
      brand: "Yamaha",
      color: "Rouge",
      location: {
        address: "Boulevard Triomphal, Quartier Nombakélé, Libreville",
        coordinates: { lat: 0.42, lng: 9.45 },
      },
      condition: "mauvais",
      reportedDate: "2024-01-20",
      reportedBy: "Citoyen",
      status: "en_cours",
      description: "Moto accidentée près du marché Mont-Bouët",
    },
    {
      id: "3",
      vehicleType: "Camionnette",
      brand: "Nissan",
      model: "Pick-up",
      color: "Bleu",
      location: {
        address: "Route de l'Aéroport, Quartier Akanda, Libreville",
        coordinates: { lat: 0.458, lng: 9.412 },
      },
      condition: "moyen",
      reportedDate: "2024-01-25",
      reportedBy: "Police Municipale",
      status: "signale",
      description: "Camionnette en panne abandonnée sur la voie publique",
    },
  ])


  return (
    <WreckContext.Provider value={{ wrecks, setWrecks }}>
      {children}
    </WreckContext.Provider>
  );

}