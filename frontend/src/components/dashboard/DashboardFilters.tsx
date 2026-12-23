import { Search } from "lucide-react";

interface Props {
  search: string;
  service: string;
  onSearchChange: (v: string) => void;
  onServiceChange: (v: string) => void;
}

export function DashboardFilters({ search, service, onSearchChange, onServiceChange }: Props) {
  return (
    <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row">
      <div className="relative flex-1">
        <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
        <input
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Search leads by name, mobile, city, or description..."
          className="w-full rounded-lg border border-slate-300 py-2 pl-9 pr-3 text-sm focus:border-indigo-500 focus:outline-none"
        />
      </div>
      <select
        value={service}
        onChange={(e) => onServiceChange(e.target.value)}
        className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none sm:w-48"
      >
        <option value="">All Services</option>
        <option value="service-1">Service 1</option>
        <option value="service-2">Service 2</option>
        <option value="service-3">Service 3</option>
      </select>
    </div>
  );
}
