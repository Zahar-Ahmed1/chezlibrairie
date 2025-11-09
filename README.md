# ChezLibrairie - Site de Fournitures Scolaires et Bureautiques

Une application web moderne et fluide pour un site de librairie spécialisé dans les fournitures scolaires, bureautiques et consommables. Le site propose une interface élégante avec des animations sophistiquées et une expérience utilisateur optimisée.

## 🚀 Technologies Utilisées

- **Angular 18** - Framework frontend moderne
- **TailwindCSS** - Framework CSS utilitaire pour un design rapide et cohérent
- **GSAP** - Bibliothèque d'animations avancées (ScrollTrigger)
- **TypeScript** - Langage de programmation pour un code robuste et typé
- **PostCSS** - Outil de transformation CSS

## 🎨 Design

### Palette de Couleurs
- **Bleu principal** : #2563eb
- **Vert secondaire** : #84cc16
- **Gris clair** : #f9fafb
- **Texte** : #1f2937
- **Accent jaune** : #facc15

### Police
- **Poppins** - Police moderne et arrondie pour une lecture optimale

### Effets Visuels
- **Glass morphism** - Effets de transparence floutée
- **Dégradés animés** - Textes et arrière-plans avec transitions fluides
- **Ombres dynamiques** - Profondeur et hiérarchie visuelle
- **Animations au défilement** - Éléments qui apparaissent progressivement

## 🧩 Structure

### Pages Principales
- **Accueil** - Page d'accueil avec hero, catégories et produits phares
- **Produits** - Catalogue complet avec filtres, recherche et tri
- **Catégories** - Navigation par catégories de produits
- **À propos** - Informations sur l'entreprise
- **Contact** - Formulaire de contact et coordonnées

### Composants Réutilisables
- **Navbar** - Navigation fixe avec logo, menu et panier
- **Hero** - Section d'accueil avec titre principal et boutons d'action
- **Categories** - Cartes de catégories avec animations hover
- **Products** - Grille de produits avec animations
- **Footer** - Informations de contact et liens

### Modèles de Données
- **Product** - Modèle complet pour les produits avec propriétés détaillées
- **Category** - Modèle pour les catégories de produits

### Services
- **ProductService** - Service de gestion des produits avec méthodes de filtrage et recherche

### Animations GSAP
- **Hero** : Fade-in + slide depuis le bas
- **Cartes catégories** : Effet hover (zoom et ombre)
- **Produits** : Fade + scale-in au scroll
- **Navbar** : Changement de fond au scroll
- **Éléments décoratifs** : Formes animées en arrière-plan

## 🚀 Installation et Lancement

1. **Cloner le projet**
   ```bash
   git clone <url-du-repo>
   cd chez-librairie
   ```

2. **Installer les dépendances**
   ```bash
   npm install
   ```

3. **Lancer l'application**
   ```bash
   npm start
   ```

4. **Ouvrir dans le navigateur**
   ```
   http://localhost:4200
   ```

## 📱 Responsive Design

Le site est entièrement responsive et s'adapte à :
- **Mobile** (< 768px)
- **Tablette** (768px - 1024px)
- **Desktop** (> 1024px)

## 🎯 Fonctionnalités

### Interface Utilisateur
- ✅ Design moderne et fluide avec animations sophistiquées
- ✅ Navigation responsive avec menu adaptatif
- ✅ Cartes de catégories interactives avec effets hover
- ✅ Grille de produits animée avec apparence progressive
- ✅ Footer informatif avec liens et coordonnées
- ✅ Palette de couleurs cohérente et harmonieuse
- ✅ Typographie optimisée avec police Poppins

### Page Produits (Nouveau)
- ✅ Catalogue complet avec grille responsive
- ✅ Système de recherche en temps réel
- ✅ Filtres par catégories avec boutons interactifs
- ✅ Tri des produits (nom, prix croissant/décroissant, note)
- ✅ Cartes produits détaillées avec images, prix, stock
- ✅ Indicateurs de stock (en stock/rupture)
- ✅ Badges produits (nouveau, best-seller, promotion)
- ✅ Animations au défilement et au survol
- ✅ État de chargement avec spinner animé
- ✅ Message "aucun produit trouvé" avec icône

### Animations et Effets
- ✅ Animations GSAP avec ScrollTrigger
- ✅ Effets de glass morphism sur les boutons
- ✅ Dégradés animés sur les textes
- ✅ Transitions fluides au survol
- ✅ Éléments décoratifs animés en arrière-plan
- ✅ Apparition progressive des éléments

### Modèles et Services
- ✅ Modèles TypeScript pour Product et Category
- ✅ Service ProductService avec méthodes de gestion
- ✅ Données produits complètes avec propriétés détaillées
- ✅ Système de filtrage et recherche optimisé

