import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Devis } from '../../data/mockData';
import { FiDownload, FiEye, FiMail } from 'react-icons/fi';

interface DevisTableProps {
  devis: Devis[];
}

const DevisTable: React.FC<DevisTableProps> = ({ devis }) => {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);

  const getStatusColor = (statut: string) => {
    switch (statut) {
      case 'En attente':
        return 'bg-yellow-100 text-yellow-800';
      case 'Traité':
        return 'bg-green-100 text-green-800';
      case 'Envoyé':
        return 'bg-blue-100 text-blue-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const tableVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-5 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800">Devis récents</h2>
        <p className="text-sm text-gray-500 mt-1">Liste des derniers devis générés automatiquement</p>
      </div>
      
      <div className="overflow-x-auto">
        <motion.table 
          variants={tableVariants}
          initial="hidden"
          animate="show"
          className="min-w-full divide-y divide-gray-200"
        >
          <thead className="bg-gray-50">
            <tr>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Client
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Date
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Montant
              </th>
              <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Statut
              </th>
              <th scope="col" className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {devis.map((devis, index) => (
              <motion.tr 
                key={devis.id}
                variants={rowVariants}
                onMouseEnter={() => setHoveredRow(devis.id)}
                onMouseLeave={() => setHoveredRow(null)}
                className={`${hoveredRow === devis.id ? 'bg-blue-50' : ''} transition-colors duration-150`}
              >
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                      {devis.client.charAt(0)}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">{devis.client}</div>
                      <div className="text-sm text-gray-500">{devis.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-900">{devis.dateCreation}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{devis.montantTotal.toLocaleString('fr-FR')} €</div>
                  <div className="text-xs text-gray-500">{devis.produits.length} produits</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(devis.statut)}`}>
                    {devis.statut}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <div className="flex space-x-2 justify-end">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-blue-600 hover:text-blue-800 p-1 rounded-full hover:bg-blue-50"
                    >
                      <FiEye className="h-4 w-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-green-600 hover:text-green-800 p-1 rounded-full hover:bg-green-50"
                    >
                      <FiMail className="h-4 w-4" />
                    </motion.button>
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      className="text-gray-600 hover:text-gray-800 p-1 rounded-full hover:bg-gray-50"
                    >
                      <FiDownload className="h-4 w-4" />
                    </motion.button>
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </motion.table>
      </div>
      
      <div className="bg-gray-50 px-5 py-3 border-t border-gray-200 flex justify-between items-center">
        <span className="text-sm text-gray-700">Affichage de <span className="font-medium">5</span> sur <span className="font-medium">42</span> devis</span>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="px-4 py-2 text-sm font-medium text-blue-600 hover:bg-blue-50 rounded"
        >
          Voir tous les devis
        </motion.button>
      </div>
    </div>
  );
};

export default DevisTable;
