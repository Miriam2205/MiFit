// Pie pequeño para las imágenes que vienen de wger.de (sus licencias piden citar la fuente)
import React from "react";
import PropTypes from "prop-types";

export const CreditoWger = ({ credito }) => {
  if (!credito) return null;
  return (
    <p className="credito-wger">
      Imagen:{" "}
      <a href={credito.enlace} target="_blank" rel="noopener noreferrer">
        wger.de
      </a>
      {credito.autor ? ` · ${credito.autor}` : ""} · {credito.licencia}
    </p>
  );
};

CreditoWger.propTypes = {
  credito: PropTypes.shape({
    enlace: PropTypes.string,
    autor: PropTypes.string,
    licencia: PropTypes.string,
  }),
};
