import stationsData from "@/lib/mock-data/stations.json";
import airportsData from "@/lib/mock-data/airports.json";
import citiesData from "@/lib/mock-data/cities.json";
import routesData from "@/lib/mock-data/routes.json";
import destinationsData from "@/lib/mock-data/destinations.json";
import operatorsData from "@/lib/mock-data/operators.json";

import { RailwayStation, Airport, City, BusOperator } from "@/types/transport";
import { Route, TransportMode } from "@/types/route";

export const stations: RailwayStation[] = stationsData as RailwayStation[];
export const airports: Airport[] = airportsData as Airport[];
export const cities: City[] = citiesData as City[];
export const routes: Route[] = routesData as Route[];
export const destinations = destinationsData;
export const operators: BusOperator[] = operatorsData as BusOperator[];

export function getStationById(id: string): RailwayStation | undefined {
  return stations.find((s) => s.id === id);
}

export function getAirportById(id: string): Airport | undefined {
  return airports.find((a) => a.id === id);
}

export function getCityById(id: string): City | undefined {
  return cities.find((c) => c.id === id);
}

export function getOperatorById(id: string): BusOperator | undefined {
  return operators.find((op) => op.id === id);
}

export function findRoute(transportMode: TransportMode, originId: string, destinationId: string): Route | undefined {
  return routes.find(
    (r) => r.transportMode === transportMode && r.originId === originId && r.destinationId === destinationId
  );
}

export function getPopularRoutes() {
  return routes.slice(0, 8);
}
