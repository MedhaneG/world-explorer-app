import { useEffect, useState } from "react";
import { getAllCountries, searchCountries, getByRegion, Country } from "../api/countries";
import { CountryCard } from "../components/CountryCard";
import { SearchBar } from "../components/SearchBar";
import { RegionFilter } from "../components/RegionFilter";

export function HomePage() {
  const [countries, setCountries] = useState<Country[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("");

  useEffect(() => {
    setLoading(true);
    const fetch = async () => {
      try {
        let data;
        if (search) data = await searchCountries(search);
        else if (region) data = await getByRegion(region);
        else data = await getAllCountries();
        setCountries(data);
      } catch { setCountries([]); }
      setLoading(false);
    };
    const timer = setTimeout(fetch, 300);
    return () => clearTimeout(timer);
  }, [search, region]);

  return (
    <div>
      <div className="flex flex-col sm:flex-row gap-4 mb-8">
        <SearchBar value={search} onChange={setSearch} />
        <RegionFilter value={region} onChange={setRegion} />
      </div>
      {loading ? <p className="text-center text-gray-400">Loading...</p> :
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {countries.map(c => <CountryCard key={c.cca3} country={c} />)}
        </div>}
      {!loading && countries.length === 0 && <p className="text-center text-gray-400">No countries found</p>}
    </div>
  );
}


// Skeleton

// Count display

// Reset fix

// Sort dropdown
