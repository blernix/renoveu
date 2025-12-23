# Renoveu - Site Web

Site web de Renoveu, entreprise de dépannage et réparation d'électroménager à domicile.

## Stack Technique

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Export**: Statique (SSG)

## Structure du Projet

```
renoveu/
├── public/               # Assets statiques
│   └── logo.png         # Logo Renoveu
├── src/
│   ├── app/
│   │   ├── layout.tsx   # Layout principal avec SEO
│   │   ├── page.tsx     # Page de maintenance
│   │   └── globals.css  # Styles globaux
│   ├── components/
│   │   └── ui/          # Composants UI réutilisables (à venir)
│   └── lib/
│       └── utils.ts     # Utilitaires (cn helper)
├── next.config.ts       # Configuration Next.js (export statique)
├── tailwind.config.ts   # Configuration Tailwind (couleurs Renoveu)
└── tsconfig.json        # Configuration TypeScript
```

## Palette de Couleurs

- **Vert Sauge**: `#7B9382` (couleur principale)
- **Orange**: `#E89944` (couleur secondaire)
- **Gris Anthracite**: `#2D3436` (texte)
- **Blanc cassé**: `#FAF9F6` (fond)

## Installation

1. **Cloner le projet** (si depuis un repo) ou naviguer dans le dossier :
   ```bash
   cd renoveu
   ```

2. **Installer les dépendances** :
   ```bash
   npm install
   ```

3. **Lancer le serveur de développement** :
   ```bash
   npm run dev
   ```

4. **Ouvrir le navigateur** :
   ```
   http://localhost:3000
   ```

## Build et Export Statique

### Build local

Pour générer le site statique :

```bash
npm run build
```

Le site sera généré dans le dossier `out/`. Ce dossier contient tous les fichiers HTML, CSS, JS et assets nécessaires.

### Tester le build localement

Pour tester le build statique localement :

```bash
npx serve out
```

Puis ouvrir `http://localhost:3000`

## Déploiement

Le site est configuré pour un export statique (`output: 'export'` dans `next.config.ts`). Vous pouvez le déployer sur n'importe quelle plateforme supportant le hosting de fichiers statiques.

### Option 1 : Vercel (recommandé)

1. **Installer Vercel CLI** :
   ```bash
   npm i -g vercel
   ```

2. **Déployer** :
   ```bash
   vercel
   ```

3. **Configurer le domaine** :
   - Dans le dashboard Vercel, ajouter `renoveu.fr` comme domaine custom
   - Configurer les DNS selon les instructions Vercel

### Option 2 : Netlify

1. **Installer Netlify CLI** :
   ```bash
   npm i -g netlify-cli
   ```

2. **Déployer** :
   ```bash
   npm run build
   netlify deploy --prod --dir=out
   ```

3. **Configurer le domaine** :
   - Dans le dashboard Netlify, ajouter `renoveu.fr` comme domaine custom

### Option 3 : GitHub Pages

1. **Ajouter au `.github/workflows/deploy.yml`** :
   ```yaml
   name: Deploy to GitHub Pages

   on:
     push:
       branches: [main]

   jobs:
     build-and-deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: actions/checkout@v3
         - uses: actions/setup-node@v3
           with:
             node-version: '20'
         - run: npm ci
         - run: npm run build
         - uses: peaceiris/actions-gh-pages@v3
           with:
             github_token: ${{ secrets.GITHUB_TOKEN }}
             publish_dir: ./out
   ```

2. **Activer GitHub Pages** dans les settings du repo (branche `gh-pages`)

### Option 4 : Hébergement traditionnel (OVH, O2Switch, etc.)

1. **Générer le build** :
   ```bash
   npm run build
   ```

2. **Uploader le contenu du dossier `out/`** via FTP/SFTP vers le dossier public de votre hébergement (généralement `public_html/` ou `www/`)

3. **Configurer le domaine** dans votre panneau d'hébergement

## Configuration DNS pour renoveu.fr

Une fois votre hébergement choisi, configurez vos DNS :

**Pour Vercel/Netlify** :
- Type A : `185.199.108.153` (exemple Vercel)
- Type CNAME : `www` → `cname.vercel-dns.com`

**Pour hébergement traditionnel** :
- Type A : IP de votre serveur
- Type CNAME : `www` → `renoveu.fr`

## Évolution du Site

### Pages à créer

La structure est prête pour ajouter facilement :

- `/services` - Liste des services détaillés
- `/tarifs` - Grille tarifaire
- `/contact` - Formulaire de contact
- `/mentions-legales` - Mentions légales
- `/politique-confidentialite` - RGPD
- `/blog` - Articles et conseils

### Créer une nouvelle page

1. Créer un dossier dans `src/app/` :
   ```bash
   mkdir src/app/services
   ```

2. Créer `page.tsx` :
   ```tsx
   export default function ServicesPage() {
     return <div>Nos services</div>
   }
   ```

3. Rebuild :
   ```bash
   npm run build
   ```

### Ajouter des composants UI

Placez vos composants réutilisables dans `src/components/ui/` :

```tsx
// src/components/ui/button.tsx
export function Button({ children }: { children: React.ReactNode }) {
  return <button className="btn-primary">{children}</button>
}
```

## Fonctionnalités Actuelles

- ✅ Page de maintenance attractive
- ✅ Design responsive (mobile-first)
- ✅ SEO optimisé (metadata, Open Graph, Twitter Cards)
- ✅ Formulaire de pré-inscription (email)
- ✅ Animations subtiles (fade-in, slide-up)
- ✅ Palette de couleurs Renoveu
- ✅ Export statique

## À Faire

- [ ] Connecter le formulaire d'inscription à une API/base de données
- [ ] Ajouter un vrai favicon (actuellement placeholder)
- [ ] Créer les pages : Services, Tarifs, Contact, Mentions Légales
- [ ] Intégrer Google Analytics
- [ ] Ajouter un système de devis en ligne
- [ ] Créer un espace de réservation

## Support

Pour toute question technique, consultez la documentation :
- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs)

## Licence

© 2025 Renoveu. Tous droits réservés.
