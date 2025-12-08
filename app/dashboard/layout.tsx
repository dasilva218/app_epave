import WreckContextProvider from "@/context/wreck_context";
import { requireAuth } from "@/lib/auth-server";
import { redirect } from "next/navigation";
import { ReactNode } from "react";
import Header from "./components/Header";

export default async function DashboardLayout({ children }: { children: ReactNode }) {

  const session = await requireAuth()

  if (!session) {
    redirect("/login")
  }

  return (
    <div className="min-h-screen bg-background">
      <WreckContextProvider>
        <Header />
        {children}
      </WreckContextProvider>
    </div>
  );
}