import { fallos, panelContentByFallo } from "../data/fallos";

export const smoothScrollTo = (
  targetY,
  duration = 950,
  onDone
) => {
  if (typeof window === "undefined") return;

  const startY = window.pageYOffset;
  const distance = targetY - startY;
  const startTime = performance.now();

  const easeInOutCubic = (t) =>
    t < 0.5
      ? 4 * t * t * t
      : 1 - Math.pow(-2 * t + 2, 3) / 2;

  const step = (now) => {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);

    window.scrollTo(
      0,
      startY + distance * easeInOutCubic(progress)
    );

    if (progress < 1) {
      requestAnimationFrame(step);
    } else if (onDone) {
      onDone();
    }
  };

  requestAnimationFrame(step);
};

export function hasResena(fallo) {
  return Boolean(fallo?.resena?.titulo || fallo?.resena?.texto || fallo?.tieneResena || fallo?.resenaTitulo || fallo?.tituloResena);
}

export function getFallo(id) {
  return fallos.find((f) => f.id === id) || fallos[0];
}

export function getPanelContent(falloId) {
  return (
    panelContentByFallo[falloId] || {
      fallosCitados: [],
      normas: [],
      masInformacion: [],
      apertura: [],
    }
  );
}

export function assertRouteExists(route, routes) {
  return routes.includes(route);
}