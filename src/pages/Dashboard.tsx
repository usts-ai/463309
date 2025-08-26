import React from 'react';
import { motion } from 'framer-motion';
import { FiFileText, FiMail, FiBarChart2, FiCheck, FiPercent } from 'react-icons/fi';
import DashboardLayout from '../components/layout/DashboardLayout';
import StatCard from '../components/dashboard/StatCard';
import DevisTable from '../components/dashboard/DevisTable';
import EmailsPanel from '../components/dashboard/EmailsPanel';
import StatisticsCharts from '../components/dashboard/StatisticsCharts';
import Footer from '../components/layout/Footer';
import { devisRecents, emailsRecents } from '../data/mockData';

const Dashboard: React.FC = () => {
  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        when: "beforeChildren",
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mb-6"
        >
          <motion.h1 variants={itemVariants} className="text-2xl font-bold text-gray-900 mb-2">
            Tableau de bord - Devis Automatique ODOO
          </motion.h1>
          <motion.p variants={itemVariants} className="text-gray-600">
            Bienvenue sur votre interface de gestion des devis automatisés par IA
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <StatCard
            title="Devis générés ce mois"
            value="72"
            icon={<FiFileText size={24} />}
            trend={{ value: 10.8, isPositive: true }}
            color="border-blue-400"
          />
          <StatCard
            title="Emails en attente"
            value="14"
            icon={<FiMail size={24} />}
            trend={{ value: 5.4, isPositive: false }}
            color="border-yellow-400"
          />
          <StatCard
            title="Taux de conversion"
            value="52.8%"
            icon={<FiPercent size={24} />}
            trend={{ value: 3.6, isPositive: true }}
            color="border-green-400"
          />
          <StatCard
            title="Devis envoyés"
            value="38"
            icon={<FiCheck size={24} />}
            trend={{ value: 18.7, isPositive: true }}
            color="border-purple-400"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <StatisticsCharts />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="lg:col-span-2"
          >
            <DevisTable devis={devisRecents} />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.5 }}
            className="lg:col-span-1"
          >
            {/* Widget d'intelligence artificielle */}
            <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-lg shadow-md overflow-hidden text-white mb-6">
              <div className="p-5 border-b border-blue-500 border-opacity-50">
                <h2 className="text-lg font-semibold">Assistant IA</h2>
                <p className="text-sm text-blue-100 mt-1">Votre assistant intelligent</p>
              </div>
              <div className="p-5">
                <div className="flex items-start mb-4">
                  <div className="h-10 w-10 rounded-full bg-blue-500 bg-opacity-25 flex items-center justify-center mr-3 mt-1">
                    <span className="text-xl">🤖</span>
                  </div>
                  <div>
                    <p className="text-sm bg-blue-700 bg-opacity-50 rounded-lg rounded-tl-none p-3 mb-2">
                      Bonjour ! J'analyse vos emails et génère automatiquement des devis adaptés.
                    </p>
                    <p className="text-sm bg-blue-700 bg-opacity-50 rounded-lg rounded-tl-none p-3">
                      Je viens de traiter 3 nouveaux emails. Souhaitez-vous que je génère les devis correspondants ?
                    </p>
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full p-2.5 bg-white text-blue-600 rounded-lg text-sm font-medium hover:bg-opacity-90"
                  >
                    Générer les devis automatiquement
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full p-2.5 bg-blue-500 bg-opacity-25 text-white border border-blue-400 border-opacity-25 rounded-lg text-sm font-medium hover:bg-opacity-30"
                  >
                    Analyser les emails manuellement
                  </motion.button>
                </div>
              </div>
            </div>

            {/* Widget pour la performance */}
            <div className="bg-white rounded-lg shadow-md overflow-hidden mb-6">
              <div className="p-5 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-800">Performance IA</h2>
                <p className="text-sm text-gray-500 mt-1">Précision de l'analyse</p>
              </div>
              <div className="p-5">
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">Extraction de produits</span>
                    <span className="text-sm font-semibold text-gray-900">96%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: '96%' }}></div>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">Calcul des prix</span>
                    <span className="text-sm font-semibold text-gray-900">94%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-green-500 rounded-full" style={{ width: '94%' }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm font-medium text-gray-700">Classification des demandes</span>
                    <span className="text-sm font-semibold text-gray-900">88%</span>
                  </div>
                  <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 rounded-full" style={{ width: '88%' }}></div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
        >
          <EmailsPanel emails={emailsRecents} />
        </motion.div>
      </div>
      <div className="mt-10">
        <Footer />
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;
