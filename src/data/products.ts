export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  sizes: string[];
  description?: string;
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Crochet Floral Artisan Shirt',
    price: 6000,
    image: '/images/product1.jpg',
    category: 'Shirts',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: '2',
    name: 'Milan Olive Elite Set',
    price: 6000,
    image: '/images/product2.jpg',
    category: 'Sportswear',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: '3',
    name: 'Casablanca Tennis Club Edition',
    price: 6000,
    image: '/images/product3.jpg',
    category: 'Sets',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: '4',
    name: 'Santos FC Professional Kit',
    price: 6000,
    image: '/images/product4.jpg',
    category: 'Sportswear',
    sizes: ['S', 'M', 'L', 'XL'],
  },
  {
    id: '5',
    name: 'Margiela Pink Bloom Set',
    price: 6000,
    image: '/images/product5.jpg',
    category: 'Designer',
    sizes: ['S', 'M', 'L', 'XL'],
  },
];
