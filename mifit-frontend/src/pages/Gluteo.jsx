import React from "react";
import { Navigate } from "react-router-dom";

// Glúteo ahora es un enfoque de "Pierna y glúteo".
// Esta ruta antigua sigue funcionando y lleva directamente allí.
export const EntrenamientoGluteo = () => <Navigate to="/pierna?enfoque=gluteo" replace />;

export default EntrenamientoGluteo;
