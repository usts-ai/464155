import React from 'react';
import { motion } from 'framer-motion';
import { products } from '../data/mockData';

const TopProducts: React.FC = () => {
  // Prendre les 4 premiers produits pour l'affichage
  const topProducts = products.slice(0, 4);

  return (
    <motion.div 
      className="bg-white rounded-lg shadow-md p-5"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.2 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-800">Meilleurs produits</h2>
        <button className="text-sm text-[#007BFF] hover:underline">Voir tous</button>
      </div>
      
      <div className="grid grid-cols-1 gap-4">
        {topProducts.map((product, index) => (
          <motion.div 
            key={product.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 + index * 0.1 }}
            className="flex items-center p-3 rounded-lg hover:bg-gray-50 cursor-pointer"
          >
            <div className="w-16 h-16 rounded-md overflow-hidden flex-shrink-0 mr-4">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://images.pexels.com/photos/325153/pexels-photo-325153.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1";
                }}
              />
            </div>
            <div className="flex-1">
              <h3 className="font-medium text-gray-800">{product.name}</h3>
              <p className="text-sm text-gray-500">{product.category}</p>
              <div className="flex items-center justify-between mt-2">
                <p className="font-semibold text-gray-800">{product.price.toLocaleString('fr-FR')} €</p>
                <p className={`text-xs px-2 py-1 rounded-full ${product.stock > 10 ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                  Stock: {product.stock}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};

export default TopProducts;
