const BASE_URL = import.meta.env.VITE_API_BASE_URL;
const ACCESS_KEY = import.meta.env.VITE_API_ACCESS_KEY;

// 🏘️ Get random property-related photos
export async function getRandomProperties() {
  // Make sure we have the required environment variables
  if (!BASE_URL || !ACCESS_KEY) {
    throw new Error('Missing Unsplash API configuration');
  }
  
  // Construct the endpoint properly for getting a list of photos
  // Using the /photos endpoint with parameters for real estate related photos
  const endpoint = `${BASE_URL}/photos?query=real-estate&per_page=20&client_id=${ACCESS_KEY}`;
  console.log('Fetching from endpoint:', endpoint);
  
  try {
    const res = await fetch(endpoint);
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const data = await res.json();
    console.log('getRandomProperties response:', data);
    return data;
  } catch (error) {
    console.error('Error in getRandomProperties:', error);
    throw error;
  }
}

// 🏡 Search photos (e.g., "modern house" or "apartment")
export async function searchProperties(query: string) {
  // Make sure we have the required environment variables
  if (!BASE_URL || !ACCESS_KEY) {
    throw new Error('Missing Unsplash API configuration');
  }
  
  // Construct the endpoint properly for searching photos
  const endpoint = `${BASE_URL}/search/photos?query=${encodeURIComponent(query)}&per_page=20&client_id=${ACCESS_KEY}`;
  console.log('Searching from endpoint:', endpoint);
  
  try {
    const res = await fetch(endpoint);
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const data = await res.json();
    console.log('searchProperties response:', data);
    return data.results || []; // Unsplash wraps search results in a 'results' array
  } catch (error) {
    console.error('Error in searchProperties:', error);
    throw error;
  }
}

