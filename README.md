# 🚗 SameWay - Covoiturage Universitaire

Un système de covoiturage moderne conçu pour faciliter les trajets entre étudiants. **SameWay** connecte les utilisateurs qui voyagent vers les mêmes destinations, créant une communauté de partage de trajets éco-responsable et économique.

## 🎯 Objectifs

- **Simplicité** : Une plateforme intuitive pour trouver et partager des trajets
- **Sécurité** : Système d'authentification robuste et vérification des utilisateurs
- **Communauté** : Connecter les étudiants et favoriser l'entraide
- **Durabilité** : Réduire les émissions de carbone en partageant les trajets

## 🛠️ Stack Technologique

### Frontend
- **React 19** - Interface utilisateur moderne et réactive
- **Vite** - Bundler ultra-rapide pour le développement
- **Tailwind CSS + DaisyUI** - Styling et composants UI
- **React Router 7** - Navigation entre les pages
- **Lucide React** - Icônes élégantes
- **Axios** - Requêtes HTTP
- **React Phone Number Input** - Validation des numéros de téléphone
- **Motion** - Animations fluides

### Backend
- **Node.js + Express** - Serveur API performant
- **MongoDB + Mongoose** - Base de données NoSQL
- **Socket.io** - Comunicación en temps réel
- **JWT** - Authentification sécurisée
- **Bcryptjs** - Hashage sécurisé des mots de passe
- **Multer** - Gestion des uploads de fichiers
- **CORS** - Gestion des requêtes cross-origin

## 📋 Prérequis

- **Node.js** (v16 ou supérieur)
- **npm** ou **yarn**
- **MongoDB** (local ou cloud)

## 🚀 Installation et Démarrage

### 1. Cloner le repository
```bash
git clone https://github.com/nicostar-lab/sameway.git
cd sameway
```

### 2. Installation Frontend
```bash
npm install
npm run dev
```
L'application frontend sera disponible sur `http://localhost:5173`

### 3. Installation Backend
```bash
cd backend
npm install
npm run dev
```
Le serveur backend sera disponible sur `http://localhost:3000` (ou le port configuré)

## 📁 Structure du Projet

```
sameway/
├── src/                    # Frontend React
│   ├── components/        # Composants réutilisables
│   ├── pages/             # Pages principales
│   ├── App.jsx
│   └── main.jsx
├── backend/               # Backend Node.js/Express
│   ├── src/
│   │   ├── models/        # Modèles Mongoose
│   │   ├── routes/        # Routes API
│   │   ├── controllers/   # Logique métier
│   │   └── server.js      # Point d'entrée
│   └── package.json
├── public/                # Assets publics
└── package.json
```

## 🔧 Scripts Disponibles

### Frontend
- `npm run dev` - Démarrer le serveur de développement Vite
- `npm run build` - Construire pour la production
- `npm run lint` - Vérifier la qualité du code avec ESLint
- `npm run preview` - Prévisualiser la build de production

### Backend
- `npm start` - Démarrer le serveur en production
- `npm run dev` - Démarrer avec nodemon (rechargement automatique)
- `npm test` - Exécuter les tests

## 🔐 Configuration Environnement

Créez un fichier `.env` dans le dossier `backend/` :

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/sameway
JWT_SECRET=votre_clé_secrète_jwt
CORS_ORIGIN=http://localhost:5173
NODE_ENV=development
```

## 📚 Fonctionnalités Principales

- ✅ Authentification et gestion des utilisateurs
- ✅ Création et gestion des trajets
- ✅ Recherche de trajets par destination
- ✅ Système de réservation
- ✅ Chat en temps réel avec Socket.io
- ✅ Profils utilisateur
- ✅ Système d'avis et de notation

## 🤝 Contribution

Les contributions sont bienvenues ! Pour contribuer :

1. Fork le repository
2. Créer une branche pour votre feature (`git checkout -b feature/AmazingFeature`)
3. Commit vos changements (`git commit -m 'Add some AmazingFeature'`)
4. Push vers la branche (`git push origin feature/AmazingFeature`)
5. Ouvrir une Pull Request

## 📝 Licence

Ce projet est sous licence MIT. Voir le fichier `LICENSE` pour plus de détails.

## 👥 Auteur

- **nicostar-lab** - Créateur et mainteneur

## 📞 Support et Contact

Pour toute question ou suggestion, n'hésitez pas à ouvrir une [issue](https://github.com/nicostar-lab/sameway/issues).

---

**Dernière mise à jour** : 2026-04-05