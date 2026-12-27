import { formatCategory } from '../utils'

export default function SearchFilter({ search, category, sort, categories, onSearch, onCategory, onSort }) {
  return (
    <form className="filters" onSubmit={(e) => e.preventDefault()}>
      <input
        type="search"
        aria-label="Search products"
        placeholder="Search products..."
        value={search}
        onChange={(e) => onSearch(e.target.value)}
      />
      <select aria-label="Category" value={category} onChange={(e) => onCategory(e.target.value)}>
        <option value="all">All categories</option>
        {categories.map((name) => (
          <option key={name} value={name}>{formatCategory(name)}</option>
        ))}
      </select>
      <select aria-label="Sort by" value={sort} onChange={(e) => onSort(e.target.value)}>
        <option value="default">Sort: default</option>
        <option value="low">Price: low to high</option>
        <option value="high">Price: high to low</option>
        <option value="rating">Top rated</option>
      </select>
    </form>
  )
}
