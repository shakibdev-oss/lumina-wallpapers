import { useState, useEffect } from 'react';
import { useParams, useLocation, useSearchParams } from 'react-router-dom';
import Hero from '../components/Hero';
import CategorySection from '../components/CategorySection';
import WallpaperGrid from '../components/WallpaperGrid';
import { getCuratedWallpapers, searchWallpapers, transformPexelsData, isDemoMode } from '../api/pexels';

// Mock data for mobile section to preserve UI structure
const mobileWallpapers = [
  { id: 11, url: 'https://images.pexels.com/photos/1089438/pexels-photo-1089438.jpeg?auto=compress&cs=tinysrgb&w=600', photographer: 'Creative Vix', height: 800 },
  { id: 12, url: 'https://images.pexels.com/photos/2387793/pexels-photo-2387793.jpeg?auto=compress&cs=tinysrgb&w=600', photographer: 'Adrien Olichon', height: 750 },
  { id: 13, url: 'https://images.pexels.com/photos/3601425/pexels-photo-3601425.jpeg?auto=compress&cs=tinysrgb&w=600', photographer: 'Aleksandar Pasaric', height: 850 },
  { id: 14, url: 'https://images.pexels.com/photos/1820770/pexels-photo-1820770.jpeg?auto=compress&cs=tinysrgb&w=600', photographer: 'Tomáš Malík', height: 700 },
];

