export interface Devis {
  id: number;
  client: string;
  email: string;
  produits: Produit[];
  dateCreation: string;
  statut: 'En attente' | 'Traité' | 'Envoyé';
  montantTotal: number;
}

export interface Produit {
  id: number;
  nom: string;
  description: string;
  prix: number;
  quantite: number;
}

export interface StatistiquesMensuelles {
  mois: string;
  devisGeneres: number;
  devisConvertis: number;
}

export interface EmailTraitement {
  id: number;
  expediteur: string;
  objet: string;
  dateReception: string;
  statut: 'À traiter' | 'En cours' | 'Traité';
  contenuExtrait: string;
}

// Données mockées pour les devis récents
export const devisRecents: Devis[] = [
  {
    id: 1,
    client: "Entreprise Martin SARL",
    email: "contact@martin-sarl.fr",
    produits: [
      { id: 1, nom: "Module CRM Premium", description: "Licence annuelle", prix: 1200, quantite: 1 },
      { id: 2, nom: "Support technique", description: "20 heures", prix: 80, quantite: 20 }
    ],
    dateCreation: "2025-08-25",
    statut: "Envoyé",
    montantTotal: 2800
  },
  {
    id: 2,
    client: "Dubois Consulting",
    email: "info@dubois-consulting.com",
    produits: [
      { id: 3, nom: "Module Comptabilité", description: "Licence annuelle", prix: 950, quantite: 1 },
      { id: 4, nom: "Formation", description: "Session de 2 jours", prix: 1500, quantite: 1 }
    ],
    dateCreation: "2025-08-24",
    statut: "En attente",
    montantTotal: 2450
  },
  {
    id: 3,
    client: "Tech Solutions",
    email: "achats@tech-solutions.fr",
    produits: [
      { id: 5, nom: "Module Ventes", description: "Licence annuelle", prix: 850, quantite: 3 },
      { id: 6, nom: "Personnalisation", description: "Développement spécifique", prix: 3000, quantite: 1 }
    ],
    dateCreation: "2025-08-23",
    statut: "Traité",
    montantTotal: 5550
  },
  {
    id: 4,
    client: "Agence Digitale Plus",
    email: "contact@digitale-plus.fr",
    produits: [
      { id: 7, nom: "Module E-commerce", description: "Licence annuelle", prix: 1400, quantite: 1 },
      { id: 8, nom: "Intégration API", description: "Forfait", prix: 2200, quantite: 1 }
    ],
    dateCreation: "2025-08-22",
    statut: "En attente",
    montantTotal: 3600
  },
  {
    id: 5,
    client: "Société Bernard",
    email: "achats@societe-bernard.com",
    produits: [
      { id: 9, nom: "Module RH", description: "Licence annuelle", prix: 1100, quantite: 1 },
      { id: 10, nom: "Migration données", description: "Forfait", prix: 1800, quantite: 1 }
    ],
    dateCreation: "2025-08-21",
    statut: "Envoyé",
    montantTotal: 2900
  }
];

// Statistiques des devis sur 6 mois
export const statistiquesMensuelles: StatistiquesMensuelles[] = [
  { mois: "Mars", devisGeneres: 42, devisConvertis: 18 },
  { mois: "Avril", devisGeneres: 48, devisConvertis: 22 },
  { mois: "Mai", devisGeneres: 53, devisConvertis: 25 },
  { mois: "Juin", devisGeneres: 61, devisConvertis: 30 },
  { mois: "Juillet", devisGeneres: 65, devisConvertis: 32 },
  { mois: "Août", devisGeneres: 72, devisConvertis: 38 }
];

// Emails récents à traiter
export const emailsRecents: EmailTraitement[] = [
  {
    id: 1,
    expediteur: "jean.dupont@example.com",
    objet: "Demande de devis pour modules ODOO",
    dateReception: "2025-08-26 08:15",
    statut: "À traiter",
    contenuExtrait: "Bonjour, nous souhaiterions acquérir 3 licences du module CRM et 1 module comptabilité..."
  },
  {
    id: 2,
    expediteur: "marie.laurent@entreprise.fr",
    objet: "Besoin urgent de devis pour formation",
    dateReception: "2025-08-25 16:42",
    statut: "En cours",
    contenuExtrait: "Urgent : Nous avons besoin d'un devis pour une formation ODOO de 5 jours pour 8 personnes..."
  },
  {
    id: 3,
    expediteur: "contact@tech-innov.com",
    objet: "Demande de tarification modules e-commerce",
    dateReception: "2025-08-25 11:23",
    statut: "Traité",
    contenuExtrait: "Suite à notre conversation téléphonique, pourriez-vous nous fournir un devis pour le module e-commerce..."
  },
  {
    id: 4,
    expediteur: "achats@grandedistribution.fr",
    objet: "Devis pour intégration ODOO",
    dateReception: "2025-08-24 15:07",
    statut: "À traiter",
    contenuExtrait: "Nous recherchons un prestataire pour l'intégration d'ODOO avec notre système existant..."
  },
  {
    id: 5,
    expediteur: "direction@pme-locale.fr",
    objet: "Renseignement tarifs ODOO",
    dateReception: "2025-08-24 09:35",
    statut: "En cours",
    contenuExtrait: "Bonjour, pouvez-vous me renseigner sur vos tarifs pour une installation complète d'ODOO..."
  }
];

// Distribution par type de produit demandé
export const distributionProduits = [
  { name: 'CRM', value: 35 },
  { name: 'Comptabilité', value: 25 },
  { name: 'Ventes', value: 20 },
  { name: 'Inventaire', value: 12 },
  { name: 'RH', value: 8 }
];

// Taux de conversion par mois
export const tauxConversionMensuel = [
  { mois: "Mars", taux: 42.8 },
  { mois: "Avril", taux: 45.8 },
  { mois: "Mai", taux: 47.2 },
  { mois: "Juin", taux: 49.1 },
  { mois: "Juillet", taux: 49.2 },
  { mois: "Août", taux: 52.8 }
];
