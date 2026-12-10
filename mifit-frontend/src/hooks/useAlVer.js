// Devuelve [ref, visible]: "visible" pasa a true la primera vez que el elemento entra en pantalla.
// Sirve para lanzar animaciones al hacer scroll.
import { useEffect, useRef, useState } from "react";

export const useAlVer = (umbral = 0.35) => {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || visible) return undefined;
    if (!("IntersectionObserver" in window)) {
      setVisible(true);
      return undefined;
    }
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisible(true);
          observador.disconnect();
        }
      },
      { threshold: umbral }
    );
    observador.observe(el);
    return () => observador.disconnect();
  }, [umbral, visible]);

  return [ref, visible];
};
