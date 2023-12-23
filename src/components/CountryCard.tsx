import { Link } from "react-router-dom";
import { Country } from "../api/countries";

export function CountryCard({ country }: { country: Country }) {
  return (
    <Link to={`/country/${country.cca3}`} className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow">
      <img src={country.flags.svg} alt={country.name.common} className="w-full h-40 object-cover" />
      <div className="p-4">
        <h3 className="font-bold mb-2">{country.name.common}</h3>
        <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Population:</strong> {country.population.toLocaleString()}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Region:</strong> {country.region}</p>
        <p className="text-sm text-gray-600 dark:text-gray-400"><strong>Capital:</strong> {country.capital?.[0] || "N/A"}</p>
      </div>
    </Link>
  );
}


// Lazy load
