import { Link } from 'react-router-dom';
import { Camera } from 'lucide-react';

const Header = () => {
  return (
    <header className="bg-white/80 dark:bg-gray-950/80 backdrop-blur-sm sticky top-0 z-50 border-b border-gray-200 dark:border-gray-800">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/" className="flex items-center space-x-2">
          <Camera className="h-8 w-8 text-gray-800 dark:text-gray-200" />
          <span className="text-2xl font-bold text-gray-800 dark:text-gray-200">Sanaa Studios</span>
        </Link>
        <div className="space-x-8 hidden md:flex">
          <Link to="/" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">Gallery</Link>
          <Link to="/about" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">About</Link>
          <Link to="/contact" className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-white transition-colors">Contact</Link>
        </div>
      </nav>
    </header>
  );
};

export default Header;
