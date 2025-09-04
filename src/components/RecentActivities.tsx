import React from 'react';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaUserPlus, FaExclamationTriangle, FaBell } from 'react-icons/fa';
import { recentActivities } from '../data/mockData';

const RecentActivities: React.FC = () => {
  const getActivityIcon = (type: string) => {
    switch (type) {
      case 'nouvelle_commande':
        return <FaShoppingCart className="text-blue-500" />;
      case 'nouveau_client':
        return <FaUserPlus className="text-green-500" />;
      case 'rupture_stock':
        return <FaExclamationTriangle className="text-yellow-500" />;
      case 'relance':
        return <FaBell className="text-purple-500" />;
      default:
        return <FaBell className="text-gray-500" />;
    }
  };

  return (
    <motion.div 
      className="bg-white rounded-lg shadow-md p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.3 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-800">Activités récentes</h2>
        <button className="text-sm text-[#007BFF] hover:underline">Voir toutes</button>
      </div>
      
      <div className="space-y-4">
        {recentActivities.map((activity, index) => (
          <motion.div
            key={activity.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 + index * 0.1 }}
            className="flex items-start p-3 rounded-lg hover:bg-gray-50 cursor-pointer"
          >
            <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-4">
              {getActivityIcon(activity.type)}
            </div>
            <div className="flex-1">
              <p className="text-sm text-gray-700">{activity.message}</p>
              <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default RecentActivities;
