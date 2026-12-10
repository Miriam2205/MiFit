import React from "react";
import { Navigate } from "react-router-dom";

// Calistenia principiante ahora es el nivel Fácil del plan completo de Calistenia.
// Esta ruta antigua sigue funcionando y lleva directamente allí.
export const CalisteniaPrincipiante = () => <Navigate to="/calistenia/nivel?enfoque=torso&nivel=facil" replace />;

export default CalisteniaPrincipiante;
