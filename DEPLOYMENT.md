# Guide de Déploiement Renoveu

## Prérequis avant déploiement

### 1. Créer les favicons

Le site référence des favicons dans `layout.tsx` qui n'existent pas encore. Vous avez plusieurs options :

#### Option A : Utiliser un générateur en ligne (recommandé)

1. Aller sur [favicon.io](https://favicon.io/favicon-converter/) ou [realfavicongenerator.net](https://realfavicongenerator.net/)
2. Uploader `public/logo.png`
3. Télécharger le pack généré
4. Placer les fichiers dans `public/` :
   - `favicon.ico`
   - `apple-touch-icon.png`
   - `favicon-16x16.png`
   - `favicon-32x32.png`

#### Option B : Utiliser ImageMagick (si installé)

```bash
# Créer favicon.ico
convert public/logo.png -resize 32x32 public/favicon.ico

# Créer apple-touch-icon
convert public/logo.png -resize 180x180 public/apple-touch-icon.png
```

#### Option C : Temporairement désactiver les favicons

Commentez les lignes dans `src/app/layout.tsx:62-66` :

```tsx
// icons: {
//   icon: "/favicon.ico",
//   shortcut: "/favicon.ico",
//   apple: "/apple-touch-icon.png",
// },
```

### 2. Connecter le formulaire d'inscription

Actuellement, le formulaire simule l'envoi. Pour le connecter à une vraie API :

#### Option A : Utiliser un service tiers

**Mailchimp** :
```tsx
const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const response = await fetch('/api/subscribe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    });

    if (response.ok) {
      setSubmitted(true);
    }
  } catch (error) {
    console.error('Error:', error);
  } finally {
    setIsSubmitting(false);
  }
};
```

**Convertkit, Sendinblue, etc.** : Similaire, créez une route API `/api/subscribe`

#### Option B : Sauvegarder dans une Google Sheet

1. Créer une Google Sheet
2. Utiliser [Sheet.best](https://sheet.best/) ou [Sheety](https://sheety.co/)
3. Remplacer l'URL dans la fonction de submit

#### Option C : Utiliser Airtable

1. Créer une base Airtable
2. Utiliser leur API
3. Sauvegarder directement depuis le formulaire

### 3. Configuration SEO finale

Avant le déploiement, vérifiez :

- [ ] Les URLs dans `layout.tsx` pointent vers `renoveu.fr`
- [ ] Les images Open Graph sont optimisées
- [ ] Les descriptions sont à jour
- [ ] Le sitemap est généré (voir ci-dessous)

## Génération du Sitemap

Créer `public/sitemap.xml` :

```xml
<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url>
    <loc>https://renoveu.fr/</loc>
    <lastmod>2025-12-23</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
  </url>
</urlset>
```

## Créer robots.txt

Créer `public/robots.txt` :

```
User-agent: *
Allow: /

Sitemap: https://renoveu.fr/sitemap.xml
```

## Déploiement sur Vercel (recommandé)

### Première fois

1. **Créer un compte** sur [vercel.com](https://vercel.com)

2. **Installer Vercel CLI** :
   ```bash
   npm i -g vercel
   ```

3. **Se connecter** :
   ```bash
   vercel login
   ```

4. **Déployer** :
   ```bash
   vercel
   ```

5. **Configurer le domaine** :
   - Dans le dashboard Vercel → Settings → Domains
   - Ajouter `renoveu.fr` et `www.renoveu.fr`
   - Configurer les DNS selon les instructions

### DNS pour Vercel

Chez votre registrar (OVH, Gandi, etc.) :

```
Type A     | Name: @   | Value: 76.76.21.21
Type CNAME | Name: www | Value: cname.vercel-dns.com
```

### Déploiements futurs

```bash
vercel --prod
```

## Déploiement sur Netlify

1. **Créer un compte** sur [netlify.com](https://netlify.com)

2. **Installer Netlify CLI** :
   ```bash
   npm i -g netlify-cli
   ```

3. **Build et deploy** :
   ```bash
   npm run build
   netlify deploy --prod --dir=out
   ```

4. **Configurer le domaine** dans le dashboard Netlify

### DNS pour Netlify

```
Type A     | Name: @   | Value: 75.2.60.5
Type CNAME | Name: www | Value: <votre-site>.netlify.app
```

## Déploiement sur hébergement traditionnel

### OVH, O2Switch, Ionos, etc.

1. **Build** :
   ```bash
   npm run build
   ```

2. **Upload via FTP** :
   - Connectez-vous à votre FTP (FileZilla, Cyberduck, etc.)
   - Uploader **tout le contenu** du dossier `out/` vers `public_html/` ou `www/`

3. **Vérifier** :
   - Visiter `https://renoveu.fr`
   - Vérifier que le logo s'affiche
   - Tester le formulaire
   - Vérifier sur mobile

## Vérifications post-déploiement

### Checklist SEO

- [ ] Tester sur [PageSpeed Insights](https://pagespeed.web.dev/)
- [ ] Vérifier les Open Graph tags avec [OpenGraph.xyz](https://www.opengraph.xyz/)
- [ ] Tester les rich snippets avec [Schema Markup Validator](https://validator.schema.org/)
- [ ] Soumettre le sitemap à [Google Search Console](https://search.google.com/search-console)

### Checklist Performance

- [ ] Score Lighthouse > 90
- [ ] Images optimisées (< 500kb)
- [ ] Temps de chargement < 3s
- [ ] Mobile-friendly (Google Mobile-Friendly Test)

### Checklist Fonctionnel

- [ ] Formulaire fonctionne
- [ ] Logo s'affiche correctement
- [ ] Favicons apparaissent
- [ ] Responsive sur mobile/tablette/desktop
- [ ] Liens du footer fonctionnent (même s'ils pointent vers des pages à venir)

## Monitoring et Analytics

### Ajouter Google Analytics

1. Créer une propriété GA4 sur [analytics.google.com](https://analytics.google.com)

2. Installer le package :
   ```bash
   npm install @next/third-parties
   ```

3. Ajouter dans `src/app/layout.tsx` :
   ```tsx
   import { GoogleAnalytics } from '@next/third-parties/google'

   export default function RootLayout({ children }) {
     return (
       <html lang="fr">
         <body>
           {children}
           <GoogleAnalytics gaId="G-XXXXXXXXXX" />
         </body>
       </html>
     )
   }
   ```

### Ajouter Plausible Analytics (alternative privacy-friendly)

1. Créer un compte sur [plausible.io](https://plausible.io)

2. Ajouter dans `src/app/layout.tsx` (dans `<head>`) :
   ```tsx
   <script defer data-domain="renoveu.fr" src="https://plausible.io/js/script.js"></script>
   ```

## Mises à jour futures

### Ajouter une nouvelle page

1. **Créer le dossier** :
   ```bash
   mkdir src/app/services
   ```

2. **Créer page.tsx** :
   ```tsx
   export default function ServicesPage() {
     return (
       <main className="min-h-screen">
         <h1>Nos Services</h1>
       </main>
     )
   }
   ```

3. **Rebuild et redéployer** :
   ```bash
   npm run build
   vercel --prod
   ```

### Connecter à un CMS (futur)

Pour gérer le contenu facilement :
- **Contentful** : CMS headless
- **Sanity** : CMS flexible
- **Strapi** : CMS open-source

## Support

- **Next.js** : [nextjs.org/docs](https://nextjs.org/docs)
- **Vercel** : [vercel.com/docs](https://vercel.com/docs)
- **Netlify** : [docs.netlify.com](https://docs.netlify.com)

---

**Bon déploiement ! 🚀**
