import { Product } from './cart';

export const products: Product[] = [
  // 1 - 20 : explicit products with proper online image URLs
  {
    id: 1,
    name: 'Ceramic Vase',
    price: 89.99,
    image:
     '/images/ceremic_vace.jpeg',
    description:
      'Handcrafted ceramic vase with a modern minimalist design. Perfect for displaying fresh flowers or as a standalone decorative piece.',
    category: 'Home Decor',
  },
  {
    id: 2,
    name: 'Linen Throw Pillow',
    price: 45.0,
    image:'/images/Linen_Throw_Pillow.jpeg',
    description:
      'Premium linen throw pillow in natural tones. Adds comfort and elegance to any living space.',
    category: 'Home Decor',
  },
  {
    id: 3,
    name: 'Wooden Cutting Board',
    price: 65.0,
    image:'/images/Wooden_Cutting_Board.jpeg',
    description: 'Solid walnut cutting board with juice groove. Functional art for your kitchen.',
    category: 'Kitchen',
  },
  {
    id: 4,
    name: 'Glass Pendant Light',
    price: 125.0,
    image:'/images/Glass_Pendant_Light.jpeg',
    description: 'Contemporary glass pendant light with brass accents. Creates ambient lighting with style.',
    category: 'Lighting',
  },
  {
    id: 5,
    name: 'Wool Area Rug',
    price: 299.99,
    image:'/images/Wool_Area_Rug.jpeg',
    description: 'Hand-woven wool rug in geometric pattern. Adds warmth and texture to any room.',
    category: 'Home Decor',
  },
  {
    id: 6,
    name: 'Ceramic Dinnerware Set',
    price: 149.0,
    image:'/images/Ceramic_Dinnerware_Set.jpeg',
    description: 'Complete 16-piece dinnerware set in matte finish. Dishwasher and microwave safe.',
    category: 'Kitchen',
  },
  {
    id: 7,
    name: 'Brass Wall Sconce',
    price: 95.0,
    image:'/images/Brass_Wall_Sconce.jpeg',
    description: 'Mid-century inspired brass wall sconce. Perfect for creating layered lighting.',
    category: 'Lighting',
  },
  {
    id: 8,
    name: 'Cotton Throw Blanket',
    price: 75.0,
    image:'/images/Cotton_Throw_Blanket.jpeg',  
    description: 'Chunky knit cotton throw blanket. Cozy and stylish addition to your living space.',
    category: 'Home Decor',
  }
  
];

export const getProductById = (id: number): Product | undefined => {
  return products.find((product) => product.id === id);
};

export const getProductsByCategory = (category: string): Product[] => {
  return products.filter((product) => product.category === category);
};

export const getAllCategories = (): string[] => {
  return Array.from(new Set(products.map((product) => product.category)));
};
