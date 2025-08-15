# 📋 Contrats API - CM Web Designer Portfolio

## 🏗️ Architecture du Système

### Pages Frontend (Multi-pages)
1. **Home** (`/`) - Accueil avec hero et résumé
2. **À Propos** (`/about`) - Équipe et valeurs détaillées
3. **Services** (`/services`) - Services détaillés avec pricing
4. **Portfolio** (`/portfolio`) - Liste des projets avec filtres
5. **Projet Détail** (`/project/:id`) - Page dédiée par hôtel
6. **Témoignages** (`/testimonials`) - Témoignages complets
7. **Contact** (`/contact`) - Formulaire de contact
8. **Login** (`/login`) - Authentification
9. **Admin Dashboard** (`/admin`) - Gestion du portfolio
10. **Admin Projects** (`/admin/projects`) - CRUD projets
11. **Admin Testimonials** (`/admin/testimonials`) - CRUD témoignages

### Système d'Authentification
- **JWT Token** pour l'authentification
- **Rôles** : Admin, User
- **Protected Routes** pour l'administration

## 📊 Base de Données MongoDB

### Collection: `users`
```javascript
{
  _id: ObjectId,
  username: String,
  email: String,
  password: String (hashed),
  role: String, // 'admin', 'user'
  createdAt: Date,
  updatedAt: Date
}
```

### Collection: `projects`
```javascript
{
  _id: ObjectId,
  name: String,
  type: String, // 'luxury', 'business', 'resort', 'boutique'
  location: String,
  image: String, // URL de l'image
  images: [String], // Galerie d'images
  description: String,
  fullDescription: String, // Description détaillée
  features: [String],
  technologies: [String], // Technologies utilisées
  budget: String, // 'luxury', 'premium', 'standard'
  price: Number, // Prix en FCFA
  year: String,
  url: String, // URL du site web
  status: String, // 'completed', 'in-progress', 'planned'
  client: {
    name: String,
    position: String,
    company: String
  },
  results: {
    reservationIncrease: Number, // % d'augmentation
    trafficIncrease: Number,
    conversionRate: Number
  },
  createdAt: Date,
  updatedAt: Date,
  isVisible: Boolean
}
```

### Collection: `testimonials`
```javascript
{
  _id: ObjectId,
  name: String,
  position: String,
  company: String,
  avatar: String,
  rating: Number,
  text: String,
  projectId: ObjectId, // Référence au projet
  isVisible: Boolean,
  createdAt: Date,
  updatedAt: Date
}
```

### Collection: `services`
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  fullDescription: String,
  icon: String,
  features: [String],
  price: String,
  duration: String, // Durée du projet
  process: [String], // Étapes du processus
  technologies: [String],
  isActive: Boolean,
  order: Number
}
```

### Collection: `contacts`
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  phone: String,
  company: String,
  message: String,
  status: String, // 'new', 'contacted', 'closed'
  createdAt: Date
}
```

## 🔌 API Endpoints

### 🔐 Authentification
- `POST /api/auth/register` - Inscription
- `POST /api/auth/login` - Connexion
- `POST /api/auth/logout` - Déconnexion
- `GET /api/auth/me` - Profil utilisateur
- `PUT /api/auth/profile` - Mettre à jour profil

### 🏨 Projets/Hôtels
- `GET /api/projects` - Liste des projets (publique)
- `GET /api/projects/:id` - Détail projet (publique)
- `POST /api/projects` - Créer projet (admin)
- `PUT /api/projects/:id` - Modifier projet (admin)
- `DELETE /api/projects/:id` - Supprimer projet (admin)
- `PUT /api/projects/:id/visibility` - Changer visibilité (admin)
- `GET /api/projects/stats` - Statistiques (admin)

### 💬 Témoignages
- `GET /api/testimonials` - Liste témoignages (publique)
- `POST /api/testimonials` - Créer témoignage (admin)
- `PUT /api/testimonials/:id` - Modifier témoignage (admin)
- `DELETE /api/testimonials/:id` - Supprimer témoignage (admin)

### 🎯 Services
- `GET /api/services` - Liste services (publique)
- `GET /api/services/:id` - Détail service (publique)
- `POST /api/services` - Créer service (admin)
- `PUT /api/services/:id` - Modifier service (admin)
- `DELETE /api/services/:id` - Supprimer service (admin)

