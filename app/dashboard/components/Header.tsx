"use client"
import { SignOut } from "@/action/user";
import { Button } from "@/components/ui/button";
import { useSession } from "@/lib/auth-client";
import { Bell, LogOut } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Header() {
  const router = useRouter()

  const session = useSession()

  return (
    <header className="bg-white shadow-sm border-b">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo et titre */}
          <div className="flex items-center space-x-4">
            <div className="w-10 h-10 bg-gradient-to-br from-gabon-green to-gabon-blue rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">LBV</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900"> {session.data?.user.role === "ADMIN" ? "Administration" : "Agent"} </h1>
              <p className="text-sm text-gray-600">Gestion des épaves - Libreville</p>
            </div>
          </div>

          {/* Actions et utilisateur */}
          <div className="flex items-center space-x-4">
            {/* Notifications */}
            <Button variant="ghost" size="sm" className="relative">
              <Bell className="w-5 h-5" />
              <span className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full text-xs"></span>
            </Button>

            {/* Menu utilisateur */}
            <div className="flex items-center space-x-3">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{session.data?.user.name}</p>
                <p className="text-xs text-gray-600">{session.data?.user.role === "ADMIN" ? "Administrateur" : "Agent"}</p>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => {
                  SignOut()
                }}
                className="text-gray-600 hover:text-red-600"
              >
                <LogOut className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}