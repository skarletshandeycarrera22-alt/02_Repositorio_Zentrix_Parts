export interface HeroSlide {
  image: string;
  badge: string;
  title: string;
  description: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    image: "/images/hero/screen1.png",
    badge: "ENVÍANOS TU NÚMERO DE SERIE",
    title: "Repuestos Certificados para Laptops",
    description:
      "Motherboards, bisagras y carcasas con ensamble de precisión bajo estándares OEM.",
  },

  {
    image: "/images/hero/screen2.png",
    badge: "FACILIDAD Y SEGURIDAD",
    title: "Múltiples Medios de Pago",
    description:
      "Paga de forma rápida y segura mediante transferencias, tarjetas de crédito, débito o billeteras digitales.",
  },

  {
    image: "/images/hero/screen3.png",
    badge: "PEDIDOS ESPECIALES",
    title: "Importación Directa a Pedido",
    description:
      "Traemos carcasas, partes discontinuadas y piezas exclusivas de cualquier marca si no están en stock local.",
  },
];