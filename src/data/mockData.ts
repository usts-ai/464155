// Données mockées pour notre CRM de vente de produits électroniques
export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  stock: number;
  supplier: string;
  image: string;
}

export interface Customer {
  id: number;
  name: string;
  company: string;
  email: string;
  phone: string;
  lastOrder: string;
  totalSpent: number;
  status: 'actif' | 'inactif' | 'prospect';
}

export interface Order {
  id: number;
  customerId: number;
  customerName: string;
  date: string;
  products: { productId: number; quantity: number; price: number }[];
  status: 'en attente' | 'expédiée' | 'livrée' | 'annulée';
  total: number;
}

export interface SalesData {
  month: string;
  ventes: number;
}

export interface CategoryData {
  category: string;
  value: number;
  color: string;
}

export const products: Product[] = [
  {
    id: 1,
    name: "Écran Ultra HD 32\"",
    category: "Écrans",
    price: 349.99,
    stock: 15,
    supplier: "TechVision",
    image: "https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  },
  {
    id: 2,
    name: "Ordinateur Portable ProBook X5",
    category: "Ordinateurs",
    price: 1299.99,
    stock: 8,
    supplier: "InnoTech",
    image: "https://images.pexels.com/photos/7974/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  },
  {
    id: 3,
    name: "Smartphone Galaxy Nova",
    category: "Téléphones",
    price: 899.99,
    stock: 23,
    supplier: "MobiCorp",
    image: "https://images.pexels.com/photos/1092644/pexels-photo-1092644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  },
  {
    id: 4,
    name: "Tablette EliteTab Pro",
    category: "Tablettes",
    price: 499.99,
    stock: 12,
    supplier: "TabTech",
    image: "https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  },
  {
    id: 5,
    name: "Casque Audio Bluetooth Supreme",
    category: "Audio",
    price: 249.99,
    stock: 30,
    supplier: "SoundMaster",
    image: "https://images.pexels.com/photos/3394666/pexels-photo-3394666.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
  }
];

export const customers: Customer[] = [
  {
    id: 1,
    name: "Sophie Martin",
    company: "Tech Solutions SARL",
    email: "sophie.martin@techsolutions.fr",
    phone: "06 12 34 56 78",
    lastOrder: "2025-08-15",
    totalSpent: 4350.75,
    status: "actif"
  },
  {
    id: 2,
    name: "Thomas Durand",
    company: "Innovelec SA",
    email: "thomas.durand@innovelec.com",
    phone: "07 65 43 21 90",
    lastOrder: "2025-07-28",
    totalSpent: 8920.50,
    status: "actif"
  },
  {
    id: 3,
    name: "Marie Lefevre",
    company: "Digishop",
    email: "m.lefevre@digishop.fr",
    phone: "06 98 76 54 32",
    lastOrder: "2025-08-02",
    totalSpent: 2780.25,
    status: "inactif"
  },
  {
    id: 4,
    name: "Antoine Dubois",
    company: "MicroPlus",
    email: "a.dubois@microplus.com",
    phone: "06 45 67 89 12",
    lastOrder: "2025-09-01",
    totalSpent: 5670.90,
    status: "actif"
  },
  {
    id: 5,
    name: "Claire Bernard",
    company: "Électronique Express",
    email: "claire@electronique-express.fr",
    phone: "07 12 34 56 78",
    lastOrder: "2025-06-15",
    totalSpent: 1200.45,
    status: "prospect"
  }
];

export const orders: Order[] = [
  {
    id: 101,
    customerId: 1,
    customerName: "Sophie Martin",
    date: "2025-08-15",
    products: [
      { productId: 1, quantity: 2, price: 349.99 },
      { productId: 5, quantity: 1, price: 249.99 }
    ],
    status: "livrée",
    total: 949.97
  },
  {
    id: 102,
    customerId: 2,
    customerName: "Thomas Durand",
    date: "2025-07-28",
    products: [
      { productId: 2, quantity: 3, price: 1299.99 },
      { productId: 4, quantity: 2, price: 499.99 }
    ],
    status: "livrée",
    total: 4899.95
  },
  {
    id: 103,
    customerId: 3,
    customerName: "Marie Lefevre",
    date: "2025-08-02",
    products: [
      { productId: 3, quantity: 1, price: 899.99 }
    ],
    status: "en attente",
    total: 899.99
  },
  {
    id: 104,
    customerId: 4,
    customerName: "Antoine Dubois",
    date: "2025-09-01",
    products: [
      { productId: 2, quantity: 1, price: 1299.99 },
      { productId: 5, quantity: 2, price: 249.99 }
    ],
    status: "expédiée",
    total: 1799.97
  },
  {
    id: 105,
    customerId: 1,
    customerName: "Sophie Martin",
    date: "2025-08-25",
    products: [
      { productId: 4, quantity: 1, price: 499.99 }
    ],
    status: "en attente",
    total: 499.99
  }
];

export const salesData: SalesData[] = [
  { month: "Jan", ventes: 35400 },
  { month: "Fév", ventes: 42800 },
  { month: "Mar", ventes: 38900 },
  { month: "Avr", ventes: 45600 },
  { month: "Mai", ventes: 51200 },
  { month: "Juin", ventes: 49800 },
  { month: "Juil", ventes: 58700 },
  { month: "Août", ventes: 62100 },
  { month: "Sep", ventes: 64500 }
];

export const categoryData: CategoryData[] = [
  { category: "Écrans", value: 28, color: "#007BFF" },
  { category: "Ordinateurs", value: 32, color: "#40E0D0" },
  { category: "Téléphones", value: 25, color: "#7B1FA2" },
  { category: "Tablettes", value: 10, color: "#92FE9D" },
  { category: "Audio", value: 5, color: "#00C9FF" }
];

export const recentActivities = [
  {
    id: 1,
    type: "nouvelle_commande",
    message: "Nouvelle commande #104 de Antoine Dubois",
    time: "Il y a 20 minutes"
  },
  {
    id: 2,
    type: "nouveau_client",
    message: "Nouveau client enregistré : Électronique Express",
    time: "Il y a 2 heures"
  },
  {
    id: 3,
    type: "rupture_stock",
    message: "Alerte stock faible : Ordinateur Portable ProBook X5",
    time: "Il y a 3 heures"
  },
  {
    id: 4,
    type: "relance",
    message: "Relance automatique envoyée à Marie Lefevre",
    time: "Il y a 5 heures"
  }
];

export const notifications = [
  {
    id: 1,
    message: "5 nouvelles commandes à traiter",
    type: "info"
  },
  {
    id: 2,
    message: "Stock faible pour 3 produits",
    type: "warning"
  },
  {
    id: 3,
    message: "Réunion d'équipe à 14h00",
    type: "reminder"
  }
];
