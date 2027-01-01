import { asset } from "@/utils/assets";

export interface Category {
  name: string;
  icon: string;
}

export const CATEGORIES: Category[] = [
  { name: "Pantallas LCD", icon: asset("images/categories/pantallas.png") },
  { name: "Baterías OEM", icon: asset("images/categories/bateria.png") },
  { name: "Teclados", icon: asset("images/categories/teclado.png")},
  { name: "Covers & Chasis", icon: asset("images/categories/covers.png") },
  { name: "Cargadores", icon: asset("images/categories/cargador.png") },
  { name: "Bisagras & Flex", icon: asset("images/categories/bisagras.png") },
];