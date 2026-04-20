'use client';

import { FilterType } from '@/app/page';

type TodoFilterProps = {
  filter: FilterType;
  setFilter: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  totalCount: number;
};

export default function TodoFilter({
  filter,
  setFilter,
  activeCount,
  completedCount,
  totalCount,
}: TodoFilterProps) {
  const filters: { label: string; value: FilterType; count: number }[] = [
    { label: 'All', value: 'all', count: totalCount },
    { label: 'Active', value: 'active', count: activeCount },
    { label: 'Completed', value: 'completed', count: completedCount },
  ];

  return (
    <div className="flex gap-1 mb-3">
      {filters.map((f) => (
        <button
          key={f.value}
          onClick={() => setFilter(f.value)}
          className={`flex-1 py-2 px-3 rounded-lg text-xs font-semibold transition-all ${
            filter === f.value
              ? 'bg-violet-100 text-violet-700'
              : 'text-gray-400 hover:text-gray-600 hover:bg-gray-50'
          }`}
        >
          {f.label}
          <span
            className={`ml-1.5 px-1.5 py-0.5 rounded-full text-xs ${
              filter === f.value
                ? 'bg-violet-200 text-violet-700'
                : 'bg-gray-100 text-gray-400'
            }`}
          >
            {f.count}
          </span>
        </button>
      ))}
    </div>
  );
}
