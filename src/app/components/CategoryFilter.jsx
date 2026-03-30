'use client';

export default function CategoryFilter({ categories, activeCategory, onSelect }) {
  return (
    <div className="category-filter" role="tablist" aria-label="Filter by category">
      <button
        className={`category-chip ${activeCategory === 'all' ? 'active' : ''}`}
        onClick={() => onSelect('all')}
        role="tab"
        aria-selected={activeCategory === 'all'}
      >
        🍽️ All
      </button>
      {categories?.map((cat) => (
        <button
          key={cat._id}
          className={`category-chip ${activeCategory === cat._id ? 'active' : ''}`}
          onClick={() => onSelect(cat._id)}
          role="tab"
          aria-selected={activeCategory === cat._id}
        >
          {cat.icon} {cat.name}
        </button>
      ))}
    </div>
  );
}
