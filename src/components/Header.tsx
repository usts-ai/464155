import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaBell, FaSearch, FaUser } from 'react-icons/fa';
import { notifications } from '../data/mockData';

const Header: React.FC = () => {
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  
  const toggleNotifications = () => {
    setNotificationsOpen(!notificationsOpen);
    if (profileOpen) setProfileOpen(false);
  };
  
  const toggleProfile = () => {
    setProfileOpen(!profileOpen);
    if (notificationsOpen) setNotificationsOpen(false);
  };

  const dropdownVariants = {
    hidden: { 
      opacity: 0,
      y: -10,
      scale: 0.95
    },
    visible: { 
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        type: "spring" as const,
        stiffness: 500,
        damping: 30
      }
    },
    exit: {
      opacity: 0,
      y: -10,
      scale: 0.95,
      transition: {
        duration: 0.2
      }
    }
  };
  
  const bellShakeAnimation = {
    initial: { rotate: 0 },
    shake: {
      rotate: [0, 15, -15, 10, -10, 5, -5, 0],
      transition: { duration: 0.6 }
    }
  };

  return (
    <header className="bg-white shadow-md py-4 px-6">
      <div className="flex justify-between items-center">
        <div className="flex items-center">
          <h1 className="text-xl md:text-2xl font-bold text-[#002D62]">Tableau de bord</h1>
        </div>

        <div className="hidden md:flex relative bg-gray-100 rounded-lg">
          <input
            type="text"
            placeholder="Rechercher..."
            className="py-2 px-4 rounded-lg bg-transparent border-none focus:outline-none w-64"
          />
          <button className="absolute right-0 top-0 bottom-0 px-3 flex items-center justify-center text-gray-500">
            <FaSearch />
          </button>
        </div>

        <div className="flex items-center space-x-4">
          <div className="relative">
            <motion.button
              variants={bellShakeAnimation}
              initial="initial"
              whileHover="shake"
              className="p-2 rounded-full hover:bg-gray-100 relative"
              onClick={toggleNotifications}
              aria-label="Notifications"
            >
              <FaBell className="text-[#002D62]" size={20} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {notifications.length}
              </span>
            </motion.button>
            
            <AnimatePresence>
              {notificationsOpen && (
                <motion.div
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute right-0 mt-2 w-80 bg-white rounded-lg shadow-xl z-50 overflow-hidden"
                >
                  <div className="p-3 border-b border-gray-200">
                    <h3 className="font-semibold text-[#002D62]">Notifications</h3>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {notifications.map((notification) => (
                      <motion.div
                        key={notification.id}
                        className="p-3 border-b border-gray-100 hover:bg-gray-50 cursor-pointer"
                        whileHover={{ backgroundColor: '#f9f9f9' }}
                      >
                        <div className="flex items-start">
                          <div className={`h-2 w-2 mt-2 rounded-full mr-3 ${
                            notification.type === 'warning' 
                              ? 'bg-yellow-500' 
                              : notification.type === 'info' 
                              ? 'bg-blue-500' 
                              : 'bg-green-500'
                          }`} />
                          <p className="text-sm text-gray-700">{notification.message}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                  <div className="p-3 text-center border-t border-gray-200">
                    <button className="text-sm text-[#007BFF] hover:underline">
                      Voir toutes les notifications
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          
          <div className="relative">
            <motion.button
              className="flex items-center"
              onClick={toggleProfile}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#40E0D0] to-[#7B1FA2] flex items-center justify-center text-white">
                <FaUser />
              </div>
            </motion.button>
            
            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute right-0 mt-2 w-60 bg-white rounded-lg shadow-xl z-50"
                >
                  <div className="p-4 border-b border-gray-200">
                    <p className="font-semibold">Alexandre Dupont</p>
                    <p className="text-sm text-gray-600">Directeur Commercial</p>
                  </div>
                  <div>
                    <a href="#" className="block p-3 hover:bg-gray-50">Mon profil</a>
                    <a href="#" className="block p-3 hover:bg-gray-50">Paramètres</a>
                    <a href="#" className="block p-3 hover:bg-gray-50 text-red-500">Déconnexion</a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
