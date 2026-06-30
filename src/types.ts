export interface FoodItem {
  id: string;
  name: string;
  emoji: string;
  category: 'meal' | 'dessert' | 'drink';
  image: string; // fallback if needed, or we'll render custom beautiful visual patterns
  description: string;
}

export interface LoveButtonConfig {
  id: string;
  label: string;
  iconName: string;
  emoji: string;
  color: string;
  effect: 'bloom' | 'butterflies' | 'confetti' | 'sparkles' | 'hearts' | 'balloons' | 'stars' | 'petals' | 'ripple' | 'notes';
}

export interface MemoryCard {
  id: string;
  title: string;
  date: string;
  description: string;
  imageUrl: string;
}

export interface ReasonCard {
  id: string;
  title: string;
  description: string;
  emoji: string;
}
