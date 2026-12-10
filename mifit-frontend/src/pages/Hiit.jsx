import React from "react";
import { Navigate } from "react-router-dom";

// HIIT ahora es un enfoque de "Cuerpo completo".
// Esta ruta antigua sigue funcionando y lleva directamente allí.
export const EntrenamientoHiit = () => <Navigate to="/fullbody?enfoque=hiit" replace />;

export default EntrenamientoHiit;
