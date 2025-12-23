# Guide de Démarrage Rapide Renoveu

## Démarrage immédiat

```bash
# Installer les dépendances (déjà fait)
npm install

# Lancer le serveur de développement
npm run dev
```

Ouvrir [http://localhost:3000](http://localhost:3000)

## Commandes utiles

```bash
# Développement
npm run dev              # Lancer le serveur de développement
npm run lint             # Vérifier les erreurs ESLint
npm run type-check       # Vérifier les erreurs TypeScript

# Production
npm run build            # Générer le build statique dans /out
npm run preview          # Build + prévisualiser en local avec serve
npm run clean            # Nettoyer les dossiers de cache

# Export
npm run export           # Alias pour npm run build
```

## Structure rapide

```
renoveu/
├── src/
│   ├── app/
│   │   ├── layout.tsx       # Layout principal + SEO
│   │   ├── page.tsx         # Page de maintenance
│   │   └── globals.css      # Styles globaux
│   ├── components/ui/       # Composants réutilisables
│   └── lib/
│       └── utils.ts         # Fonction cn() pour Tailwind
├── public/
│   ├── logo.png            # Logo Renoveu
│   ├── robots.txt          # SEO
│   └── sitemap.xml         # SEO
└── out/                    # Build statique (après npm run build)
```

## Prochaines étapes

### 1. Tester le site

```bash
npm run dev
```

Vérifiez que :
- Le logo s'affiche correctement
- Le formulaire fonctionne
- Le design est responsive (DevTools → Toggle device toolbar)

### 2. Créer les favicons

Le site référence des favicons qui n'existent pas encore :

**Option rapide** : Utiliser [favicon.io](https://favicon.io/favicon-converter/)
1. Uploader `public/logo.png`
2. Télécharger le pack
3. Placer dans `public/`

Fichiers nécessaires :
- `favicon.ico`
- `apple-touch-icon.png` (180x180)

### 3. Personnaliser le contenu

**Textes** : Modifier dans `src/app/page.tsx`
- Titre principal (ligne 31)
- Sous-titre (ligne 38)
- Points "Pourquoi Renoveu ?" (ligne 78)

**Couleurs** : Modifier dans `tailwind.config.ts`
- Vert sauge : `#7B9382`
- Orange : `#E89944`
- Gris anthracite : `#2D3436`

**SEO** : Modifier dans `src/app/layout.tsx`
- Title (ligne 4)
- Description (ligne 5)
- Keywords (ligne 6)

### 4. Connecter le formulaire

Actuellement le formulaire simule l'envoi. Pour le connecter :

**Option A : Mailchimp/Convertkit**
Créer une route API dans `src/app/api/subscribe/route.ts`

**Option B : Google Sheets**
Utiliser [Sheet.best](https://sheet.best/) ou [Sheety](https://sheety.co/)

**Option C : Airtable**
Créer une base et utiliser leur API

Voir `DEPLOYMENT.md` pour plus de détails.

### 5. Build et déploiement

```bash
# Générer le site statique
npm run build

# Tester localement
npm run preview
```

Le site est dans `out/` et prêt à être déployé sur :
- **Vercel** (recommandé) : `vercel`
- **Netlify** : `netlify deploy --prod --dir=out`
- **Hébergement traditionnel** : Upload `out/` via FTP

Voir `DEPLOYMENT.md` pour les instructions détaillées.

## Fichiers importants

| Fichier | Description |
|---------|-------------|
| `src/app/page.tsx` | Page de maintenance (contenu principal) |
| `src/app/layout.tsx` | Layout + SEO metadata |
| `tailwind.config.ts` | Configuration Tailwind (couleurs, animations) |
| `next.config.ts` | Configuration Next.js (export statique) |
| `public/` | Assets statiques (logo, favicon, etc.) |
| `out/` | Build statique (généré par `npm run build`) |

## Ajouter une nouvelle page

```bash
# Créer le dossier
mkdir src/app/services

# Créer la page
touch src/app/services/page.tsx
```

```tsx
// src/app/services/page.tsx
export default function ServicesPage() {
  return (
    <main className="min-h-screen container mx-auto px-4 py-12">
      <h1 className="section-title">Nos Services</h1>
      <p>Liste des services...</p>
    </main>
  );
}
```

```bash
# Rebuild
npm run build
```

La page sera disponible sur `/services`

## Palette de couleurs

```css
/* Vert Sauge (principal) */
bg-sage          /* #7B9382 */
text-sage
hover:bg-sage-600

/* Orange (secondaire) */
bg-orange        /* #E89944 */
text-orange
hover:bg-orange-600

/* Gris Anthracite (texte) */
bg-anthracite    /* #2D3436 */
text-anthracite
text-anthracite-600

/* Blanc cassé (fond) */
bg-off-white     /* #FAF9F6 */
```

## Classes utiles

```tsx
// Boutons
className="btn-primary"      // Bouton vert sauge
className="btn-secondary"    // Bouton orange

// Inputs
className="input-field"      // Champ de formulaire styled

// Cartes
className="card"             // Carte avec ombre et hover

// Titres de section
className="section-title"    // h2 styled
className="section-subtitle" // sous-titre styled

// Animations
className="animate-fade-in"  // Fade in 1s
className="animate-slide-up" // Slide up 0.8s
className="animate-delay-200" // Délai 200ms
```

## Problèmes courants

### Le logo ne s'affiche pas

Vérifier que `public/logo.png` existe :
```bash
ls -la public/logo.png
```

### Erreur lors du build

```bash
# Nettoyer et rebuilder
npm run clean
npm install
npm run build
```

### Problème de TypeScript

```bash
# Vérifier les erreurs
npm run type-check
```

### Le formulaire ne fonctionne pas

C'est normal, il simule l'envoi. Voir "Connecter le formulaire" ci-dessus.

## Ressources

- **Documentation** : Voir `README.md`
- **Déploiement** : Voir `DEPLOYMENT.md`
- **Next.js** : [nextjs.org/docs](https://nextjs.org/docs)
- **Tailwind** : [tailwindcss.com/docs](https://tailwindcss.com/docs)

---

**Besoin d'aide ?** Consultez les fichiers `README.md` et `DEPLOYMENT.md` pour plus de détails.
