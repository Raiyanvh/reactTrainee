
function ProductFilters({category, sort, categories, onCategoryChange, onSortChange}){

  return (
    <div className="drop-flex">
      <label>
        Category: 
        <select className="marin-left" value={category} onChange={(e) => onCategoryChange(e.target.value)}>
          <option value="">All categories</option>
          {categories.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
      </label>

      <label>
        Sort by
        <select className="marin-left" value={sort} onChange={(e) => onSortChange(e.target.value)}>
          <option value="">Default</option>
          <option value="price-asc">Price: low to high</option>
          <option value="price-desc">Price: high to low</option>
          <option value="rating-desc">Rating: high to low</option>
          <option value="title-asc">Name: A to Z</option>
        </select>
      </label>
      
    </div>
  )
}

export default ProductFilters