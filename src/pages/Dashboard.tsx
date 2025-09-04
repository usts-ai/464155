import React from 'react';
import { motion } from 'framer-motion';
import { FaShoppingCart, FaUserFriends, FaChartLine, FaBox } from 'react-icons/fa';

import Header from '../components/Header';
import SalesChart from '../components/SalesChart';
import CategoryChart from '../components/CategoryChart';
import RecentOrders from '../components/RecentOrders';
import RecentActivities from '../components/RecentActivities';
import StatCard from '../components/StatCard';
import TopProducts from '../components/TopProducts';

const Dashboard: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  return (
    <div className="flex-1 bg-gray-50 overflow-y-auto">
      <Header />
      
      <motion.div
        className="p-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <StatCard
            title="Ventes totales"
            value="267 430 €"
            percentage={12.5}
            icon={<FaChartLine />}
            color="#007BFF"
            delay={0.1}
          />
          <StatCard
            title="Nouveaux clients"
            value="35"
            percentage={8.1}
            icon={<FaUserFriends />}
            color="#40E0D0"
            delay={0.2}
          />
          <StatCard
            title="Commandes"
            value="152"
            percentage={5.3}
            icon={<FaShoppingCart />}
            color="#7B1FA2"
            delay={0.3}
          />
          <StatCard
            title="Produits actifs"
            value="78"
            percentage={-2.4}
            icon={<FaBox />}
            color="#92FE9D"
            delay={0.4}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <SalesChart />
          </div>
          <div>
            <CategoryChart />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <RecentOrders />
          </div>
          <div className="grid grid-cols-1 gap-6">
            <RecentActivities />
            <TopProducts />
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Dashboard;
