import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';

interface HeroProps {
  onSearch?: (query: string) => void;
}

export default function Hero({ onSearch }: HeroProps) {
  const [searchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const navigate = useNavigate();
  const { pathname } = useLocation();

  useEffect(() => {
    setQuery(searchParams.get('q') || '');
  }, [searchParams]);

  const handleSearch = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const searchTerm = query.trim();
    if (searchTerm) {
      console.log("Search query:", searchTerm);
      let targetPath = '/';
      if (pathname.startsWith('/desktop')) {
        targetPath = '/desktop';
      } else if (pathname.startsWith('/mobile')) {
        targetPath = '/mobile';
      }
      navigate(`${targetPath}?q=${encodeURIComponent(searchTerm)}`);
      if (onSearch) onSearch(searchTerm);
    }
  };

  const handleTagClick = (tag: string) => {
    const searchTerm = tag.trim();
    setQuery(searchTerm);
    console.log("Search query:", searchTerm);
    let targetPath = '/';
    if (pathname.startsWith('/desktop')) {
      targetPath = '/desktop';
    } else if (pathname.startsWith('/mobile')) {
      targetPath = '/mobile';
    }
    navigate(`${targetPath}?q=${encodeURIComponent(searchTerm)}`);
    if (onSearch) onSearch(searchTerm);
  };

  return (
    <div className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-6 overflow-hidden">
      <div className="container mx-auto text-center z-10 relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-panel text-xs text-primary font-medium mb-6"
        >
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse"></span>
          Over 10,000+ Premium Wallpapers
        </motion.div>
        
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-bold mb-6 tracking-tight leading-tight"
        >
          Elevate Your <br className="hidden md:block" />
          <span className="text-gradient">Digital Space</span>
        </motion.h1>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-gray-400 text-lg md:text-xl max-w-2xl mx-auto mb-10"
        >
          Discover and download breathtaking, high-resolution wallpapers for your desktop and mobile devices. 
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="max-w-xl mx-auto relative group"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <form 
            onSubmit={handleSearch}
            className="relative flex items-center bg-surface/80 backdrop-blur-xl border border-white/10 rounded-full p-2"
          >
            <div className="pl-4 text-gray-400">
              <Search size={20} />
            </div>
            <input 
              type="text" 
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for 'Cyberpunk', 'Nature', 'Minimal'..." 
              className="w-full bg-transparent border-none outline-none text-white px-4 py-3 placeholder-gray-500"
            />
            <button 
              type="submit"
              className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-200 transition-colors"
            >
              Search
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="mt-12 flex flex-wrap justify-center gap-3 text-sm"
        >
          <span className="text-gray-500">Popular:</span>
          {['Abstract', 'Neon', 'Space', 'Minimalist', 'Dark'].map((tag) => (
            <span 
              key={tag} 
              onClick={() => handleTagClick(tag)}
              className="text-gray-300 hover:text-white cursor-pointer transition-colors border-b border-transparent hover:border-white"
            >
              {tag}
            </span>
          ))}
        </motion.div>
      </div>
    </div>
  );
}
