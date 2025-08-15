// Mock data pour CM Web Designer - Portfolio Hôtelier

export const mockProjects = [
  {
    id: 1,
    name: "Hôtel Royal Palace Dakar",
    type: "luxury",
    location: "Dakar, Sénégal",
    image: "https://images.unsplash.com/photo-1590381105924-c72589b9ef3f?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5fGVufDB8fHx8MTc1NTI2NDcyNnww&ixlib=rb-4.1.0&q=85",
    description: "Site web de luxe avec système de réservation intégré et galerie immersive",
    features: ["Réservation en ligne", "Galerie 360°", "Système CRM", "Multilingue (FR/EN/Wolof)"],
    budget: "luxury",
    year: "2024",
    url: "https://royal-palace-dakar.com",
    status: "completed"
  },
  {
    id: 2,
    name: "Resort & Spa Les Cocotiers",
    type: "resort",
    location: "Cap Skirring, Sénégal", 
    image: "https://images.unsplash.com/photo-1702814160779-4a88cfb330c7?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwyfHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5fGVufDB8fHx8MTc1NTI2NDcyNnww&ixlib=rb-4.1.0&q=85",
    description: "Plateforme de réservation avec intégration booking et paiement mobile",
    features: ["Booking Engine", "Mobile Money", "Spa Booking", "Restaurant Menu"],
    budget: "premium",
    year: "2024",
    url: "https://cocotiers-resort.sn",
    status: "completed"
  },
  {
    id: 3,
    name: "Hôtel Teranga Business",
    type: "business",
    location: "Abidjan, Côte d'Ivoire",
    image: "https://images.unsplash.com/photo-1720540244592-b4124532b318?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDF8MHwxfHNlYXJjaHwzfHxsdXh1cnklMjBob3RlbCUyMGxvYmJ5fGVufDB8fHx8MTc1NTI2NDcyNnww&ixlib=rb-4.1.0&q=85",
    description: "Portail corporate avec système de conférences et événements",
    features: ["Event Booking", "Corporate Packages", "Meeting Rooms", "Business Center"],
    budget: "standard",
    year: "2023",
    url: "https://teranga-business.ci",
    status: "completed"
  },
  {
    id: 4,
    name: "Château de Versailles Lodge",
    type: "luxury",
    location: "Versailles, France",
    image: "https://images.pexels.com/photos/161758/governor-s-mansion-montgomery-alabama-grand-staircase-161758.jpeg",
    description: "Site patrimonial avec visites virtuelles et réservations premium",
    features: ["Virtual Tours", "Heritage Stories", "Luxury Suites", "Fine Dining"],
    budget: "luxury",
    year: "2023",
    url: "https://versailles-lodge.fr",
    status: "completed"
  },
  {
    id: 5,
    name: "Boutique Hôtel Kër Thiossane",
    type: "boutique",
    location: "Saint-Louis, Sénégal",
    image: "https://images.unsplash.com/photo-1749829235925-2158ae75902d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwaG90ZWx8ZW58MHx8fHwxNzU1MjY0NzMzfDA&ixlib=rb-4.1.0&q=85",
    description: "Expérience culturelle avec art local et architecture traditionnelle",
    features: ["Cultural Tours", "Art Gallery", "Local Cuisine", "Traditional Music"],
    budget: "standard",
    year: "2024",
    url: "https://ker-thiossane.sn",
    status: "in-progress"
  },
  {
    id: 6,
    name: "Grand Hôtel de l'Europe",
    type: "luxury",
    location: "Paris, France",
    image: "https://images.unsplash.com/photo-1654086317502-531c0d05919b?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwzfHxlbGVnYW50JTIwaG90ZWx8ZW58MHx8fHwxNzU1MjY0NzMzfDA&ixlib=rb-4.1.0&q=85",
    description: "Refonte complète avec système de fidélité et concierge digital",
    features: ["Loyalty Program", "Digital Concierge", "Room Service App", "VIP Services"],
    budget: "luxury",
    year: "2024",
    url: "https://grand-hotel-europe.fr",
    status: "completed"
  }
];

