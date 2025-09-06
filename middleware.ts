import { getSessionCookie } from "better-auth/cookies";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
  const { nextUrl } = request
  const sessionCookie = getSessionCookie(request); //obtient la session a partir de la cookie et la stocke dans la variable sessionCookie
  const protectedRoutes = ['/dashboard']; // definit les routes protégées
  const isLoggIn = !!sessionCookie; // vérifie si l'utilisateur est connecté en vérifiant si la sessionCookie existe
  const isOnProtectedRoute = protectedRoutes.includes(nextUrl.pathname); //verifie si l'utilisateur est sur une route protégée
  const isOnAuthRoute = nextUrl.pathname === '/login' || nextUrl.pathname === '/register'; //verifie si l'utilisateur est sur une route d'authentification

  if (!isLoggIn && isOnProtectedRoute) {
    // Si l'utilisateur n'est pas connecté et essaie d'accéder à une route protégée, il est redirigé vers la page de connexion
    return NextResponse.redirect(new URL("/login", request.url));
  }

  if (isLoggIn && isOnAuthRoute) {
    // Si l'utilisateur est déjà connecté et essaie d'accéder à une route d'authentification, il est redirigé vers la page d'accueil
    return NextResponse.redirect(new URL("/", request.url));
  }

  if (isLoggIn && nextUrl.pathname === '/') {
    // Si l'utilisateur est connecté et essaie d'accéder à la page d'accueil, il est redirigé vers la page d'accueil
    return NextResponse.redirect(new URL("/dashboard", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    '/((?!api|_next/static|_next/image|favicon.ico|sitemap.xml|robots.txt).*)',
  ], // Specify the routes the middleware applies to
};

