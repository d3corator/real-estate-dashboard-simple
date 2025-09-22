import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Property } from './types/Property';
import { fetchProperties } from './services/propertyService';
import PropertyListPage from './pages/PropertyListPage';
import PropertyDetails from './components/PropertyDetails';
import './App.css';

const App: React.FC = () => {
  const [properties, setProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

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

  if (loading) {
    return (
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            <h1>Real Estate Dashboard</h1>
            <div className="property-count">Loading...</div>
          </div>
        </header>
        <main className="app-main">
          <div className="loading">
            <p>Loading properties...</p>
          </div>
        </main>
      </div>
    );
  }

  if (error) {
    return (
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            <h1>Real Estate Dashboard</h1>
            <div className="property-count">Error</div>
          </div>
        </header>
        <main className="app-main">
          <div className="error">
            <p>{error}</p>
            <button onClick={() => window.location.reload()}>
              Try Again
            </button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <Router>
      <div className="app">
        <header className="app-header">
          <div className="header-content">
            <h1>Real Estate Dashboard</h1>
            <div className="property-count">
              {properties.length} Properties Available
            </div>
          </div>
        </header>
        <main className="app-main">
          <Routes>
            <Route path="/" element={<PropertyListPage />} />
            <Route 
              path="/property/:id" 
              element={<PropertyDetails properties={properties} />} 
            />
            <Route path="*" element={<div>Page not found</div>} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;