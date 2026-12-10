import React from "react";
import { Navigate } from "react-router-dom";

// Dominada ahora es un enfoque de "Calistenia".
// Esta ruta antigua sigue funcionando y lleva directamente allí.
export const EntrenamientoDominada = () => <Navigate to="/calistenia/nivel?enfoque=dominada" replace />;

export default EntrenamientoDominada;
