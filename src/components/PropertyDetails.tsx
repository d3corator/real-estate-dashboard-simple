import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Property } from '../types/Property';
import './PropertyDetails.css';

interface PropertyDetailsProps {
  properties: Property[];
}

const PropertyDetails: React.FC<PropertyDetailsProps> = ({ properties }) => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  
  const property = properties.find(p => p.id.toString() === id);

  if (!property) {
    return (
      <div className="property-details-page">
        <div className="property-not-found">
          <h2>Property Not Found</h2>
          <p>The property you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/')} className="back-button">
            ← Back to Properties
          </button>
        </div>
      </div>
    );
  }

  const formatPrice = (price: number): string => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <div className="property-details-page">
      <button onClick={() => navigate('/')} className="back-button">
        ← Back to Properties
      </button>
      
      <div className="property-details-content">
        <div className="property-image-large">
          <img src={property.image} alt={property.title} />
        </div>
        
        <div className="property-info">
          <div className="property-header">
            <h1 className="property-title">{property.title}</h1>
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
                <span className="spec-label">Square Feet</span>
                <span className="spec-value">{property.squareFeet.toLocaleString()}</span>
              </div>
            )}
            {property.yearBuilt && (
              <div className="spec-item">
                <span className="spec-label">Year Built</span>
                <span className="spec-value">{property.yearBuilt}</span>
              </div>
            )}
            {property.propertyType && (
              <div className="spec-item">
                <span className="spec-label">Property Type</span>
                <span className="spec-value">{property.propertyType}</span>
              </div>
            )}
          </div>
          
          {property.description && (
            <div className="property-description">
              <h3>Description</h3>
              <p>{property.description}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default PropertyDetails;