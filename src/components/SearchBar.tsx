interface SearchBarProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  selectedCategory: string;
  onCategoryChange: (value: string) => void;
}

const SearchBar = ({
  searchTerm,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
}: SearchBarProps) => {
  return (
    <section className="search-section">
      <div className="search-input-container">
        <label htmlFor="recipe-search">Search recipes</label>
        <input
          id="recipe-search"
          type="text"
          placeholder="Search for a recipe..."
          value={searchTerm}
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>

      <div className="category-filter-container">
        <label htmlFor="category-filter">Filter by category</label>

        <select
          id="category-filter"
          value={selectedCategory}
          onChange={(event) => onCategoryChange(event.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Breakfast">Breakfast</option>
          <option value="Lunch">Lunch</option>
          <option value="Dinner">Dinner</option>
          <option value="Dessert">Dessert</option>
        </select>
      </div>
    </section>
  );
};

export default SearchBar;