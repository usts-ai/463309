import React from 'react';
import { motion } from 'framer-motion';
import { FiHeart, FiGithub, FiTwitter, FiLinkedin, FiMail } from 'react-icons/fi';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const iconVariants = {
    hover: { 
      scale: 1.2,
      rotate: 5,
      transition: { type: "spring", stiffness: 400, damping: 10 }
    }
  };

  return (
    <footer className="bg-white border-t border-gray-200 py-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="mb-6 md:mb-0">
            <div className="flex items-center space-x-2">
              <motion.div
                whileHover={{ scale: 1.1, rotate: 5 }}
                transition={{ type: "spring", stiffness: 400, damping: 10 }}
                className="h-8 w-8 bg-blue-600 rounded-lg flex items-center justify-center"
              >
                <span className="text-white font-bold text-lg">O</span>
              </motion.div>
              <span className="text-lg font-semibold text-gray-800">Devis Auto ODOO</span>
            </div>
            <p className="text-gray-600 text-sm mt-2">Génération automatisée de devis par IA</p>
          </div>
          
          <div className="mb-6 md:mb-0">
            <p className="text-gray-600 text-sm">© {currentYear} Devis Auto ODOO. Tous droits réservés.</p>
            <div className="flex space-x-4 mt-2">
              <motion.a
                href="#"
                whileHover="hover"
                variants={iconVariants}
                className="text-gray-500 hover:text-blue-600 transition-colors"
              >
                Mentions légales
              </motion.a>
              <motion.a
                href="#"
                whileHover="hover"
                variants={iconVariants}
                className="text-gray-500 hover:text-blue-600 transition-colors"
              >
                Confidentialité
              </motion.a>
              <motion.a
                href="#"
                whileHover="hover"
                variants={iconVariants}
                className="text-gray-500 hover:text-blue-600 transition-colors"
              >
                CGU
              </motion.a>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <motion.a
              href="#"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors"
            >
              <FiTwitter size={18} />
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors"
            >
              <FiLinkedin size={18} />
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors"
            >
              <FiGithub size={18} />
            </motion.a>
            <motion.a
              href="#"
              whileHover={{ scale: 1.2, y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="h-8 w-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-blue-100 hover:text-blue-600 transition-colors"
            >
              <FiMail size={18} />
            </motion.a>
          </div>
        </div>
        
        <div className="mt-8 pt-6 border-t border-gray-200 text-center">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-sm text-gray-500 flex items-center justify-center"
          >
            Conçu avec <FiHeart className="mx-1 text-red-500" /> pour simplifier la génération de devis
          </motion.p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
