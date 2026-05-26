import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';

const categories = [
  { id: 1, name: 'Abstract', image: 'https://images.pexels.com/photos/2832382/pexels-photo-2832382.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { id: 2, name: 'Nature', image: 'https://images.pexels.com/photos/15286/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800' },
  { id: 3, name: 'Minimal', image: 'https://images.pexels.com/photos/1732414/pexels-photo-1732414.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { id: 4, name: 'Space', image: 'https://images.pexels.com/photos/116975/pexels-photo-116975.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { id: 5, name: 'Architecture', image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800' },
  { id: 6, name: 'Cyberpunk', image: 'https://images.pexels.com/photos/3734153/pexels-photo-3734153.jpeg?auto=compress&cs=tinysrgb&w=800' },
];

export default function CategorySection() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const handleCategoryClick = (categoryName: string) => {
    console.log("Category clicked:", categoryName);
    let targetPath = '';
    if (pathname.startsWith('/desktop')) {
      targetPath = '/desktop';
    } else if (pathname.startsWith('/mobile')) {
      targetPath = '/mobile';
    }
    navigate(`${targetPath}/category/${categoryName.toLowerCase()}`);
  };

  const handleViewAll = () => {
    console.log("View All clicked");
    let targetPath = '/';
    if (pathname.startsWith('/desktop')) {
      targetPath = '/desktop';
    } else if (pathname.startsWith('/mobile')) {
      targetPath = '/mobile';
    }
    navigate(targetPath);
  };

  return (
    <section className="py-12">
      <div className="container mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-white">Browse by Category</h2>
          <button onClick={handleViewAll} className="text-sm text-primary hover:text-white transition-colors">View All</button>
        </div>
        
        <div className="flex overflow-x-auto pb-6 -mx-6 px-6 lg:mx-0 lg:px-0 gap-4 hide-scrollbar snap-x">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              onClick={() => handleCategoryClick(category.name)}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="min-w-[160px] md:min-w-[200px] h-24 md:h-32 rounded-2xl relative overflow-hidden group cursor-pointer snap-start flex-shrink-0"
            >
              <img 
                src={category.image} 
                alt={category.name} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-white font-semibold text-lg drop-shadow-lg">{category.name}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
