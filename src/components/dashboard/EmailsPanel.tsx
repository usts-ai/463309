import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { EmailTraitement } from '../../data/mockData';
import { FiMail, FiClock, FiCheck } from 'react-icons/fi';

interface EmailsPanelProps {
  emails: EmailTraitement[];
}

const EmailsPanel: React.FC<EmailsPanelProps> = ({ emails }) => {
  const [activeEmail, setActiveEmail] = useState<number>(emails[0].id);

  const getStatusIcon = (statut: string) => {
    switch (statut) {
      case 'À traiter':
        return <FiMail className="h-4 w-4 text-yellow-500" />;
      case 'En cours':
        return <FiClock className="h-4 w-4 text-blue-500" />;
      case 'Traité':
        return <FiCheck className="h-4 w-4 text-green-500" />;
      default:
        return null;
    }
  };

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
    hidden: { opacity: 0, x: -10 },
    visible: { opacity: 1, x: 0 }
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden">
      <div className="p-5 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800">Emails à traiter</h2>
        <p className="text-sm text-gray-500 mt-1">Emails en attente d'analyse par l'IA</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 h-full">
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="p-4 border-r border-gray-200 overflow-y-auto max-h-96 md:col-span-1"
        >
          {emails.map((email) => (
            <motion.div
              key={email.id}
              variants={itemVariants}
              whileHover={{ scale: 1.02 }}
              onClick={() => setActiveEmail(email.id)}
              className={`p-3 mb-2 rounded-lg cursor-pointer transition-colors ${
                activeEmail === email.id ? 'bg-blue-50 border-l-4 border-blue-500' : 'hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium truncate max-w-[150px]">{email.expediteur}</span>
                <div className="flex items-center">
                  {getStatusIcon(email.statut)}
                </div>
              </div>
              <h4 className="text-sm font-medium text-gray-800 truncate">{email.objet}</h4>
              <div className="text-xs text-gray-500 mt-1">{email.dateReception}</div>
            </motion.div>
          ))}
        </motion.div>

        <div className="p-5 md:col-span-2 overflow-y-auto max-h-96">
          {emails.map((email) => (
            email.id === activeEmail && (
              <motion.div
                key={`detail-${email.id}`}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-800">{email.objet}</h3>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    email.statut === 'À traiter' 
                      ? 'bg-yellow-100 text-yellow-800'
                      : email.statut === 'En cours'
                      ? 'bg-blue-100 text-blue-800'
                      : 'bg-green-100 text-green-800'
                  }`}>
                    {email.statut}
                  </span>
                </div>

                <div className="bg-gray-50 p-4 rounded-lg mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center">
                      <div className="h-10 w-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-medium">
                        {email.expediteur.charAt(0).toUpperCase()}
                      </div>
                      <div className="ml-3">
                        <div className="text-sm font-medium">{email.expediteur}</div>
                        <div className="text-xs text-gray-500">{email.dateReception}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-600 mb-2">Contenu de l'email</h4>
                  <div className="bg-white border border-gray-200 rounded-lg p-4 text-sm text-gray-700">
                    <p>{email.contenuExtrait}</p>
                    <p className="mt-2 text-gray-500">...</p>
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm font-medium text-gray-600 mb-2">Analyse de l'IA</h4>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm">
                    <p className="text-blue-700">L'analyse automatique détecte une demande de devis pour des produits ODOO avec les éléments suivants :</p>
                    <ul className="list-disc list-inside mt-2 space-y-1 text-gray-700">
                      <li>Type de produits : Modules ODOO</li>
                      <li>Intérêt pour : CRM, Comptabilité</li>
                      <li>Potentiel de conversion : Moyen à élevé</li>
                      <li>Urgence : {email.id === 2 ? "Élevée" : "Normale"}</li>
                    </ul>
                  </div>
                </div>

                <div className="flex space-x-3">
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors"
                  >
                    Générer un devis
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors"
                  >
                    Ignorer
                  </motion.button>
                </div>
              </motion.div>
            )
          ))}
        </div>
      </div>
    </div>
  );
};

export default EmailsPanel;
