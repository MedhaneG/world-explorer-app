import { useState, useEffect } from "react";
import { getAllCountries, Country } from "../api/countries";

export function useCountries() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => { getAllCountries().then(setCountries).catch(e => setError(e.message)).finally(() => setLoading(false)); }, []);
  return { countries, loading, error };
}
