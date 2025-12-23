# Composants UI

Ce dossier contient les composants UI réutilisables pour le site Renoveu.

## Structure recommandée

```
ui/
├── button.tsx       # Boutons (primary, secondary, etc.)
├── card.tsx         # Cartes de contenu
├── input.tsx        # Champs de formulaire
├── modal.tsx        # Modales/dialogues
└── README.md        # Ce fichier
```

## Exemple de composant Button

```tsx
// src/components/ui/button.tsx
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "font-semibold rounded-lg transition-all duration-300 shadow-md hover:shadow-lg",
          {
            "btn-primary": variant === "primary",
            "btn-secondary": variant === "secondary",
            "border-2 border-sage text-sage hover:bg-sage hover:text-white": variant === "outline",
            "py-2 px-4 text-sm": size === "sm",
            "py-3 px-6 text-base": size === "md",
            "py-4 px-8 text-lg": size === "lg",
          },
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
```

## Exemple d'utilisation

```tsx
import { Button } from "@/components/ui/button";

export default function Page() {
  return (
    <div>
      <Button variant="primary" size="lg">
        Demander un devis
      </Button>

      <Button variant="secondary">
        Nos services
      </Button>

      <Button variant="outline" size="sm">
        En savoir plus
      </Button>
    </div>
  );
}
```

## Guidelines

- Utilisez toujours le helper `cn()` de `@/lib/utils` pour merge les classes
- Exportez les types pour une meilleure TypeScript experience
- Utilisez `forwardRef` pour les composants qui acceptent des refs
- Gardez les composants simples et composables
- Documentez les props importantes

## Composants à créer

Suggestions de composants utiles pour Renoveu :

- **ServiceCard** : Carte pour afficher un service
- **TestimonialCard** : Carte pour les témoignages clients
- **PriceCard** : Carte tarifaire
- **ContactForm** : Formulaire de contact réutilisable
- **Section** : Wrapper de section avec padding/margin cohérents
- **Container** : Container responsive avec max-width
