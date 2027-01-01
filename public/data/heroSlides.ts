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
    badge: "REPUESTOS ORIGINALES",
    title: "Encuentra el repuesto que necesitas",
    description:
      "Trabajamos con repuestos para las principales marcas de laptops.",
  },

  {
    image: "/images/hero/screen3.png",
    badge: "SOPORTE ESPECIALIZADO",
    title: "Te ayudamos a encontrar tu repuesto",
    description:
      "Envíanos el modelo o número de serie y te ayudaremos a identificarlo.",
  },
];