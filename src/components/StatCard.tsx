import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string;
  percentage: number;
  icon: React.ReactNode;
  color: string;
  delay?: number;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, percentage, icon, color, delay = 0 }) => {
  const isPositive = percentage >= 0;
  
  return (
    <motion.div 
      className="bg-white rounded-lg shadow-md p-5 relative overflow-hidden"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      whileHover={{ scale: 1.02, transition: { duration: 0.2 } }}
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-gray-500 text-sm font-medium mb-1">{title}</h3>
          <p className="text-2xl font-bold text-gray-800">{value}</p>
          <p className={`text-sm flex items-center mt-2 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            <span className="mr-1">
              {isPositive ? '↑' : '↓'}
            </span>
            {Math.abs(percentage)}% depuis le mois dernier
          </p>
        </div>
        
        <div 
          className={`w-12 h-12 rounded-full flex items-center justify-center`}
          style={{ backgroundColor: `${color}20` }} // 20% opacity of the color
        >
          <div className="text-xl" style={{ color }}>{icon}</div>
        </div>
      </div>
      
      <div 
        className="absolute bottom-0 left-0 right-0 h-1" 
        style={{ backgroundColor: color }}
      ></div>
    </motion.div>
  );
};

export default StatCard;
