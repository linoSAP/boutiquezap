import { NextRequest, NextResponse } from "next/server";
import { DOMAINS } from "@/lib/domains";

// Sur un domaine client, la page d'accueil affiche directement sa boutique.
export function proxy(req: NextRequest) {
  const host = (req.headers.get("host") || "").split(":")[0].replace(/^www\./, "");
  const slug = DOMAINS[host];
  if (slug && req.nextUrl.pathname === "/") {
    const url = req.nextUrl.clone();
    url.pathname = `/${slug}`;
    return NextResponse.rewrite(url);
  }
  return NextResponse.next();
}

export const config = { matcher: ["/"] };
