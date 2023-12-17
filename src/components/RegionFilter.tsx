const regions = ["Africa", "Americas", "Asia", "Europe", "Oceania"];
interface Props { value: string; onChange: (v: string) => void; }
export function RegionFilter({ value, onChange }: Props) {
  return <select value={value} onChange={e => onChange(e.target.value)} className="px-4 py-3 rounded-lg shadow-sm bg-white dark:bg-gray-800"><option value="">Filter by Region</option>{regions.map(r => <option key={r} value={r}>{r}</option>)}</select>;
}