export const mockServices = [
  {
    id: 1,
    title: "Création Site Web Hôtelier",
    description: "Sites web luxueux sur mesure pour hôtels et resorts",
    icon: "Globe",
    features: ["Design responsive", "UX/UI premium", "SEO optimisé", "CMS intégré"],
    price: "À partir de 2 500 000 FCFA"
  },
  {
    id: 2,
    title: "Système de Réservation",
    description: "Moteur de réservation intégré avec paiement sécurisé",
    icon: "Calendar",
    features: ["Booking engine", "Payment gateway", "Channel manager", "Analytics"],
    price: "À partir de 1 800 000 FCFA"
  },
  {
    id: 3,
    title: "Application Mobile",
    description: "Apps natives pour iOS et Android",
    icon: "Smartphone",
    features: ["Check-in mobile", "Room service", "Notifications push", "Programme fidélité"],
    price: "À partir de 3 200 000 FCFA"
  },
  {
    id: 4,
    title: "Marketing Digital",
    description: "Stratégies marketing pour maximiser vos réservations",
    icon: "TrendingUp",
    features: ["SEO hôtelier", "Google Ads", "Social Media", "Email marketing"],
    price: "À partir de 800 000 FCFA/mois"
  },
  {
    id: 5,
    title: "Maintenance & Support",
    description: "Support technique 24/7 et mises à jour régulières",
    icon: "Settings",
    features: ["Support 24/7", "Mises à jour sécurité", "Sauvegardes", "Optimisations"],
    price: "À partir de 200 000 FCFA/mois"
  },
  {
    id: 6,
    title: "Formation & Consulting",
    description: "Formation équipe et conseil stratégique digital",
    icon: "Users",
    features: ["Formation staff", "Stratégie digitale", "Audit technique", "Consulting"],
    price: "À partir de 500 000 FCFA/jour"
  }
];

export const mockTestimonials = [
  {
    id: 1,
    name: "Amadou Diallo",
    position: "Directeur Général",
    company: "Hôtel Royal Palace Dakar",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "CM Web Designer a transformé notre présence digitale. Nos réservations en ligne ont augmenté de 300% depuis le lancement de notre nouveau site."
  },
  {
    id: 2,
    name: "Marie-Claire Dubois",
    position: "Propriétaire",
    company: "Château de Versailles Lodge",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b977?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Une équipe exceptionnelle qui comprend le luxe et l'élégance. Notre site web reflète parfaitement l'essence de notre établissement."
  },
  {
    id: 3,
    name: "Ousmane Ndiaye",
    position: "Directeur Marketing",
    company: "Resort & Spa Les Cocotiers",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
    rating: 5,
    text: "Le système de réservation intégré avec Mobile Money a révolutionné notre activité. CM Web Designer comprend parfaitement le marché africain."
  }
];

export const mockStats = [
  { label: "Hôtels Accompagnés", value: "50+", icon: "Building" },
  { label: "Pays Couverts", value: "8", icon: "Globe" },
  { label: "Années d'Expérience", value: "7", icon: "Calendar" },
  { label: "Taux de Satisfaction", value: "98%", icon: "Star" }
];

export const mockTeam = [
  {
    id: 1,
    name: "Alamine Ndiaye",
    position: "Directeur Commercial & Fondateur",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face",
    bio: "Expert en stratégie digitale hôtelière avec 10 ans d'expérience dans le secteur du luxe.",
    skills: ["Stratégie Digitale", "Management", "Développement Commercial", "Consulting"]
  },
  {
    id: 2,
    name: "Cheikhou Touré",
    position: "Développeur Web Senior & Co-fondateur",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=300&h=300&fit=crop&crop=face",
    bio: "Développeur full-stack spécialisé dans les solutions hôtelières innovantes et scalables.",
    skills: ["React/Node.js", "Systèmes PMS", "Mobile Apps", "Architecture Cloud"]
  }
];