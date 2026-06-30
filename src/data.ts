import { FoodItem, LoveButtonConfig, MemoryCard, ReasonCard } from './types';

import weddingEntrance from './assets/images/wedding_entrance_1782806100082.jpg';
import coupleSmile from './assets/images/couple_smile_1782806143706.jpg';
import stargazingNight from './assets/images/stargazing_night_1782806163113.jpg';
import romanticDinner from './assets/images/romantic_dinner_1782806177973.jpg';
import beachSunset from './assets/images/beach_sunset_1782806192310.jpg';
import morningTea from './assets/images/morning_tea_1782806220297.jpg';

export const FOOD_ITEMS: FoodItem[] = [
  { id: 'pizza', name: 'Pizza', emoji: '🍕', category: 'meal', description: 'Cheesy, hot, and perfect for sharing slice by slice.', image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400&q=80' },
  { id: 'burger', name: 'Burger', emoji: '🍔', category: 'meal', description: 'Juicy, classic, and made with absolute perfection.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400&q=80' },
  { id: 'sushi', name: 'Sushi', emoji: '🍣', category: 'meal', description: 'Fresh, elegant, and rolled with premium quality.', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400&q=80' },
  { id: 'chicken', name: 'Fried Chicken', emoji: '🍗', category: 'meal', description: 'Crispy, golden, and packed with savory crunch.', image: 'https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=400&q=80' },
  { id: 'ramen', name: 'Ramen', emoji: '🍜', category: 'meal', description: 'Warm, cozy broth with perfect, bouncy noodles.', image: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=400&q=80' },
  { id: 'pasta', name: 'Pasta', emoji: '🍝', category: 'meal', description: 'Creamy, rich, and twirled with endless love.', image: 'https://images.unsplash.com/photo-1546549032-9571cd6b27df?w=400&q=80' },
  { id: 'steak', name: 'Steak', emoji: '🥩', category: 'meal', description: 'Premium cut, seared to mouth-watering perfection.', image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=400&q=80' },
  { id: 'tacos', name: 'Tacos', emoji: '🌮', category: 'meal', description: 'Crunchy, colorful, and packed with dynamic zest.', image: 'https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400&q=80' },
  { id: 'biryani', name: 'Biryani', emoji: '🍛', category: 'meal', description: 'Aromatic, spiced rice filled with rich flavors.', image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80' },
  { id: 'shrimp', name: 'Shrimp', emoji: '🍤', category: 'meal', description: 'Crispy tempura fried to a beautiful light crunch.', image: 'https://images.unsplash.com/photo-1559737605-de6a0c5d3df4?w=400&q=80' },
  { id: 'cake', name: 'Cake', emoji: '🍰', category: 'dessert', description: 'Sweet, layered, and frosted with sheer happiness.', image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=400&q=80' },
  { id: 'donuts', name: 'Donuts', emoji: '🍩', category: 'dessert', description: 'Glazed, sprinkled, and deliciously round of joy.', image: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?w=400&q=80' },
  { id: 'chocolate', name: 'Chocolate', emoji: '🍫', category: 'dessert', description: 'Rich, smooth, and melts in your mouth like magic.', image: 'https://images.unsplash.com/photo-1511381939415-e44015466834?w=400&q=80' },
  { id: 'strawberry', name: 'Strawberry', emoji: '🍓', category: 'dessert', description: 'Sweet, red, and dipped in romance.', image: 'https://images.unsplash.com/photo-1464965911861-746a04b4bca6?w=400&q=80' },
  { id: 'icecream', name: 'Ice Cream', emoji: '🍦', category: 'dessert', description: 'Cool, creamy, and wonderfully refreshing.', image: 'https://images.unsplash.com/photo-1501443762994-82bd5dace89a?w=400&q=80' },
  { id: 'coffee', name: 'Coffee', emoji: '☕', category: 'drink', description: 'Warm, cozy, and brews a wonderful morning talk.', image: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=400&q=80' },
  { id: 'bubbletea', name: 'Bubble Tea', emoji: '🧋', category: 'drink', description: 'Sweet, milky tea filled with fun, chewy boba.', image: 'https://images.unsplash.com/photo-1541658016709-82535e94bc69?w=400&q=80' },
  { id: 'softdrink', name: 'Soft Drinks', emoji: '🥤', category: 'drink', description: 'Fizzy, bubbly, and ice-cold to quench your thirst.', image: 'https://images.unsplash.com/photo-1622483767028-3f66f32aef97?w=400&q=80' },
];

export const LOVE_BUTTONS: LoveButtonConfig[] = [
  { id: 'bloom', label: 'Bloom a Flower', iconName: 'flower', emoji: '🌹', color: 'from-rose-400 to-pink-600', effect: 'bloom' },
  { id: 'flowers', label: 'Make Flowers Bloom', iconName: 'sparkles', emoji: '🌸', color: 'from-pink-400 to-rose-500', effect: 'petals' },
  { id: 'love', label: 'Send Me Love', iconName: 'heart', emoji: '💖', color: 'from-pink-500 to-purple-600', effect: 'hearts' },
  { id: 'shower', label: 'Shower Hearts', iconName: 'heart-handshake', emoji: '✨', color: 'from-red-400 to-pink-500', effect: 'confetti' },
  { id: 'surprise', label: 'Surprise Me', iconName: 'gift', emoji: '🌈', color: 'from-amber-400 to-pink-500', effect: 'stars' },
  { id: 'butterflies', label: 'Release Butterflies', iconName: 'wind', emoji: '🦋', color: 'from-teal-400 to-indigo-500', effect: 'butterflies' },
  { id: 'secret', label: 'Secret Gift', iconName: 'package', emoji: '🎁', color: 'from-red-500 to-rose-700', effect: 'balloons' },
  { id: 'note', label: 'Open Love Note', iconName: 'mail', emoji: '💌', color: 'from-lavender-400 to-purple-600', effect: 'notes' },
  { id: 'wish', label: 'Make a Wish', iconName: 'star', emoji: '⭐', color: 'from-yellow-400 to-amber-600', effect: 'sparkles' },
  { id: 'hug', label: 'Hug Me Virtually', iconName: 'smile', emoji: '❤️', color: 'from-rose-500 to-orange-400', effect: 'ripple' },
];

export const MEMORY_CARDS: MemoryCard[] = [
  {
    id: 'm1',
    title: 'Our Fairytale Entrance',
    date: 'The Big Day',
    description: 'When you walked in wearing that radiant red sari, my heart skipped a beat. It was the moment I knew our forever had begun.',
    imageUrl: weddingEntrance
  },
  {
    id: 'm2',
    title: 'Lost in Your Eyes',
    date: 'Our Sweet Forever',
    description: 'The way you look at me makes the rest of the world fade into the background. Every glance is a reminder of how blessed I am.',
    imageUrl: coupleSmile
  },
  {
    id: 'm3',
    title: 'Under the Starry Sky',
    date: 'Midnight Magic',
    description: 'Lying side by side under the infinite starry sky, whispering our dreams into the night. You are my absolute favorite constellation.',
    imageUrl: stargazingNight
  },
  {
    id: 'm4',
    title: 'Candlelight & Sizzle',
    date: 'Romantic Dinner',
    description: 'Good food, soft candlelight, and endless conversations. Sharing a plate with you turns any meal into a feast of endless love.',
    imageUrl: romanticDinner
  },
  {
    id: 'm5',
    title: 'Sunset Serenade',
    date: 'Quiet Evening',
    description: 'Watching the sun melt into the ocean, leaving a golden trail of light. In your quiet silhouette, I find my perfect, deepest peace.',
    imageUrl: beachSunset
  },
  {
    id: 'm6',
    title: 'Morning Garden Tea',
    date: 'Cozy Morning',
    description: 'Warm tea in our hands, cool breeze on our faces, surrounded by the blooming greens. The simplest moments with you are the sweetest.',
    imageUrl: morningTea
  }
];

export const REASON_CARDS: ReasonCard[] = [
  {
    id: 'r1',
    title: 'Your Smile',
    description: 'It literally lights up my darkest days and makes everything instantly feel right with the world.',
    emoji: '✨'
  },
  {
    id: 'r2',
    title: 'Your Kindness',
    description: 'The gentle, beautiful way you care for everyone around you, bringing infinite warmth to my life.',
    emoji: '🌸'
  },
  {
    id: 'r3',
    title: 'Your Laughter',
    description: 'The absolute most beautiful melody in the universe that never fails to spark instant happiness inside me.',
    emoji: '🎶'
  },
  {
    id: 'r4',
    title: 'Your Heart',
    description: 'So pure, unconditional, and deeply loving. You accept all my quirks and hold my soul with care.',
    emoji: '💖'
  },
  {
    id: 'r5',
    title: 'Your Support',
    description: 'You are my absolute rock, my safe harbor, and my loudest cheerleader through every high and low.',
    emoji: '🛡️'
  },
  {
    id: 'r6',
    title: 'Everything About You',
    description: 'Your gentle voice, your touch, the way you look at me, and how we can talk for hours about absolute nothingness.',
    emoji: '♾️'
  }
];
