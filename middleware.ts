import { NextResponse, type NextRequest } from "next/server"

// Links cortos a los tableros de clientes (p. ej. /sika-ecuador). No son páginas de la web: redirigen al tablero.
// Los destinos NO van en el código (el repo es público): viven en la variable de entorno privada
// TABLEROS_LINKS de Vercel, un JSON { "sika-ecuador": "https://…", … }.
// Redirección temporal (307) para poder cambiar el destino, y con X-Robots-Tag para que ningún buscador
// indexe ni siga estas rutas. Una ruta que no está en la variable da 404 como cualquier página inexistente.
function destinos(): Record<string, string> {
  try {
    return JSON.parse(process.env.TABLEROS_LINKS || "{}")
  } catch {
    return {}
  }
}

export function middleware(req: NextRequest) {
  const slug = req.nextUrl.pathname.replace(/^\/|\/$/g, "")
  const url = destinos()[slug]
  if (!url || !/^https:\/\/script\.google\.com\//.test(url)) return NextResponse.next()
  const res = NextResponse.redirect(url, 307)
  res.headers.set("X-Robots-Tag", "noindex, nofollow, noarchive")
  res.headers.set("Cache-Control", "no-store")
  return res
}

export const config = { matcher: ["/sika-:pais"] }
