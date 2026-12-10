import React from "react";
import { Navigate } from "react-router-dom";

// Espalda ahora es un enfoque de "Tren superior".
// Esta ruta antigua sigue funcionando y lleva directamente allí.
export const EntrenamientoEspalda = () => <Navigate to="/torso?enfoque=espalda" replace />;

export default EntrenamientoEspalda;
