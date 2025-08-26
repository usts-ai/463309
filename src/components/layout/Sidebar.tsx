import React from 'react';
import { motion } from 'framer-motion';
import { 
  FiHome, FiFileText, FiMail, FiBarChart2, 
  FiSettings, FiUsers, FiHelpCircle, FiLogOut 
} from 'react-icons/fi';

interface SidebarProps {
  isMobileSidebarOpen: boolean;
  toggleMobileSidebar: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isMobileSidebarOpen, toggleMobileSidebar }) => {
  const menuItems = [
    { icon: <FiHome />, title: 'Tableau de bord', active: true },
    { icon: <FiFileText />, title: 'Devis', active: false },
    { icon: <FiMail />, title: 'Emails', active: false },
    { icon: <FiBarChart2 />, title: 'Statistiques', active: false },
    { icon: <FiUsers />, title: 'Clients', active: false },
    { icon: <FiSettings />, title: 'Paramètres', active: false },
  ];

  const bottomMenuItems = [
    { icon: <FiHelpCircle />, title: 'Aide', active: false },
    { icon: <FiLogOut />, title: 'Déconnexion', active: false },
  ];

  // Animations
  const sidebarVariants = {
    open: { x: 0, opacity: 1 },
    closed: { x: '-100%', opacity: 0 },
  };

  const itemVariants = {
    open: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1 + 0.3 }
    }),
    closed: { opacity: 0, y: 20 }
  };

  return (
    <>
      {/* Overlay pour mobile */}
      {isMobileSidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 lg:hidden"
          onClick={toggleMobileSidebar}
        />
      )}
      
      {/* Sidebar */}
      <motion.aside
        variants={sidebarVariants}
        animate={isMobileSidebarOpen ? 'open' : 'closed'}
        initial="closed"
        className={`fixed top-0 left-0 z-30 h-full w-64 bg-gradient-to-b from-blue-800 to-blue-600 text-white transform lg:translate-x-0 transition-transform duration-300 ease-in-out lg:static lg:z-0 ${
          isMobileSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="p-5">
          <div className="flex items-center space-x-3 mb-10">
            <motion.div
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
              className="h-10 w-10 bg-white rounded-lg flex items-center justify-center"
            >
              <span className="text-blue-600 font-bold text-xl">O</span>
            </motion.div>
            <span className="text-xl font-bold">Devis Auto</span>
          </div>

          <nav className="space-y-1 mb-8">
            {menuItems.map((item, i) => (
              <motion.a
                key={i}
                href="#"
                custom={i}
                variants={itemVariants}
                initial="closed"
                animate="open"
                whileHover={{ x: 5 }}
                className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-colors ${
                  item.active
                    ? 'bg-white bg-opacity-20 font-medium'
                    : 'hover:bg-white hover:bg-opacity-10'
                }`}
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.title}</span>
                {item.active && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="w-1.5 h-1.5 bg-white rounded-full ml-auto"
                  />
                )}
              </motion.a>
            ))}
          </nav>

          <div className="pt-5 mt-5 border-t border-white border-opacity-20">
            <p className="px-3 mb-2 text-xs font-medium text-white text-opacity-50 uppercase tracking-wider">
              Support
            </p>
            {bottomMenuItems.map((item, i) => (
              <motion.a
                key={i}
                href="#"
                custom={i + menuItems.length}
                variants={itemVariants}
                initial="closed"
                animate="open"
                whileHover={{ x: 5 }}
                className="flex items-center space-x-3 px-3 py-3 rounded-lg transition-colors hover:bg-white hover:bg-opacity-10"
              >
                <span className="text-xl">{item.icon}</span>
                <span>{item.title}</span>
              </motion.a>
            ))}
          </div>
        </div>
      </motion.aside>
    </>
  );
};

export default Sidebar;
