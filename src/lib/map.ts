import type { Content } from '../types';

export interface MapPoint {
  id: string;
  title: string;
  lat: number;
  lng: number;
}

/** Contrato para conectar futuramente Leaflet ou outro provedor, sem acoplar o catálogo. */
export interface MapAdapter {
  mount(element: HTMLElement, points: readonly MapPoint[]): () => void;
}

export function getMapPoints(items: readonly Content[]): MapPoint[] {
  return items.flatMap((item) => {
    const point = item.location.coordinates;
    if (item.demo || !item.location.verified || !item.location.public || !point) return [];
    if (!Number.isFinite(point.lat) || !Number.isFinite(point.lng)) return [];
    if (Math.abs(point.lat) > 90 || Math.abs(point.lng) > 180) return [];
    return [{ id: item.id, title: item.title, lat: point.lat, lng: point.lng }];
  });
}

export function mountMap(element: HTMLElement, items: readonly Content[], adapter?: MapAdapter): () => void {
  const points = getMapPoints(items);
  if (adapter) return adapter.mount(element, points);
  // Sem fornecedor, tiles externos, geolocalização ou marcadores fictícios nesta versão.
  element.dataset.readyPoints = String(points.length);
  return () => { delete element.dataset.readyPoints; };
}
