import { Property } from '../types/Property';

const API_URL = 'https://s3.us-central-1.wasabisys.com/mashvisor-cdn/task-fe-listings.json';

export const fetchProperties = async (): Promise<Property[]> => {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error('Error fetching properties:', error);
    throw error;
  }
};