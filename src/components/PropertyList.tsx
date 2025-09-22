import React from 'react';
import { Property } from '../types/Property';
import PropertyCard from './PropertyCard';
import './PropertyList.css';

interface PropertyListProps {
  properties: Property[];
}

const PropertyList: React.FC<PropertyListProps> = ({ properties }) => {
  if (properties.length === 0) {
    return (
      <div className="no-properties">
        <p>No properties found. Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="property-list">
      {properties.map((property) => (
        <PropertyCard key={property.id} property={property} />
      ))}
    </div>
  );
};

export default PropertyList;