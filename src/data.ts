export interface Product {
  id: string;
  name: string;
  variant: string;
  description: string;
  color: string;
  image: string;
  category: 'original' | 'zero' | 'limited';
  nutrition?: {
    calories: string;
    sugar: string;
    sodium: string;
  };
}

export const SPRITE_PRODUCTS: Product[] = [
  {
    id: 'original',
    name: 'Sprite Original',
    variant: 'Classic Lemon-Lime',
    description: 'The iconic lemon-lime soda that started it all. Crisp, refreshing, and clean-tasting.',
    color: '#00FF7F',
    image: 'https://images.unsplash.com/photo-1625772299848-391b6a87d7b3?auto=format&fit=crop&q=80&w=400',
    category: 'original',
    nutrition: { calories: '140', sugar: '38g', sodium: '65mg' }
  },
  {
    id: 'zero-sugar',
    name: 'Sprite Zero Sugar',
    variant: 'Zero Calories',
    description: 'All the crisp, lemon-lime taste you love, with zero sugar and zero calories.',
    color: '#FFFFFF',
    image: 'https://images.unsplash.com/photo-1543251758-c9305adcc3f4?auto=format&fit=crop&q=80&w=400',
    category: 'zero',
    nutrition: { calories: '0', sugar: '0g', sodium: '35mg' }
  },
  {
    id: 'cranberry',
    name: 'Sprite Winter Spiced Cranberry',
    variant: 'Seasonal Limited Edition',
    description: 'A festive blend of classic Sprite with a splash of tart cranberry and warm spices.',
    color: '#FF1493',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400',
    category: 'limited',
    nutrition: { calories: '150', sugar: '40g', sodium: '70mg' }
  },
  {
    id: 'tropical',
    name: 'Sprite Tropical Mix',
    variant: 'Tropical Flavors',
    description: 'A refreshing mix of lemon-lime, strawberry, and pineapple flavors.',
    color: '#FFD700',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400',
    category: 'limited',
    nutrition: { calories: '150', sugar: '40g', sodium: '65mg' }
  },
  {
    id: 'cherry',
    name: 'Sprite Cherry',
    variant: 'Cherry Infusion',
    description: 'Classic Sprite with a bold hit of cool cherry flavor.',
    color: '#E91E63',
    image: 'https://images.unsplash.com/photo-1527661591475-527312dd65f5?auto=format&fit=crop&q=80&w=400',
    category: 'original',
    nutrition: { calories: '145', sugar: '39g', sodium: '65mg' }
  },
  {
    id: 'lymonade',
    name: 'Sprite Lymonade',
    variant: 'With Real Lemon Juice',
    description: 'A unique combination of Sprite and lemonade for an extra citrus kick.',
    color: '#FAFF00',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400',
    category: 'original',
    nutrition: { calories: '130', sugar: '34g', sodium: '60mg' }
  }
];
