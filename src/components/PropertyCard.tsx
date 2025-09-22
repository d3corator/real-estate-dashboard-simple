import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Property } from '../types/Property';
import './PropertyCard.css';

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const navigate = useNavigate();

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  const handleClick = () => {
    navigate(`/property/${property.id}`);
  };

  return (
    <div className="property-card" onClick={handleClick}>
      <div className="property-image">
        <img src={property.image} alt={property.title} />
      </div>
      
      <div className="property-content">
        <div className="property-header">
          <h3 className="property-title">{property.title}</h3>
          <div className="property-price">{formatPrice(property.price)}</div>
        </div>
        
        <p className="property-location">{property.location}</p>
        
        <div className="property-specs">
          <div className="spec-item">
            <span className="spec-label">Bedrooms</span>
            <span className="spec-value">{property.bedrooms}</span>
          </div>
          {property.bathrooms && (
            <div className="spec-item">
              <span className="spec-label">Bathrooms</span>
              <span className="spec-value">{property.bathrooms}</span>
            </div>
          )}
          {property.squareFeet && (
            <div className="spec-item">
              <span className="spec-label">Sq Ft</span>
              <span className="spec-value">{property.squareFeet.toLocaleString()}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;