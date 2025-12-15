import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import { nextCookies } from "better-auth/next-js";
import prisma from "./prisma";
// import prisma from "./prisma";


export const auth = betterAuth({
    emailAndPassword: {
        enabled: true

    },
    database: prismaAdapter(prisma, {
        provider: "sqlite", // or "mysql", "postgresql", ...etc
    }),
    user: {
        additionalFields: {
            role: {
                type: ["USER", "ADMIN"],
                input: false,
                default: "USER" // Valeur par défaut si non spécifié
            }
        }
    },
    session: {
        expiresIn: 60 * 60, // date d'expiration de la session (7 jours)
        updateAge: 60 * 60 * 24 // 1 jour (la date d'expiration de la session est mise à jour tous les 1 jour)
    },
    plugins: [nextCookies()],
});

