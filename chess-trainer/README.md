# ♞ Chess Trainer

Une application web pour améliorer votre jeu d'échecs avec l'IA, l'analyse de parties Chess.com et l'entraînement.

## 🎯 Fonctionnalités

- **📊 Revue de Parties** : Analysez vos parties Chess.com avec des commentaires IA sur chaque coup
- **⚔️ Entraînement** : Jouez contre des bots de difficultés variées avec feedback
- **🧩 Puzzles** : Résolvez des énigmes tactiques pour améliorer votre vision
- **🤖 Coach IA** : Posez des questions sur vos mouvements et recevez des explications détaillées

## 📱 Responsive

L'application est entièrement responsive et fonctionne sur :
- Desktop
- Tablette
- Mobile

## 🚀 Installation

### Prérequis

- Node.js 16+
- npm ou yarn
- Clé API Claude (d'Anthropic)

### Configuration

1. **Cloner le projet**
```bash
cd chess-trainer
```

2. **Installer les dépendances**
```bash
npm install
```

3. **Configurer les variables d'environnement**
```bash
cp .env.example .env
# Éditer .env et ajouter votre ANTHROPIC_API_KEY
```

4. **Lancer le développement**
```bash
npm run dev
```

Cela lance à la fois :
- **Frontend** sur http://localhost:3000
- **Backend** sur http://localhost:3001

## 📚 Structure du Projet

```
chess-trainer/
├── apps/
│   ├── frontend/
│   │   ├── src/
│   │   │   ├── pages/
│   │   │   │   ├── Home.tsx
│   │   │   │   ├── GameReview.tsx
│   │   │   │   ├── Training.tsx
│   │   │   │   └── Puzzles.tsx
│   │   │   ├── components/
│   │   │   │   ├── Navbar.tsx
│   │   │   │   ├── ChessBoard.tsx
│   │   │   │   └── MoveAnalysis.tsx
│   │   │   └── App.tsx
│   │   └── package.json
│   └── backend/
│       ├── src/
│       │   ├── routes/
│       │   │   ├── chesscom.ts
│       │   │   ├── analysis.ts
│       │   │   └── training.ts
│       │   └── index.ts
│       └── package.json
└── package.json
```

## 🔗 API Chess.com

L'application utilise l'API publique de Chess.com pour accéder à :
- Historique des parties
- Statistiques du joueur
- Informations détaillées des games

## 🤖 Intégration Claude

L'IA Claude analyse vos mouvements et :
- Explique chaque coup joué
- Fournit des conseils pédagogiques
- Répond à vos questions sur la stratégie et la tactique

## 🛠️ Technologie

**Frontend:**
- React 18
- TypeScript
- Vite
- chess.js (logique échecs)
- CSS3 (responsive design)

**Backend:**
- Express
- TypeScript
- Chess.com API
- Claude API (Anthropic)
- chess.js

## 📖 Utilisation

### 1. Connexion
Entrez votre username Chess.com et connectez-vous

### 2. Revue de Parties
- Sélectionnez une partie dans la liste
- Naviguez coup par coup
- Lisez l'analyse IA
- Posez des questions au Coach

### 3. Entraînement
- Choisissez la difficulté (Débutant, Intermédiaire, Avancé)
- Jouez contre un bot
- Recevez du feedback sur vos mouvements

### 4. Puzzles
- Filtrez par difficulté
- Résolvez des énigmes tactiques
- Améliorez votre vision tactique

## 📝 Prochaines Étapes

- [ ] Stockfish.js pour analyse plus profonde
- [ ] Enregistrement des séances d'entraînement
- [ ] Statistiques personnelles
- [ ] Leçons guidées
- [ ] Connexion OAuth Chess.com
- [ ] Mode offline
- [ ] Partage des analyses

## 📄 Licence

MIT

## 👨‍💻 Auteur

Créé avec ❤️ pour les passionnés d'échecs