// Export the functions as propertyService for compatibility
export const propertyService = {
  // Fetch all properties
  getAllProperties: async () => {
    try {
      const data = await getRandomProperties();
      // Transform Unsplash photo data to match our property interface
      // Note: getRandomProperties now returns an array directly, not an object with results property
      const results = Array.isArray(data) ? data.map((photo: any) => ({
        id: photo.id,
        title: photo.alt_description || 'Beautiful Property',
        location: photo.user?.location || 'Location not specified',
        price: `$${(Math.floor(Math.random() * 500000) + 100000).toLocaleString()}`,
        type: ['House', 'Apartment', 'Villa', 'Cottage'][Math.floor(Math.random() * 4)],
        bedrooms: Math.floor(Math.random() * 5) + 1,
        bathrooms: Math.floor(Math.random() * 3) + 1,
        area: `${Math.floor(Math.random() * 3000) + 1000} sqft`,
        isFeatured: Math.random() > 0.7,
        imageUrl: photo.urls?.regular || 'https://placehold.co/600x400/F5E7DE/333333?text=Property+Image',
        user: photo.user?.name || 'Unknown',
      })) : [];
      
      console.log('getAllProperties transformed results:', results);
      return results;
    } catch (error) {
      console.error('Error fetching properties:', error);
      throw error;
    }
  },

  // Fetch featured properties (popular photos)
  getFeaturedProperties: async () => {
    try {
      // For Unsplash, we'll get popular photos and treat them as featured properties
      // Using the /photos endpoint with order_by=popular parameter
      const endpoint = `${BASE_URL}/photos?order_by=popular&per_page=12&client_id=${ACCESS_KEY}`;
      console.log('Fetching featured properties from endpoint:', endpoint);
      
      const res = await fetch(endpoint);
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const data = await res.json();
      
      // Transform Unsplash photo data to match our property interface
      const results = Array.isArray(data) ? data.map((photo: any) => ({
        id: photo.id,
        title: photo.alt_description || 'Featured Property',
        location: photo.user?.location || 'Premium Location',
        price: `$${(Math.floor(Math.random() * 1000000) + 500000).toLocaleString()}`,
        type: ['Luxury House', 'Modern Apartment', 'Elegant Villa', 'Designer Cottage'][Math.floor(Math.random() * 4)],
        bedrooms: Math.floor(Math.random() * 5) + 2,
        bathrooms: Math.floor(Math.random() * 4) + 2,
        area: `${Math.floor(Math.random() * 5000) + 2000} sqft`,
        isFeatured: true,
        imageUrl: photo.urls?.regular || 'https://placehold.co/600x400/F5E7DE/333333?text=Property+Image',
        user: photo.user?.name || 'Unknown',
      })) : [];
      
      console.log('getFeaturedProperties transformed results:', results);
      return results;
    } catch (error) {
      console.error('Error fetching featured properties:', error);
      throw error;
    }
  },

  // Search properties using Unsplash search
  searchProperties: async (searchParams: any) => {
    try {
      // Build search query from searchParams
      let query = 'house';
      if (searchParams.location) {
        query += ` ${searchParams.location}`;
      }
      if (searchParams.propertyType && searchParams.propertyType !== 'any') {
        query += ` ${searchParams.propertyType}`;
      }
      
      const data = await searchProperties(query);
      // Transform Unsplash search results to match our property interface
      const results = data.map((photo: any) => ({
        id: photo.id,
        title: photo.alt_description || 'Search Result Property',
        location: searchParams.location || photo.user?.location || 'Searched Location',
        price: `$${(Math.floor(Math.random() * 800000) + 150000).toLocaleString()}`,
        type: searchParams.propertyType !== 'any' ? 
          searchParams.propertyType.charAt(0).toUpperCase() + searchParams.propertyType.slice(1) : 
          ['House', 'Apartment', 'Villa'][Math.floor(Math.random() * 3)],
        bedrooms: searchParams.bedrooms !== 'any' ? 
          parseInt(searchParams.bedrooms) : 
          Math.floor(Math.random() * 4) + 1,
        bathrooms: Math.floor(Math.random() * 3) + 1,
        area: `${Math.floor(Math.random() * 4000) + 1000} sqft`,
        isFeatured: Math.random() > 0.8,
        imageUrl: photo.urls?.regular || 'https://placehold.co/600x400/F5E7DE/333333?text=Property+Image',
        user: photo.user?.name || 'Unknown',
      }));
      
      console.log('searchProperties transformed results:', results);
      return results;
    } catch (error) {
      console.error('Error searching properties:', error);
      throw error;
    }
  },

  // Fetch property by ID
  getPropertyById: async (id: string) => {
    try {
      // Make sure we have the required environment variables
      if (!BASE_URL || !ACCESS_KEY) {
        throw new Error('Missing Unsplash API configuration');
      }
      
      const endpoint = `${BASE_URL}/photos/${id}?client_id=${ACCESS_KEY}`;
      console.log('getPropertyById endpoint:', endpoint);
      
      const res = await fetch(endpoint);
      if (!res.ok) {
        throw new Error(`HTTP error! status: ${res.status}`);
      }
      const photo = await res.json();
      console.log('getPropertyById photo:', photo);
      
      // Transform single Unsplash photo to match our property interface
      return {
        id: photo.id,
        title: photo.alt_description || 'Detailed Property',
        location: photo.user?.location || 'Property Location',
        price: `$${(Math.floor(Math.random() * 1000000) + 300000).toLocaleString()}`,
        type: ['House', 'Apartment', 'Villa', 'Cottage', 'Loft'][Math.floor(Math.random() * 5)],
        bedrooms: Math.floor(Math.random() * 5) + 1,
        bathrooms: Math.floor(Math.random() * 4) + 1,
        area: `${Math.floor(Math.random() * 5000) + 1500} sqft`,
        isFeatured: Math.random() > 0.5,
        imageUrl: photo.urls?.regular || 'https://placehold.co/600x400/F5E7DE/333333?text=Property+Image',
        user: photo.user?.name || 'Unknown',
        description: `This beautiful property offers stunning views and premium amenities. Located in a desirable area, it's perfect for families or investors. The ${photo.alt_description || 'property'} features high-quality finishes and modern design elements throughout.`,
      };
    } catch (error) {
      console.error(`Error fetching property with ID ${id}:`, error);
      throw error;
    }
  },
};