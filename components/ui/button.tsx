// Composant Button standardisé et réutilisable basé sur shadcn/ui
// Ce composant sert de fondation pour tous les boutons de l'application
// Il garantit une cohérence visuelle et comportementale dans toute l'interface

import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

// Définition des variantes de style avec class-variance-authority (CVA)
// CVA permet de créer un système de design cohérent avec des variantes prédéfinies
// Pensez à ceci comme à une garde-robe professionnelle où chaque tenue a un usage spécifique
const buttonVariants = cva(
  // Classes de base appliquées à tous les boutons
  // Ces styles créent l'apparence et le comportement fondamentaux
  "inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium " +
  "ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 " +
  "focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none " +
  "disabled:opacity-50",
  {
    // Définition des variantes - comme choisir entre costume, tenue décontractée, uniforme
    variants: {
      // Variantes de style (couleur et apparence)
      variant: {
        // Bouton principal - utilisé pour les actions primaires importantes
        default: "bg-primary text-primary-foreground hover:bg-primary/90",

        // Bouton destructeur - pour les actions dangereuses (suppression, etc.)
        destructive: "bg-destructive text-destructive-foreground hover:bg-destructive/90",

        // Bouton contour - pour les actions secondaires
        outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",

        // Bouton secondaire - pour les actions de support
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",

        // Bouton fantôme - pour les actions discrètes
        ghost: "hover:bg-accent hover:text-accent-foreground",

        // Bouton lien - apparence de lien mais comportement de bouton
        link: "text-primary underline-offset-4 hover:underline",

        // Variantes spécifiques au contexte gabonais
        gabon: "bg-gabon-green text-black hover:bg-gabon-green/90",
        success: "bg-green-600 text-white hover:bg-green-700",
        warning: "bg-orange-500 text-white hover:bg-orange-600",
      },

      // Variantes de taille - adaptation aux différents contextes d'usage
      size: {
        default: "h-10 px-4 py-2",
        sm: "h-9 rounded-md px-3",      // Pour les interfaces compactes
        lg: "h-11 rounded-md px-8",     // Pour les boutons d'action principaux
        icon: "h-10 w-10",             // Pour les boutons avec icône seulement

        // Tailles spéciales pour l'usage mobile (important au Gabon)
        mobile: "h-12 px-6 text-base", // Plus grand pour faciliter le tap sur mobile
        touch: "h-14 px-8 text-lg",    // Extra-large pour les conditions d'usage difficiles
      },
    },
    // Valeurs par défaut quand aucune variante n'est spécifiée
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

// Interface TypeScript pour les props du composant
// Cette interface garantit la sécurité des types et l'auto-complétion
export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  // Prop spéciale pour utiliser ce composant comme conteneur (pattern asChild)
  asChild?: boolean

  // Props optionnelles pour améliorer l'accessibilité
  loading?: boolean      // État de chargement avec spinner automatique
  loadingText?: string   // Texte à afficher pendant le chargement

  // Props pour analytics et tracking (utile pour les statistiques municipales)
  trackingId?: string    // Identifiant pour tracker l'usage des boutons
}

// Composant Button principal
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      loadingText,
      trackingId,
      children,
      disabled,
      onClick,
      ...props
    },
    ref
  ) => {
    // Composant de base - soit un bouton HTML soit un Slot pour pattern asChild
    const Comp = asChild ? Slot : "button"

    // Gestion du clic avec analytics optionnel
    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      // Analytics - tracking de l'usage des boutons (optionnel)
      if (trackingId && !loading && !disabled) {
        // Ici vous pouvez ajouter votre logique de tracking
        console.log(`Button clicked: ${trackingId}`)
      }

      // Appel du handler onClick original si pas en état de chargement
      if (onClick && !loading && !disabled) {
        onClick(event)
      }
    }

    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        disabled={disabled || loading}
        onClick={handleClick}
        {...props}
      >
        {loading ? (
          // Affichage du state de chargement avec spinner
          <div className="flex items-center space-x-2">
            {/* Spinner animé - indication visuelle d'activité */}
            <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
            {loadingText && <span>{loadingText}</span>}
          </div>
        ) : (
          children
        )}
      </Comp>
    )
  }
)

// Nom d'affichage pour les outils de débogage React
Button.displayName = "Button"

// Export des types et du composant pour réutilisation
export { Button, buttonVariants }


// Exemple d'usage dans les commentaires pour documentation
/*
Exemples d'utilisation du composant Button:

1. Bouton standard:
   <Button>Cliquer ici</Button>

2. Bouton avec variante gabonaise:
   <Button variant="gabon" size="mobile">Signaler une épave</Button>

3. Bouton avec état de chargement:
   <Button loading={isSubmitting} loadingText="Envoi en cours...">
     Envoyer le signalement
   </Button>

4. Bouton destructeur:
   <Button variant="destructive" onClick={handleDelete}>
     Supprimer
   </Button>

5. Bouton optimisé pour mobile:
   <Button size="touch" variant="gabon">
     Action importante
   </Button>
*/