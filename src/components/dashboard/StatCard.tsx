import React from 'react';
import { motion } from 'framer-motion';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  color: string;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon, trend, color }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
      className={`bg-white rounded-lg shadow-md overflow-hidden border-l-4 ${color}`}
    >
      <div className="p-5">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-sm font-medium text-gray-500">{title}</h3>
            <div className="mt-1 text-3xl font-semibold text-gray-800">{value}</div>
            {trend && (
              <div className="mt-2 flex items-center">
                <span
                  className={`text-sm font-medium ${
                    trend.isPositive ? 'text-green-500' : 'text-red-500'
                  }`}
                >
                  {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}%
                </span>
                <span className="ml-1.5 text-xs text-gray-500">vs. mois dernier</span>
              </div>
            )}
          </div>
          <div className={`h-12 w-12 rounded-full flex items-center justify-center ${color.replace('border', 'bg').replace('-400', '-100')}`}>
            <span className={color.replace('border', 'text').replace('-400', '-600')}>{icon}</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
