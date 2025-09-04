import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { Chart, registerables } from 'chart.js';
import { salesData } from '../data/mockData';

Chart.register(...registerables);

const SalesChart: React.FC = () => {
  const chartRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstance = useRef<Chart | null>(null);

  useEffect(() => {
    if (chartRef.current) {
      const ctx = chartRef.current.getContext('2d');
      
      if (ctx) {
        // Destroy previous chart instance if it exists
        if (chartInstance.current) {
          chartInstance.current.destroy();
        }
        
        // Create gradient
        const gradient = ctx.createLinearGradient(0, 0, 0, 400);
        gradient.addColorStop(0, 'rgba(0, 123, 255, 0.6)');
        gradient.addColorStop(1, 'rgba(0, 123, 255, 0.1)');

        // Create new chart
        chartInstance.current = new Chart(ctx, {
          type: 'line',
          data: {
            labels: salesData.map(data => data.month),
            datasets: [
              {
                label: 'Ventes mensuelles (€)',
                data: salesData.map(data => data.ventes),
                borderColor: '#007BFF',
                borderWidth: 3,
                pointBackgroundColor: '#007BFF',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 5,
                tension: 0.4,
                fill: true,
                backgroundColor: gradient,
              }
            ]
          },
          options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
              legend: {
                display: false
              },
              tooltip: {
                mode: 'index',
                intersect: false,
                backgroundColor: 'rgba(0, 45, 98, 0.9)',
                titleColor: '#fff',
                bodyColor: '#fff',
                borderColor: 'rgba(0, 45, 98, 0.9)',
                borderWidth: 1,
                padding: 10,
                displayColors: false,
                callbacks: {
                  label: function(context) {
                    return `${context.parsed.y.toLocaleString('fr-FR')} €`;
                  }
                }
              }
            },
            scales: {
              y: {
                beginAtZero: true,
                grid: {
                  color: 'rgba(0, 0, 0, 0.05)',
                  borderColor: 'transparent'
                },
                ticks: {
                  callback: function(value) {
                    return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") + " €";
                  }
                }
              },
              x: {
                grid: {
                  display: false
                }
              }
            }
          }
        });
      }
    }

    return () => {
      if (chartInstance.current) {
        chartInstance.current.destroy();
      }
    };
  }, []);

  return (
    <motion.div 
      className="bg-white rounded-lg shadow-md p-5 h-[400px]"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-lg font-semibold text-gray-800">Évolution des ventes</h2>
        <div className="flex items-center space-x-2">
          <select className="bg-gray-100 border-none rounded-md px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-[#007BFF]">
            <option value="month">Mois</option>
            <option value="quarter">Trimestre</option>
            <option value="year">Année</option>
          </select>
        </div>
      </div>
      <div className="h-[320px] w-full">
        <canvas ref={chartRef} />
      </div>
    </motion.div>
  );
};

export default SalesChart;
