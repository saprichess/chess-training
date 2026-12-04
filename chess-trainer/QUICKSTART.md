# 🚀 Démarrage Rapide

## Installation en 5 minutes

### 1️⃣ Préparer l'environnement

```bash
# Se placer dans le répertoire
cd chess-trainer

# Créer le fichier .env
cp apps/backend/.env.example apps/backend/.env

# Éditer le fichier .env et ajouter votre clé API Anthropic
# ANTHROPIC_API_KEY=sk-ant-...
```

### 2️⃣ Installer les dépendances

```bash
# Installer au niveau root
npm install

# Les workspaces vont installer frontend et backend
```

### 3️⃣ Lancer l'application

```bash
npm run dev
```

### 4️⃣ Accéder à l'app

Ouvrez votre navigateur :
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:3001

## 📱 Utilisation

1. **Entrez votre username Chess.com**
2. **Explorez vos parties** - Sélectionnez une partie pour l'analyser
3. **Entraînez-vous** - Choisissez la difficulté et jouez
4. **Résolvez des puzzles** - Améliorez votre tactique
5. **Posez des questions** - Chat avec le Coach IA

## 🔑 Obtenir une clé API Claude

1. Allez sur https://console.anthropic.com/
2. Créez un compte ou connectez-vous
3. Allez dans "API Keys"
4. Créez une nouvelle clé
5. Copiez-la dans votre `.env`

## 📚 Architecture

**Frontend (React)**
- Réactif et mobile-friendly
- Affichage de l'échiquier
- Interface intuitive

**Backend (Express)**
- API Chess.com
- Analyse des mouvements
- Intégration Claude IA

## ✨ Fonctionnalités principales

| Fonction | Description |
|----------|-------------|
| **Review** | Analysez vos parties avec l'IA |
| **Training** | Entraînement contre différentes difficultés |
| **Puzzles** | Énigmes tactiques progressives |
| **Coach IA** | Posez des questions sur les mouvements |

## 🐛 Dépannage

**Erreur "Cannot find module"**
```bash
# Supprimer node_modules et réinstaller
rm -rf node_modules apps/*/node_modules
npm install
```

**Erreur Chess.com API**
- Vérifiez votre username Chess.com
- L'API est publique, pas besoin de clé

**Erreur Claude API**
- Vérifiez votre clé `ANTHROPIC_API_KEY`
- La clé commence par `sk-ant-`

## 📱 Responsive

L'app fonctionne sur :
- ✅ Desktop
- ✅ Tablet
- ✅ Mobile

## 🎓 Prochaines étapes

Après le lancement :
1. Testez l'intégration Chess.com
2. Vérifiez que l'IA répond aux questions
3. Explorez les puzzles
4. Jouez une partie d'entraînement

Bon entraînement ! ♞