## 🔧 Scripts Disponibles

- `npm start` - Lance le serveur de développement
- `npm run build` - Compile l'application pour la production
- `npm run test` - Lance les tests unitaires
- `npm run lint` - Vérifie le code avec ESLint

## 📁 Structure du Projet

```
src/
├── app/
│   ├── components/          # Composants réutilisables
│   │   ├── navbar/         # Navigation principale
│   │   ├── hero/           # Section hero
│   │   ├── categories/     # Cartes de catégories
│   │   ├── products/       # Grille de produits
│   │   └── footer/         # Pied de page
│   ├── pages/              # Pages principales
│   │   ├── home/           # Page d'accueil
│   │   ├── produits/       # Page catalogue produits
│   │   ├── categorie/      # Page catégorie
│   │   ├── about/          # Page à propos
│   │   └── contact/        # Page contact
│   ├── models/             # Modèles TypeScript
│   │   ├── product.model.ts
│   │   └── category.model.ts
│   ├── services/           # Services Angular
│   │   └── product.service.ts
│   └── app.routes.ts       # Configuration des routes
└── styles.css             # Styles globaux et animations
```

## 📝 Notes

### Architecture
- **Frontend uniquement** : Pas de backend implémenté (peut être ajouté ultérieurement)
- **Interface panier** : Présente mais non fonctionnelle (prête pour l'intégration)
- **Optimisation performances** : Animations optimisées avec GSAP, lazy loading des images
- **Code modulaire** : Architecture Angular avec composants réutilisables et séparation des responsabilités

### Points Forts
- **Design moderne** : Interface épurée avec animations sophistiquées
- **Responsive** : Adaptation parfaite sur tous les appareils
- **Accessibilité** : Structure HTML sémantique et navigation claire
- **Maintenabilité** : Code bien documenté et organisé

### Améliorations Futures Recommandées
- Intégration d'un backend (Node.js, Firebase, etc.)
- Système de panier fonctionnel
- Authentification utilisateur
- Paiement en ligne
- Gestion des stocks en temps réel
- Système d'avis et notation des produits

## 🛍️ Page Produits - Fonctionnalités Détaillées

La page produits offre une expérience de navigation complète et moderne :

### Recherche et Filtrage
- **Barre de recherche en temps réel** : Filtrage instantané des produits
- **Filtres par catégories** : Boutons interactifs pour chaque catégorie
- **Tri intelligent** : Par nom, prix (croissant/décroissant), note client
- **Compteur de résultats** : Affichage du nombre de produits trouvés

### Affichage des Produits
- **Cartes produits élégantes** : Design moderne avec animations
- **Images produits** : Support des images avec fallback SVG
- **Badges informatifs** : Nouveau, Best-seller, En stock, Promotions
- **Étoiles de notation** : Système visuel de 5 étoiles
- **Indicateurs de stock** : En stock (avec quantité) ou rupture
- **Prix avec réduction** : Affichage du prix original barré si réduction

### Animations et Interactions
- **Apparition progressive** : Les produits apparaissent avec un délai
- **Effets hover sophistiqués** : Zoom, ombres, transitions fluides
- **Boutons animés** : Effets de survol avec dégradés et transitions
- **État de chargement** : Spinner animé pendant le chargement

## 🎨 Personnalisation

### Couleurs
Pour modifier les couleurs, éditez le fichier `tailwind.config.js` :

```javascript
theme: {
  extend: {
    colors: {
      primary: '#2563eb',    // Bleu principal
      secondary: '#84cc16',  // Vert secondaire
      light: '#f9fafb',      // Gris clair
      text: '#1f2937',       // Texte
      accent: '#facc15',     // Accent jaune
    }
  }
}
```

### Produits
Pour ajouter ou modifier des produits, éditez le service `src/app/services/product.service.ts` :

```typescript
const SAMPLE_PRODUCTS: Product[] = [
  {
    id: 1,
    name: 'Votre produit',
    description: 'Description du produit',
    price: 9.99,
    category: 'Catégorie',
    image: 'url-image-ou-base64',
    stock: 10,
    rating: 4.5,
    reviews: 25,
    badge: 'Nouveau', // ou 'Best-seller', 'En stock'
    discount: 10, // Pourcentage de réduction
    features: ['Feature 1', 'Feature 2']
  }
  // Ajoutez plus de produits...
];
```

### Animations
Les animations sont définies dans `src/styles.css` et peuvent être personnalisées :
- Durées des animations
- Types d'effets (fade, slide, scale)
- Délais et timing
- Effets de glass morphism

---

Développé avec ❤️ pour ChezLibrairie