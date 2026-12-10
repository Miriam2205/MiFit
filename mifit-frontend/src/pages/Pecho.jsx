import React from "react";
import { Navigate } from "react-router-dom";

// Pecho, hombro y tríceps ahora es un enfoque de "Tren superior".
// Esta ruta antigua sigue funcionando y lleva directamente allí.
export const EntrenamientoPechoHombroTriceps = () => <Navigate to="/torso?enfoque=pecho" replace />;

export default EntrenamientoPechoHombroTriceps;
