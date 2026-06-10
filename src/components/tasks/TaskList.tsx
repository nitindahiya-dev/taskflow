'use client';

import Button from '../ui/Button';
import { useApp } from '../../context/AppContext';

export default function TaskFilters() {
  const { search, setSearch, filter, setFilter } = useApp();

  return (
    <div className="space-y-4">
      <input
        className="w-full rounded-xl border border-neutral-300 px-3 py-2 outline-none"
        placeholder="Search tasks..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="flex flex-wrap gap-2">
        <Button
          variant={filter === 'all' ? 'primary' : 'secondary'}
          onClick={() => setFilter('all')}
        >
          All
        </Button>

        <Button
          variant={filter === 'active' ? 'primary' : 'secondary'}
          onClick={() => setFilter('active')}
        >
          Active
        </Button>

        <Button
          variant={filter === 'completed' ? 'primary' : 'secondary'}
          onClick={() => setFilter('completed')}
        >
          Completed
        </Button>
      </div>
    </div>
  );
}