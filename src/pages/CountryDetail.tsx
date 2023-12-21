import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { getCountryByCode, Country } from "../api/countries";

export function CountryDetail() {
  const { code } = useParams();
  const [country, setCountry] = useState<Country | null>(null);
  useEffect(() => { if (code) getCountryByCode(code).then(setCountry); }, [code]);
  if (!country) return <p>Loading...</p>;
  return (
    <div>
      <Link to="/" className="inline-block mb-8 px-6 py-2 bg-white dark:bg-gray-800 rounded shadow-sm">&larr; Back</Link>
      <div className="grid md:grid-cols-2 gap-12">
        <img src={country.flags.svg} alt={country.name.common} className="w-full rounded-lg shadow-md" />
        <div>
          <h1 className="text-3xl font-bold mb-6">{country.name.common}</h1>
          <div className="grid sm:grid-cols-2 gap-2 text-sm">
            <p><strong>Official Name:</strong> {country.name.official}</p>
            <p><strong>Population:</strong> {country.population.toLocaleString()}</p>
            <p><strong>Region:</strong> {country.region}</p>
            <p><strong>Sub Region:</strong> {country.subregion}</p>
            <p><strong>Capital:</strong> {country.capital?.join(", ")}</p>
            <p><strong>Area:</strong> {country.area?.toLocaleString()} km\u00B2</p>
            <p><strong>Languages:</strong> {Object.values(country.languages || {}).join(", ")}</p>
            <p><strong>Currencies:</strong> {Object.values(country.currencies || {}).map(c => `${c.name} (${c.symbol})`).join(", ")}</p>
            <p><strong>Timezones:</strong> {country.timezones?.join(", ")}</p>
          </div>
          {country.borders?.length > 0 && (
            <div className="mt-8"><strong>Border Countries:</strong>
              <div className="flex flex-wrap gap-2 mt-2">{country.borders.map(b => <Link key={b} to={`/country/${b}`} className="px-3 py-1 bg-white dark:bg-gray-800 rounded shadow-sm text-sm">{b}</Link>)}</div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


// Keyboard

// Border loading
