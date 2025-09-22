import React from 'react';
import { FilterOptions, SortOption } from '../types/Property';
import './FilterAndSort.css';

interface FilterAndSortProps {
  filters: FilterOptions;
  sortOption: SortOption;
  onFilterChange: (filters: FilterOptions) => void;
  onSortChange: (sortOption: SortOption) => void;
}

const FilterAndSort: React.FC<FilterAndSortProps> = ({
  filters,
  sortOption,
  onFilterChange,
  onSortChange,
}) => {
  const handleSearchChange = (value: string) => {
    onFilterChange({
      ...filters,
      searchQuery: value,
    });
  };

  const handleMinBedroomsChange = (value: string) => {
    onFilterChange({
      ...filters,
      minBedrooms: parseInt(value) || 0,
    });
  };

  const handleSortChange = (value: string) => {
    onSortChange(value as SortOption);
  };

  return (
    <div className="filter-sort-container">
      <div className="filter-group search-group">
        <label htmlFor="search">Search Properties:</label>
        <input
          id="search"
          type="text"
          placeholder="Search properties..."
          value={filters.searchQuery}
          onChange={(e) => handleSearchChange(e.target.value)}
        />
      </div>

      <div className="filter-group">
        <label htmlFor="min-bedrooms">Minimum Bedrooms:</label>
        <select
          id="min-bedrooms"
          value={filters.minBedrooms}
          onChange={(e) => handleMinBedroomsChange(e.target.value)}
        >
          <option value={0}>Any</option>
          <option value={1}>1+</option>
          <option value={2}>2+</option>
          <option value={3}>3+</option>
          <option value={4}>4+</option>
          <option value={5}>5+</option>
        </select>
      </div>

      <div className="filter-group">
        <label htmlFor="sort">Sort by Price:</label>
        <select
          id="sort"
          value={sortOption}
          onChange={(e) => handleSortChange(e.target.value)}
        >
          <option value="none">No sorting</option>
          <option value="price-asc">Price: Low to High</option>
          <option value="price-desc">Price: High to Low</option>
        </select>
      </div>
    </div>
  );
};

export default FilterAndSort;