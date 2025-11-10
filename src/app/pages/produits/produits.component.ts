import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Product {
  id: number;
  name: string;
  category: string;
  description: string;
  price: number;
  originalPrice?: number;
  discount?: number;
  rating: number;
  reviews: number;
  stock: number;
  badge?: 'promo' | 'best-seller' | 'new';
}

@Component({
  selector: 'app-produits',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './produits.component.html',
  styleUrl: './produits.component.css'
})
export class ProduitsComponent {
  searchQuery: string = '';
  sortBy: string = 'name';
  selectedCategory: string = 'all';
  loading: boolean = false;
  
  categories: string[] = ['Cahiers', 'Stylos', 'Cartables', 'Fournitures', 'Accessoires'];
  
  filteredProducts: Product[] = [
    {
      id: 1,
      name: 'Cahier 96 pages',
      category: 'Cahiers',
      description: 'Cahier de qualité avec pages lignées',
      price: 3.50,
      rating: 4.5,
      reviews: 128,
      stock: 150,
      badge: 'best-seller'
    },
    {
      id: 2,
      name: 'Stylo bille bleu',
      category: 'Stylos',
      description: 'Stylo bille pour écriture fluide',
      price: 1.20,
      originalPrice: 1.50,
      discount: 20,
      rating: 4.2,
      reviews: 89,
      stock: 200,
      badge: 'promo'
    },
    {
      id: 3,
      name: 'Cartable scolaire',
      category: 'Cartables',
      description: 'Cartable robuste avec compartiments',
      price: 45.00,
      rating: 4.8,
      reviews: 67,
      stock: 75,
      badge: 'new'
    },
    {
      id: 4,
      name: 'Gomme efface',
      category: 'Fournitures',
      description: 'Gomme efface haute qualité',
      price: 0.80,
      rating: 4.0,
      reviews: 45,
      stock: 300
    }
  ];

  searchProducts(): void {
    // Implémentation de la recherche
    console.log('Recherche:', this.searchQuery);
  }

  sortProducts(): void {
    // Implémentation du tri
    console.log('Tri par:', this.sortBy);
  }

  filterByCategory(category: string): void {
    this.selectedCategory = category;
    console.log('Filtre par catégorie:', category);
  }

  viewProduct(product: Product): void {
    console.log('Voir le produit:', product);
  }

  addToCart(product: Product): void {
    console.log('Ajouter au panier:', product);
  }
}
