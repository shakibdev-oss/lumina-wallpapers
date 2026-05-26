import { useState } from 'react';
import { motion } from 'framer-motion';
import { Download, Heart } from 'lucide-react';

interface Wallpaper {
  id: number;
  url: string;
  photographer: string;
  height: number;
}

interface WallpaperGridProps {
  title: string;
  subtitle?: string;
  wallpapers: Wallpaper[];
  onLoadMore?: () => void;
  loading?: boolean;
}

export default function WallpaperGrid({ title, subtitle, wallpapers, onLoadMore, loading }: WallpaperGridProps) {
  const [likedIds, setLikedIds] = useState<Set<number>>(new Set());

  const toggleLike = (id: number) => {
    setLikedIds(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const handleDownload = async (url: string, id: number) => {
    try {
      const response = await fetch(url);
      const blob = await response.blob();
      const blobUrl = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = `lumina-wallpaper-${id}.jpg`;
      document.body.appendChild(link);
      link.click();
      
      document.body.removeChild(link);
      window.URL.revokeObjectURL(blobUrl);
    } catch (error) {
      console.error('Error downloading wallpaper:', error);
      window.open(url, '_blank');
    }
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">{title}</h2>
          {subtitle && <p className="text-gray-400">{subtitle}</p>}
        </div>
        
        <div className="columns-1 md:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6">
          {wallpapers.map((wallpaper, index) => (
            <motion.div
              key={`${wallpaper.id}-${index}`}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "100px" }}
              transition={{ delay: (index % 4) * 0.1, duration: 0.5 }}
              className="relative group rounded-2xl overflow-hidden break-inside-avoid bg-surface"
            >
              <img 
                src={wallpaper.url} 
                alt={`Wallpaper by ${wallpaper.photographer}`} 
                className="w-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-white font-medium truncate mb-3">{wallpaper.photographer}</p>
                  
                  <div className="flex items-center justify-between">
                    <button 
                      onClick={() => toggleLike(wallpaper.id)}
                      className={`flex items-center justify-center w-10 h-10 rounded-full backdrop-blur-md transition-colors ${
                        likedIds.has(wallpaper.id) ? 'bg-secondary text-white' : 'bg-white/20 hover:bg-white/40 text-white'
                      }`}
                    >
                      <Heart size={18} className={likedIds.has(wallpaper.id) ? "fill-current" : ""} />
                    </button>
                    
                    <button 
                      onClick={() => handleDownload(wallpaper.url, wallpaper.id)}
                      className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary hover:bg-primary/80 text-white text-sm font-medium transition-colors"
                    >
                      <Download size={16} />
                      Download
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        {onLoadMore && (
          <div className="mt-12 flex justify-center">
            <button 
              onClick={onLoadMore}
              disabled={loading}
              className="px-8 py-3 rounded-full border border-white/20 text-white hover:bg-white/5 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Loading...' : 'Load More Wallpapers'}
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
