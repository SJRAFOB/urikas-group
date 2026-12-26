import { NextResponse, type NextRequest } from "next/server";
import { getInternalPath } from "@/config/routing";

/**
 * S'exécute avant chaque page : affiche le bon site selon le sous-domaine,
 * sans changer l'adresse vue par le visiteur.
 */
export function proxy(request: NextRequest) {
  const url = request.nextUrl.clone();
  url.pathname = getInternalPath(request.headers.get("host"), url.pathname);
  return NextResponse.rewrite(url);
}

export const config = {
  // Les fichiers statiques sont communs à tous les sites : on ne les réécrit pas.
  matcher: ["/((?!_next/static|_next/image|logos/|images/|share/).*)"],
};
