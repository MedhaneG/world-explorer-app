interface Props { value: string; onChange: (v: string) => void; }
export function SearchBar({ value, onChange }: Props) {
  return <input value={value} onChange={e => onChange(e.target.value)} placeholder="Search for a country..." className="flex-1 px-4 py-3 rounded-lg shadow-sm bg-white dark:bg-gray-800 border-none outline-none" />;
}
