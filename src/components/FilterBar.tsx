import './FilterBar.css';

interface FilterBarProps {
  categories: string[];
  active: string;
  onChange: (category: string) => void;
}

const CATEGORY_LABELS: Record<string, string> = {
  'coffee-table': 'Coffee Tables',
  'dining-table': 'Dining Tables',
  'end-table': 'End Tables',
  'bench': 'Benches',
  'island': 'Islands',
  'countertop': 'Countertops',
  'desk': 'Desks',
  'console': 'Consoles',
};

function FilterBar({ categories, active, onChange }: FilterBarProps) {
  return (
    <div className="filter-bar" role="group" aria-label="Filter by category">
      <button
        className={`filter-btn ${active === 'all' ? 'filter-btn-active' : ''}`}
        onClick={() => onChange('all')}
      >
        All
      </button>
      {categories.map((cat) => (
        <button
          key={cat}
          className={`filter-btn ${active === cat ? 'filter-btn-active' : ''}`}
          onClick={() => onChange(cat)}
        >
          {CATEGORY_LABELS[cat] ?? cat}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
