import { Injectable } from '@angular/core';
import { Product } from '../models/product.model';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  private products: Product[] = [
    {
      id: 1,
      name: 'Cahier Spirale A4',
      description: 'Cahier à spirale, ligné, couverture rigide',
      price: 3.50,
      originalPrice: 4.10,
      category: 'Fournitures scolaires',
      image: '/assets/products/cahier-spirale.jpg',
      stock: 25,
      rating: 4.5,
      reviews: 128,
      badge: 'promo',
      discount: 15,
      features: ['100 pages lignées', 'Couverture rigide', 'Spirale métallique']
    },
    {
      id: 2,
      name: 'Stylo 4 Couleurs',
      description: 'Stylo 4 couleurs, pointe fine, ergonomique',
      price: 2.20,
      category: 'Fournitures scolaires',
      image: '/assets/products/stylo-4-couleurs.jpg',
      stock: 45,
      rating: 4.3,
      reviews: 89,
      features: ['4 couleurs', 'Pointe fine', 'Design ergonomique']
    },
    {
      id: 3,
      name: 'Calculatrice Scientifique',
      description: 'Calculatrice scientifique, écran LCD',
      price: 18.90,
      category: 'Fournitures scolaires',
      image: '/assets/products/calculatrice.jpg',
      stock: 12,
      rating: 4.7,
      reviews: 156,
      badge: 'best-seller',
      features: ['Écran LCD', 'Fonctions scientifiques', 'Batterie solaire']
    },
    {
      id: 4,
      name: 'Ramette Papier A4',
      description: 'Ramette de papier A4, 80g, 500 feuilles',
      price: 6.50,
      category: 'Bureautique',
      image: '/assets/products/papier-a4.jpg',
      stock: 30,
      rating: 4.4,
      reviews: 203,
      features: ['500 feuilles', '80g/m²', 'Blanc haute qualité']
    },
    {
      id: 5,
      name: 'Cartouche Encre HP',
      description: 'Cartouche d\'encre HP noire, haute capacité',
      price: 24.90,
      category: 'Consommables',
      image: '/assets/products/cartouche-hp.jpg',
      stock: 8,
      rating: 4.2,
      reviews: 67,
      badge: 'new',
      features: ['Haute capacité', 'Encre noire', 'Compatible HP']
    },
    {
      id: 6,
      name: 'Classeur Suspendu',
      description: 'Classeur suspendu, 5 compartiments, plastique',
      price: 12.90,
      category: 'Bureautique',
      image: '/assets/products/classeur-suspendu.jpg',
      stock: 18,
      rating: 4.6,
      reviews: 94,
      features: ['5 compartiments', 'Plastique rigide', 'Système suspendu']
    },
    {
      id: 7,
      name: 'Correcteur Liquide',
      description: 'Correcteur liquide avec applicateur mousse',
      price: 3.20,
      category: 'Fournitures scolaires',
      image: '/assets/products/correcteur-liquide.jpg',
      stock: 35,
      rating: 4.1,
      reviews: 72,
      features: ['Applicateur mousse', 'Couvrance parfaite', 'Sèche rapidement']
    },
    {
      id: 8,
      name: 'Stylo Plume',
      description: 'Stylo plume avec cartouches d\'encre',
      price: 8.90,
      originalPrice: 11.50,
      category: 'Fournitures scolaires',
      image: '/assets/products/stylo-plume.jpg',
      stock: 22,
      rating: 4.8,
      reviews: 145,
      badge: 'promo',
      discount: 23,
      features: ['Pointe en acier', 'Cartouches incluses', 'Design classique']
    }
  ];

  getProducts(): Product[] {
    return this.products;
  }

  getProductsByCategory(category: string): Product[] {
    return this.products.filter(product => product.category === category);
  }

  getProductById(id: number): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  getCategories(): string[] {
    return [...new Set(this.products.map(product => product.category))];
  }

  searchProducts(query: string): Product[] {
    return this.products.filter(product => 
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase()) ||
      product.category.toLowerCase().includes(query.toLowerCase())
    );
  }
}