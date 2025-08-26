import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiBell, FiSettings, FiUser, FiMenu, FiX } from 'react-icons/fi';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 10) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <header
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled ? 'bg-white shadow-md' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <motion.div 
            initial={{ opacity: 0, x: -20 }} 
            animate={{ opacity: 1, x: 0 }} 
            transition={{ duration: 0.5 }}
            className="flex items-center space-x-2"
          >
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              transition={{ type: "spring", stiffness: 400, damping: 10 }}
              className="h-10 w-10 bg-blue-600 rounded-lg flex items-center justify-center"
            >
              <span className="text-white font-bold text-xl">O</span>
            </motion.div>
            <span className="text-xl font-semibold text-gray-800">Devis Auto</span>
          </motion.div>

          {/* Navigation pour desktop */}
          <nav className="hidden md:flex space-x-8">
            {['Tableau de bord', 'Devis', 'Emails', 'Statistiques', 'Paramètres'].map((item, index) => (
              <motion.a
                key={index}
                href="#"
                whileHover={{ scale: 1.05 }}
                className={`text-sm font-medium ${
                  index === 0 ? 'text-blue-600' : 'text-gray-600 hover:text-blue-600'
                } transition-colors`}
              >
                {item}
              </motion.a>
            ))}
          </nav>

          {/* Actions pour desktop */}
          <div className="hidden md:flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="p-2 rounded-full text-gray-600 hover:bg-gray-100"
            >
              <FiBell className="h-6 w-6" />
              <span className="absolute top-3 right-3 bg-red-500 rounded-full w-2 h-2"></span>
            </motion.button>
            <motion.div
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center space-x-2 p-2 cursor-pointer"
            >
              <div className="h-8 w-8 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium">
                AD
              </div>
            </motion.div>
          </div>

          {/* Menu burger pour mobile */}
          <div className="md:hidden">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleMobileMenu}
              className="p-2 rounded-md text-gray-600 hover:bg-gray-100"
            >
              {isMobileMenuOpen ? <FiX className="h-6 w-6" /> : <FiMenu className="h-6 w-6" />}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Menu mobile */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="md:hidden bg-white shadow-lg"
        >
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {['Tableau de bord', 'Devis', 'Emails', 'Statistiques', 'Paramètres'].map((item, index) => (
              <a
                key={index}
                href="#"
                className={`block px-3 py-2 rounded-md text-base font-medium ${
                  index === 0 ? 'text-blue-600 bg-blue-50' : 'text-gray-600 hover:bg-gray-50 hover:text-blue-600'
                }`}
              >
                {item}
              </a>
            ))}
          </div>
          <div className="pt-4 pb-3 border-t border-gray-200">
            <div className="flex items-center justify-between px-4">
              <div className="flex items-center">
                <div className="h-10 w-10 rounded-full bg-blue-500 flex items-center justify-center text-white font-medium">
                  AD
                </div>
                <div className="ml-3">
                  <div className="text-base font-medium text-gray-800">Admin ODOO</div>
                  <div className="text-sm font-medium text-gray-500">admin@devis-auto.com</div>
                </div>
              </div>
              <div className="flex space-x-2">
                <button className="p-2 rounded-full text-gray-600 hover:bg-gray-100">
                  <FiBell className="h-6 w-6" />
                </button>
                <button className="p-2 rounded-full text-gray-600 hover:bg-gray-100">
                  <FiSettings className="h-6 w-6" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
