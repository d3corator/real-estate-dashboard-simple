import React, { useState, useEffect, useMemo } from 'react';
import { Property, FilterOptions, SortOption } from '../types/Property';
import { fetchProperties } from '../services/propertyService';
import FilterAndSort from '../components/FilterAndSort';
import PropertyList from '../components/PropertyList';

const PropertyListPage: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [filters, setFilters] = useState<FilterOptions>({ minBedrooms: 0, searchQuery: '' });
  const [sortOption, setSortOption] = useState<SortOption>('none');

  useEffect(() => {
    const loadProperties = async () => {
      try {
        setLoading(true);
        const data = await fetchProperties();
        setProperties(data);
      } catch (err) {
        setError('Failed to load properties. Please try again later.');
        console.error('Error loading properties:', err);
      } finally {
        setLoading(false);
      }
    };

    loadProperties();
  }, []);

  const filteredAndSortedProperties = useMemo(() => {
    let filtered = properties.filter(property => {
      const matchesBedrooms = property.bedrooms >= filters.minBedrooms;
      const matchesSearch = property.title.toLowerCase().includes(filters.searchQuery.toLowerCase());
      return matchesBedrooms && matchesSearch;
    });

    if (sortOption === 'price-asc') {
      filtered.sort((a, b) => a.price - b.price);
    } else if (sortOption === 'price-desc') {
      filtered.sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [properties, filters, sortOption]);

  if (loading) {
    return (
      <div className="loading">
        <p>Loading properties...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="error">
        <p>{error}</p>
        <button onClick={() => window.location.reload()}>
          Try Again
        </button>
      </div>
    );
  }

  return (
    <>
      <div className="property-count">
        {filteredAndSortedProperties.length} properties found
      </div>
      <FilterAndSort
        filters={filters}
        sortOption={sortOption}
        onFilterChange={setFilters}
        onSortChange={setSortOption}
      />
      <PropertyList properties={filteredAndSortedProperties} />
    </>
  );
};

export default PropertyListPage;