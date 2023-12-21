import axios from "axios";

const BASE = "https://restcountries.com/v3.1";

export interface Country {
  cca3: string;
  name: { common: string; official: string };
  flags: { svg: string; png: string };
  population: number;
  region: string;
  subregion: string;
  capital: string[];
  languages: Record<string, string>;
  currencies: Record<string, { name: string; symbol: string }>;
  borders: string[];
  area: number;
  timezones: string[];
}

export async function getAllCountries(): Promise<Country[]> {
  const { data } = await axios.get(`${BASE}/all?fields=name,flags,population,region,capital,cca3`);
  return data;
}

export async function getCountryByCode(code: string): Promise<Country> {
  const { data } = await axios.get(`${BASE}/alpha/${code}`);
  return Array.isArray(data) ? data[0] : data;
}

export async function searchCountries(name: string): Promise<Country[]> {
  const { data } = await axios.get(`${BASE}/name/${name}?fields=name,flags,population,region,capital,cca3`);
  return data;
}

export async function getByRegion(region: string): Promise<Country[]> {
  const { data } = await axios.get(`${BASE}/region/${region}?fields=name,flags,population,region,capital,cca3`);
  return data;
}

