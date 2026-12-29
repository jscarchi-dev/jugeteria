export interface EnlaceNav {
  label: string;
  href: string;
}

export interface MigaItem {
  label: string;
  href?: string;
}

export const enlacesNavbar: EnlaceNav[] = [
  { label: "Inicio", href: "/" },
  { label: "Productos", href: "/productos" },
 
  
  { label: "Contacto", href: "/contacto" }
];

export const enlacesFooter: EnlaceNav[] = [
  { label: "Catálogo completo", href: "/productos" },
  { label: "Ofertas de temporada", href: "/ofertas" },
  { label: "Escríbenos", href: "/contacto" }
];

export function crearMigas(rutaActual: MigaItem[]): MigaItem[] {
  return [{ label: "Inicio", href: "/" }, ...rutaActual];
}