export default function Home() {
  const [wallpapers, setWallpapers] = useState<any[]>([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  
  const [searchParams] = useSearchParams();
  const { categoryId } = useParams();
  const { pathname } = useLocation();
  
  const urlQuery = searchParams.get('q');

  // Determine orientation dynamically based on active route
  let orientation: string | undefined = undefined;
  if (pathname.startsWith('/desktop')) {
    orientation = 'landscape';
  } else if (pathname.startsWith('/mobile')) {
    orientation = 'portrait';
  }

  // React to URL and Route changes
  useEffect(() => {
    // Scroll to the top when navigating, filtering, or searching
    window.scrollTo({ top: 0, behavior: 'smooth' });

    if (urlQuery) {
      console.log("Search query:", urlQuery);
      fetchSearch(urlQuery);
    } else if (categoryId) {
      console.log("Category clicked:", categoryId);
      // Format category query for search
      const categoryQuery = `${categoryId} wallpaper`;
      fetchSearch(categoryQuery);
    } else {
      console.log("View All clicked");
      fetchCurated();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlQuery, categoryId, pathname]);

  const fetchSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    setPage(1);
    try {
      const data = await searchWallpapers(query, 1, 30, orientation);
      if (data && data.photos) {
        setWallpapers(data.photos.map(transformPexelsData));
        if (data.photos.length === 0) {
          setError('No wallpapers found.');
        }
      } else {
        setError('Failed to fetch data. Is your Pexels API Key configured correctly?');
      }
    } catch (err: any) {
      console.error('Failed to search wallpapers:', err);
      setError(err?.message || 'Error connecting to Pexels API. Please check your API key in .env');
    } finally {
      setLoading(false);
    }
  };

  const fetchCurated = async () => {
    setLoading(true);
    setError(null);
    setPage(1);
    try {
      const data = await getCuratedWallpapers(1, 30, orientation);
      if (data && data.photos) {
        setWallpapers(data.photos.map(transformPexelsData));
        if (data.photos.length === 0) {
          setError('No wallpapers found.');
        }
      } else {
        setError('Failed to fetch data. Is your Pexels API Key configured correctly?');
      }
    } catch (err: any) {
      console.error('Failed to fetch curated wallpapers:', err);
      setError(err?.message || 'Error connecting to Pexels API. Please check your API key in .env');
    } finally {
      setLoading(false);
    }
  };

  const handleLoadMore = async () => {
    setLoading(true);
    const nextPage = page + 1;
    try {
      let data;
      if (urlQuery) {
        data = await searchWallpapers(urlQuery, nextPage, 30, orientation);
      } else if (categoryId) {
        data = await searchWallpapers(`${categoryId} wallpaper`, nextPage, 30, orientation);
      } else {
        data = await getCuratedWallpapers(nextPage, 30, orientation);
      }
      
      if (data && data.photos) {
        const newWallpapers = data.photos.map(transformPexelsData);
        setWallpapers(prev => {
          // Filter out any duplicates to prevent React key errors
          const existingIds = new Set(prev.map(w => w.id));
          const uniqueNew = newWallpapers.filter((w: any) => !existingIds.has(w.id));
          return [...prev, ...uniqueNew];
        });
        setPage(nextPage);
      }
    } catch (err) {
      console.error('Failed to load more wallpapers:', err);
      setError('Failed to load more wallpapers. Check connection or API key.');
    } finally {
      setLoading(false);
    }
  };

  // Helper to determine the heading text dynamically
  const getHeadingText = () => {
    if (urlQuery) {
      return `Search Results for "${urlQuery}"`;
    }
    if (categoryId) {
      const capitalizedCategory = categoryId.charAt(0).toUpperCase() + categoryId.slice(1);
      return `Category Results for "${capitalizedCategory}"`;
    }
    return 'All Wallpapers';
  };

  // Helper to determine subtitle dynamically
  const getSubtitleText = () => {
    if (urlQuery) {
      return `High-quality ${orientation ? `${orientation} ` : ''}wallpapers matching your search from Pexels.`;
    }
    if (categoryId) {
      return `Beautiful ${orientation ? `${orientation} ` : ''}${categoryId} wallpapers curated from top creators.`;
    }
    return 'The most beautiful and premium curated wallpapers this week.';
  };

  return (
    <div className="w-full">
      <Hero />
      
      {isDemoMode && (
        <div className="container mx-auto px-6 lg:px-12 -mt-4 mb-8">
          <div className="relative group overflow-hidden rounded-2xl p-5 md:p-6 bg-gradient-to-r from-primary/10 via-surface to-secondary/10 border border-white/10 glass-panel">
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/20 rounded-full blur-3xl -z-10 animate-pulse"></div>
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold bg-primary/20 text-primary border border-primary/30">
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mr-1.5 animate-pulse"></span>
                    Showcase Mode
                  </span>
                  <h3 className="text-white font-semibold">Pre-configured Wallpapers Loaded</h3>
                </div>
                <p className="text-sm text-gray-400 max-w-3xl leading-relaxed">
                  Lumina is running in curated preview mode. To search 3.2M+ live wallpapers, create a free account at{' '}
                  <a href="https://www.pexels.com/api/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline font-medium">
                    pexels.com/api
                  </a>
                  , copy your API key, and paste it into your <code className="text-secondary bg-white/5 px-1.5 py-0.5 rounded text-xs font-mono">.env</code> file:
                </p>
              </div>
              <div className="flex items-center gap-3 self-start md:self-auto bg-black/40 border border-white/5 rounded-xl p-2.5 pl-4 pr-3 min-w-[280px] md:min-w-fit">
                <code className="text-xs font-mono text-gray-300 select-all">VITE_PEXELS_API_KEY=your_key_here</code>
                <button
                  onClick={() => {
                    navigator.clipboard.writeText('VITE_PEXELS_API_KEY=your_key_here');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-xs text-white transition-colors"
                >
                  Copy
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <CategorySection />
      
      <div className="mt-8">
        {error && (
          <div className="container mx-auto px-6 lg:px-12 mb-8">
            <div className="bg-red-500/10 border border-red-500/50 text-red-200 px-6 py-4 rounded-xl text-center">
              {error}
            </div>
          </div>
        )}
        
        <WallpaperGrid 
          title={getHeadingText()} 
          subtitle={getSubtitleText()}
          wallpapers={wallpapers} 
          onLoadMore={wallpapers.length > 0 && !error ? handleLoadMore : undefined}
          loading={loading}
        />
      </div>

      <div className="mt-8 bg-surface/20 border-y border-white/5">
        <WallpaperGrid 
          title="Perfect for Mobile" 
          subtitle="Stunning vertical wallpapers designed for your smartphone screens."
          wallpapers={mobileWallpapers} 
        />
      </div>
    </div>
  );
}
