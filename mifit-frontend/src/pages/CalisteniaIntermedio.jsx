import React from "react";
import { Navigate } from "react-router-dom";

// Calistenia intermedio ahora es el nivel Intermedio del plan completo de Calistenia.
// Esta ruta antigua sigue funcionando y lleva directamente allí.
export const CalisteniaIntermedio = () => <Navigate to="/calistenia/nivel?enfoque=torso&nivel=intermedio" replace />;

export default CalisteniaIntermedio;
