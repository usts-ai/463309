import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Header from './Header';
import Sidebar from './Sidebar';
import { FiMenu } from 'react-icons/fi';

interface DashboardLayoutProps {
  children: React.ReactNode;
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const toggleMobileSidebar = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <div className="flex">
        <Sidebar 
          isMobileSidebarOpen={isMobileSidebarOpen} 
          toggleMobileSidebar={toggleMobileSidebar} 
        />
        
        <div className="flex-1 pt-16">
          {/* Bouton toggle sidebar pour mobile */}
          <div className="lg:hidden fixed bottom-6 left-6 z-20">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleMobileSidebar}
              className="bg-blue-600 text-white p-3 rounded-full shadow-lg"
            >
              <FiMenu className="h-6 w-6" />
            </motion.button>
          </div>
          
          <main className="px-4 sm:px-6 lg:px-8 py-8 max-w-7xl mx-auto">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default DashboardLayout;
