# TC Vincennes — Site web club de tennis piloté par IA

MVP d'un site web pour club de tennis en Île-de-France. Stack : Next.js 14 (App Router) · TypeScript · Tailwind CSS · Claude API · Stockage JSON · Vercel.

## Lancement rapide

### 1. Prérequis

- Node.js 18+
- Clé API Anthropic (pour la génération IA)

### 2. Variables d'environnement

Créez `.env.local` à la racine :

```env
ANTHROPIC_API_KEY=sk-ant-...
ADMIN_EMAIL=admin@tcvincennes.fr
ADMIN_PASSWORD=changeme123
SESSION_SECRET=une-chaine-aleatoire-longue-32-chars
```

### 3. Installation & seed

```bash
npm install
npm run seed      # Génère les données de démo dans /data
npm run dev       # Lance le serveur sur http://localhost:3000
```

## Structure du projet

```
app/
  (public)/           ← Site public (SSR)
    page.tsx          ← Accueil : hero, événements, dernière actu
    actualites/       ← Liste paginée des actualités
    evenements/       ← Liste des événements à venir
    contact/          ← Formulaire de contact
  admin/              ← Dashboard dirigeant (protégé par cookie)
    page.tsx          ← KPIs
    actualites/       ← CRUD news + génération IA
    evenements/       ← CRUD événements
    parametres/       ← Paramètres du club
    login/            ← Page de connexion
  api/
    generate-news/    ← POST → génère une actualité via Claude API
    contact/          ← POST → sauvegarde une demande de contact
    news/             ← POST / DELETE → gestion des actualités
    events/           ← POST / PUT / DELETE → gestion des événements
    club/             ← PUT → mise à jour des paramètres
    auth/login/       ← POST → connexion admin
    auth/logout/      ← POST → déconnexion
data/                 ← Fichiers JSON (base de données)
  club.json
  news.json
  events.json
  contacts.json
lib/
  db.ts               ← Helpers lecture/écriture JSON + types
  claude.ts           ← Wrapper Claude API
  session.ts          ← Configuration iron-session
scripts/
  seed.ts             ← Script d'initialisation des données de démo
```

## Authentification admin

- Route : `/admin/login`
- Credentials définis dans `.env.local` (`ADMIN_EMAIL` / `ADMIN_PASSWORD`)
- Session gérée par cookie httpOnly signé via [iron-session](https://github.com/vvo/iron-session)
- Middleware Next.js protège toutes les routes `/admin/*`

## Génération de contenu IA

Dans `/admin/actualites`, le bouton **"Générer avec l'IA"** appelle Claude API (modèle `claude-sonnet-4-20250514`) pour créer une actualité contextuelle. Le dirigeant peut éditer le texte avant de publier.

## Déploiement Vercel

```bash
# 1. Installer Vercel CLI
npm i -g vercel

# 2. Déployer
vercel

# 3. Ajouter les variables d'environnement dans le dashboard Vercel :
#    ANTHROPIC_API_KEY, ADMIN_EMAIL, ADMIN_PASSWORD, SESSION_SECRET
```

**Important** : le stockage JSON local (`/data`) **ne persiste pas** sur Vercel (filesystem éphémère). Pour la production, remplacer les helpers `lib/db.ts` par une vraie base de données (ex: Vercel KV, Neon, PlanetScale).

## Scripts disponibles

| Commande | Description |
|----------|-------------|
| `npm run dev` | Serveur de développement |
| `npm run build` | Build de production |
| `npm run start` | Serveur de production |
| `npm run seed` | Initialise les données de démo |
