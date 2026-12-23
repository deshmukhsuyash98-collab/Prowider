import { Search } from "lucide-react";

interface Props {
  search: string;
  service: string;
  onSearchChange: (v: string) => void;
  onServiceChange: (v: string) => void;
}

const SEGMENTS = [
  { value: "", label: "All" },
  { value: "service-1", label: "Service 1" },
  { value: "service-2", label: "Service 2" },
  { value: "service-3", label: "Service 3" },
];

export function DashboardFilters({ search, service, onSearchChange, onServiceChange }: Props) {
  return (
    <div className="chai-card flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search leads by name, mobile, city, or description..."
          className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-orange-400 focus:outline-none"
        />
      </div>
      <div className="inline-flex flex-wrap gap-1 rounded-lg border border-slate-200/80 bg-slate-50 p-1">
        {SEGMENTS.map((seg) => (
          <button
            key={seg.value}
            type="button"
            onClick={() => onServiceChange(seg.value)}
            className={`rounded-md px-3 py-1 text-xs font-medium transition ${
              service === seg.value ? "chai-nav-active" : "text-slate-600 hover:text-orange-500"
            }`}
          >
            {seg.label}
          </button>
        ))}
      </div>
    </div>
  );
}
