import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  FaChartLine, FaUserFriends, FaBoxes, FaShoppingCart,
  FaCog, FaBell, FaSignOutAlt, FaBars, FaTimes
} from 'react-icons/fa';

const menuItems = [
  { name: 'Tableau de bord', icon: <FaChartLine />, active: true },
  { name: 'Clients', icon: <FaUserFriends />, active: false },
  { name: 'Produits', icon: <FaBoxes />, active: false },
  { name: 'Commandes', icon: <FaShoppingCart />, active: false },
  { name: 'Paramètres', icon: <FaCog />, active: false },
];

const Sidebar: React.FC = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const sidebarVariants = {
    expanded: { width: '260px' },
    collapsed: { width: '70px' }
  };

  const mobileMenuVariants = {
    open: { 
      x: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    },
    closed: { 
      x: "-100%",
      opacity: 0,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 30
      }
    }
  };

  return (
    <>
      {/* Mobile Menu Toggle Button */}
      <div className="flex lg:hidden items-center ml-4 mt-4">
        <button 
          onClick={toggleMobileMenu}
          className="text-white p-2 rounded-md bg-[#007BFF]"
        >
          <FaBars size={20} />
        </button>
      </div>

      {/* Mobile Sidebar */}
      <motion.div 
        className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-50"
        initial={false}
        animate={isMobileMenuOpen ? "open" : "closed"}
        variants={{
          open: { opacity: 1, display: "block" },
          closed: { opacity: 0, transitionEnd: { display: "none" } }
        }}
      >
        <motion.div 
          className="fixed top-0 left-0 bottom-0 w-64 bg-[#002D62] text-white shadow-lg p-4"
          initial="closed"
          animate={isMobileMenuOpen ? "open" : "closed"}
          variants={mobileMenuVariants}
        >
          <div className="flex justify-between items-center mb-8">
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-md bg-gradient-to-tr from-[#40E0D0] to-[#7B1FA2] mr-2"></div>
              <span className="text-lg font-bold">ElectroSales CRM</span>
            </div>
            <button onClick={toggleMobileMenu}>
              <FaTimes size={20} />
            </button>
          </div>

          <div className="space-y-6">
            {menuItems.map((item, index) => (
              <motion.div 
                key={index} 
                className={`flex items-center p-2 rounded-md cursor-pointer ${item.active ? 'bg-[#40E0D0] text-[#002D62]' : 'hover:bg-[#003980]'}`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <div className="mr-3">{item.icon}</div>
                <span>{item.name}</span>
              </motion.div>
            ))}
          </div>

          <div className="absolute bottom-8 left-0 right-0 px-4">
            <div className="border-t border-[#003980] pt-4">
              <div className="flex items-center p-2 rounded-md cursor-pointer hover:bg-[#003980]">
                <div className="mr-3"><FaSignOutAlt /></div>
                <span>Déconnexion</span>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>

      {/* Desktop Sidebar */}
      <motion.div 
        className="hidden lg:block h-screen bg-[#002D62] text-white shadow-lg p-4"
        initial="expanded"
        animate={isCollapsed ? "collapsed" : "expanded"}
        variants={sidebarVariants}
      >
        <div className="flex justify-between items-center mb-8">
          {!isCollapsed && (
            <div className="flex items-center">
              <div className="h-8 w-8 rounded-md bg-gradient-to-tr from-[#40E0D0] to-[#7B1FA2] mr-2"></div>
              <span className="text-lg font-bold">ElectroSales CRM</span>
            </div>
          )}
          <button 
            onClick={toggleSidebar}
            className={`p-2 rounded-md hover:bg-[#003980] ${isCollapsed ? 'w-full flex justify-center' : ''}`}
          >
            <FaBars />
          </button>
        </div>

        <div className="space-y-6">
          {menuItems.map((item, index) => (
            <motion.div 
              key={index} 
              className={`flex items-center p-2 rounded-md cursor-pointer ${item.active ? 'bg-[#40E0D0] text-[#002D62]' : 'hover:bg-[#003980]'}`}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className={`${isCollapsed ? 'mx-auto' : 'mr-3'}`}>{item.icon}</div>
              {!isCollapsed && <span>{item.name}</span>}
            </motion.div>
          ))}
        </div>

        <div className="absolute bottom-8 left-0 right-0 px-4">
          <div className="border-t border-[#003980] pt-4">
            <div className={`flex items-center p-2 rounded-md cursor-pointer hover:bg-[#003980] ${isCollapsed ? 'justify-center' : ''}`}>
              <div className={isCollapsed ? '' : 'mr-3'}><FaSignOutAlt /></div>
              {!isCollapsed && <span>Déconnexion</span>}
            </div>
          </div>
        </div>
      </motion.div>
    </>
  );
};

export default Sidebar;
