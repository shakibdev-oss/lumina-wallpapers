import { Link } from 'react-router-dom';
import { Github, Twitter, Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface/30 backdrop-blur-md mt-20">
      <div className="container mx-auto px-6 py-12 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-4 group inline-flex">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary flex items-center justify-center">
                <span className="text-white font-bold text-xl">L</span>
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">Lumina</span>
            </Link>
            <p className="text-gray-400 text-sm max-w-sm">
              Premium, high-quality wallpapers for all your devices. Curated from top creators and the Pexels API.
            </p>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Categories</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><Link to="/category/abstract" className="hover:text-primary transition-colors">Abstract</Link></li>
              <li><Link to="/category/nature" className="hover:text-primary transition-colors">Nature</Link></li>
              <li><Link to="/category/minimal" className="hover:text-primary transition-colors">Minimal</Link></li>
              <li><Link to="/category/architecture" className="hover:text-primary transition-colors">Architecture</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">Legal</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="https://www.pexels.com" target="_blank" rel="noreferrer" className="hover:text-primary transition-colors">Powered by Pexels</a></li>
            </ul>
            
            <div className="flex items-center gap-4 mt-6">
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="text-gray-400 hover:text-white transition-colors">
                <Github size={20} />
              </a>
            </div>
          </div>
        </div>
        
        <div className="mt-12 pt-8 border-t border-white/10 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Lumina Wallpapers. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
