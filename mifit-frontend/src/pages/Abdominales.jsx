import React from "react";
import { PaginaRutina } from "../componentes/PaginaRutina.jsx";
import { categorias } from "../data/categorias.js";

// Los enfoques y niveles de esta página están en src/data/categorias.js
export const EntrenamientoAbdominales = () => <PaginaRutina {...categorias.abdominales} />;

export default EntrenamientoAbdominales;
