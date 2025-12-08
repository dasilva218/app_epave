'use client'
import Admin from "@/app/dashboard/components/admin/Admin";
import Agent from "@/app/dashboard/components/agent/Agent";
import { useSession } from "@/lib/auth-client";

export default function page() {

  const { data, isPending } = useSession()
  
  isPending && <section>Chargement ...</section>

  if (data?.user.role === 'USER') {
    return <Agent />
  }

  return <Admin />

}