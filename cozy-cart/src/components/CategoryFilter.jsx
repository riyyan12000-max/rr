export default function CategoryFilter({ categories, active, onSelect }) {
  return (
    <div className="pills">
      {/* List rendering: one button for every category */}
      {categories.map((cat) => (
        <button
          key={cat}
          className={"pill " + (cat === active ? "active" : "")}
          onClick={() => onSelect(cat)}
        >
          {cat}
        </button>
      ))}
    </div>
  );
}
