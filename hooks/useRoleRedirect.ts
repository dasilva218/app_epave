import { useSession } from "@/lib/auth-client";
import { RoleRedirectConfig, UserRole } from "@/types";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function useRoleRedirect(config: RoleRedirectConfig = {
  USER: "/agent",
  ADMIN: "/admin",
  default: "/login"
}) {
  const { data: session, isPending } = useSession()
  const router = useRouter()
  

  useEffect(() => {
    if (!isPending) {
      if (session?.user) {
        const userRole = session.user.role as UserRole;
        const redirectPath = config[userRole] || config.default;

        if (redirectPath) {
          router.push(redirectPath);
        }
      } else if (config.default) {
        router.push(config.default);
      }
    }
  }, [session, isPending, router, config]);

  return {
    session, isPending
  };
}