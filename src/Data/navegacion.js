export const menuPrincipal = [
  { texto: "Inicio", href: "/" },
  { texto: "Productos", href: "/productos" },
  { texto: "Mapa del sitio", href: "/mapa-del-sitio" },
  { texto: "Contacto", href: "/contacto" },
];

export function esActivo(href, rutaActual) {
  if (href === "/") return rutaActual === "/";
  return rutaActual.startsWith(href);
}