### 📧 Contact
- `POST /api/contact` - Envoyer message contact
- `GET /api/contact` - Liste messages (admin)
- `PUT /api/contact/:id/status` - Changer statut message (admin)

### 📊 Dashboard Admin
- `GET /api/admin/stats` - Statistiques générales
- `GET /api/admin/recent-activity` - Activité récente

## 🎨 Pages Frontend Détaillées

### Page Accueil (`/`)
- Hero section avec CTA
- Services résumé (3 principaux)
- Portfolio featured (3 meilleurs projets)
- Témoignages sélectionnés (2-3)
- Stats et accomplissements

### Page Services (`/services`)
- Liste complète des services
- Détail de chaque service avec processus
- Comparaison des forfaits
- FAQ
- Formulaire de devis

### Page Portfolio (`/portfolio`)
- Grille de tous les projets
- Filtres par type, année, budget
- Recherche par nom/lieu
- Pagination
- Vue grille/liste

### Page Projet Détail (`/project/:id`)
- Galerie d'images complète
- Description détaillée du projet
- Technologies utilisées
- Résultats obtenus
- Témoignage client lié
- Projets similaires

### Page Admin Dashboard (`/admin`)
- Vue d'ensemble des statistiques
- Projets récents
- Messages de contact
- Actions rapides

### Page Admin Projets (`/admin/projects`)
- Table de tous les projets
- Formulaire d'ajout/modification
- Upload d'images
- Gestion de la visibilité
- Filtres et recherche

## 🔄 Intégration Frontend/Backend

### État Global (Context)
```javascript
// AuthContext
- user: User | null
- isAuthenticated: boolean
- login(email, password)
- logout()
- register(userData)

// ProjectContext
- projects: Project[]
- currentProject: Project | null
- loadProjects()
- createProject(projectData)
- updateProject(id, projectData)
- deleteProject(id)
```

### Services API (Frontend)
```javascript
// api/auth.js
export const authAPI = {
  login: (credentials) => axios.post('/api/auth/login', credentials),
  register: (userData) => axios.post('/api/auth/register', userData),
  getProfile: () => axios.get('/api/auth/me'),
  logout: () => axios.post('/api/auth/logout')
}

// api/projects.js
export const projectsAPI = {
  getAll: (filters) => axios.get('/api/projects', { params: filters }),
  getById: (id) => axios.get(`/api/projects/${id}`),
  create: (data) => axios.post('/api/projects', data),
  update: (id, data) => axios.put(`/api/projects/${id}`, data),
  delete: (id) => axios.delete(`/api/projects/${id}`)
}
```

## 🛡️ Sécurité & Validation

### Validation Backend
- **Joi** pour validation des données
- **bcrypt** pour hachage des mots de passe
- **JWT** pour l'authentification
- **Rate limiting** sur les APIs
- **CORS** configuré correctement

### Validation Frontend
- **React Hook Form** avec **Zod**
- Validation temps réel des formulaires
- Messages d'erreur utilisateur-friendly
- Protection des routes admin

## 📱 Fonctionnalités Admin

### Dashboard Administrateur
1. **Gestion des projets**
   - Ajouter/modifier/supprimer des hôtels
   - Upload d'images multiples
   - Gestion de la visibilité
   - Tri et recherche

2. **Gestion des témoignages**
   - Lier témoignages aux projets
   - Modération du contenu
   - Gestion des avatars

3. **Gestion des contacts**
   - Visualiser les demandes
   - Marquer comme traité
   - Répondre aux clients

4. **Statistiques**
   - Vues des projets
   - Messages de contact
   - Conversion des devis

## 🚀 Déploiement

### Variables d'environnement requises
```
# Backend
MONGO_URL=mongodb://localhost:27017/cmwebdesigner
JWT_SECRET=your-jwt-secret
NODE_ENV=development
PORT=8001

# Frontend
REACT_APP_BACKEND_URL=http://localhost:8001
```

## 📋 Prochaines étapes d'implémentation

1. **Backend** : Modèles MongoDB + APIs d'authentification
2. **Backend** : APIs CRUD pour projets, témoignages, services
3. **Frontend** : Refactoring en pages séparées avec React Router
4. **Frontend** : Système d'authentification avec Context
5. **Frontend** : Pages d'administration complètes
6. **Integration** : Connecter frontend aux APIs backend
7. **Test** : Tests fonctionnels complets