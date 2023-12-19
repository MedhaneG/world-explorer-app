import { Country } from "../api/countries";

export type SortKey = "name" | "population" | "area";

export function sortCountries(countries: Country[], key: SortKey, desc = false): Country[] {
  return [...countries].sort((a, b) => {
    let cmp = 0;
    switch (key) {
      case "name": cmp = a.name.common.localeCompare(b.name.common); break;
      case "population": cmp = a.population - b.population; break;
      case "area": cmp = (a.area || 0) - (b.area || 0); break;
    }
    return desc ? -cmp : cmp;
  });
}
