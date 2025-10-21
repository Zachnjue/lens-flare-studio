import { Camera } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-200 dark:border-gray-800">
      <div className="container mx-auto px-6 py-8 flex flex-col md:flex-row justify-between items-center text-center md:text-left">
        <div className="flex items-center space-x-2 mb-4 md:mb-0">
          <Camera className="h-6 w-6 text-gray-600 dark:text-gray-400" />
          <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">Sanaa Studios</span>
        </div>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          &copy; {currentYear} Sanaa Studios. All rights reserved. Capturing the art of life.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
