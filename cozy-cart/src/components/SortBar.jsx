export default function SortBar({ count, sort, onSort }) {
  return (
    <div className="toolbar">
      <span>{count} products</span>
      <select className="sort" value={sort} onChange={(e) => onSort(e.target.value)}>
        <option value="featured">Sort: Featured</option>
        <option value="low">Price: Low to High</option>
        <option value="high">Price: High to Low</option>
        <option value="rating">Top Rated</option>
      </select>
    </div>
  );
}
