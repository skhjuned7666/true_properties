// Unsplash API Configuration
export const API_CONFIG = {
  // Unsplash API keys
  ACCESS_KEY: import.meta.env.VITE_API_ACCESS_KEY || 'your_access_key_here',
  SECRET_KEY: import.meta.env.VITE_API_SECRET_KEY || 'your_secret_key_here',
  
  // Unsplash API endpoints
  BASE_URL: import.meta.env.VITE_API_BASE_URL || 'https://api.unsplash.com',
  PROPERTY_ENDPOINT: import.meta.env.VITE_API_PROPERTIES_ENDPOINT || '/photos',
  SEARCH_ENDPOINT: import.meta.env.VITE_API_SEARCH_ENDPOINT || '/search/photos',
  
  // API headers
  HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  }
};