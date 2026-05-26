import axios from 'axios';
import { mockPhotos } from './mockData';

// Get your API key from https://www.pexels.com/api/
const PEXELS_API_KEY = import.meta.env.VITE_PEXELS_API_KEY || '';

export const isDemoMode = !PEXELS_API_KEY || PEXELS_API_KEY.trim() === '';

const pexelsClient = axios.create({
  baseURL: 'https://api.pexels.com/v1/',
  headers: {
    Authorization: PEXELS_API_KEY,
  },
});

// Helper for local mock filtering in Demo Mode
const getMockFilteredPhotos = (query?: string, orientation?: string) => {
  let photos = [...mockPhotos];

  // 1. Filter by orientation
  if (orientation) {
    photos = photos.filter(p => p.orientation === orientation);
  }

  // 2. Filter by query search terms (if query exists)
  if (query) {
    const terms = query.toLowerCase().split(/\s+/).filter(t => t.length > 0);
    // If we're searching for wallpaper, remove it to improve category matching
    const filteredTerms = terms.filter(t => t !== 'wallpaper' && t !== 'wallpapers');
    
    if (filteredTerms.length > 0) {
      const matchedPhotos = photos.filter(p => {
        return filteredTerms.some(term => 
          p.photographer.toLowerCase().includes(term) ||
          p.categories.some(cat => cat.includes(term))
        );
      });
      // If we got matches, use them. Otherwise, fall back to general list so the grid is never empty.
      if (matchedPhotos.length > 0) {
        photos = matchedPhotos;
      }
    }
  }

  return photos;
};

export const searchWallpapers = async (query: string, page = 1, perPage = 30, orientation?: string) => {
  if (isDemoMode) {
    console.log(`[Demo Mode] Mocking search for "${query}" (page ${page}, perPage ${perPage}, orientation ${orientation || 'any'})`);
    const filtered = getMockFilteredPhotos(query, orientation);
    
    // Paginate
    const start = (page - 1) * perPage;
    const end = start + perPage;
    const paginated = filtered.slice(start, end);

    return {
      photos: paginated,
      page,
      per_page: perPage,
      total_results: filtered.length,
      next_page: filtered.length > end ? page + 1 : undefined
    };
  }

  try {
    const url = `search?query=${encodeURIComponent(query)}&page=${page}&per_page=${perPage}${orientation ? `&orientation=${orientation}` : ''}`;
    const response = await pexelsClient.get(url);
    console.log("API results:", response.data.photos);
    return response.data;
  } catch (error) {
    console.error('Error fetching from Pexels:', error);
    throw error;
  }
};

export const getCuratedWallpapers = async (page = 1, perPage = 30, orientation?: string) => {
  if (isDemoMode) {
    console.log(`[Demo Mode] Mocking curated wallpapers (page ${page}, perPage ${perPage}, orientation ${orientation || 'any'})`);
    const filtered = getMockFilteredPhotos(undefined, orientation);
    
    // Paginate
    const start = (page - 1) * perPage;
    const end = start + perPage;
    const paginated = filtered.slice(start, end);

    return {
      photos: paginated,
      page,
      per_page: perPage,
      total_results: filtered.length,
      next_page: filtered.length > end ? page + 1 : undefined
    };
  }

  try {
    const url = `curated?page=${page}&per_page=${perPage}${orientation ? `&orientation=${orientation}` : ''}`;
    const response = await pexelsClient.get(url);
    console.log("API results:", response.data.photos);
    return response.data;
  } catch (error) {
    console.error('Error fetching curated from Pexels:', error);
    throw error;
  }
};

// Transform Pexels Photo object to our Wallpaper interface
export const transformPexelsData = (photo: any) => {
  return {
    id: photo.id,
    url: photo.src.large2x,
    photographer: photo.photographer,
    height: photo.height || 800, // Default to a reasonable height if missing
  };
};

