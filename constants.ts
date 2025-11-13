
import { ContentItem, SubscriptionPlan } from './types';

export const MOCK_CONTENT: ContentItem[] = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  title: `Awesome Show ${i + 1}`,
  description: `This is a compelling description for Awesome Show ${i + 1}. It involves action, drama, and a hint of mystery that will keep you on the edge of your seat.`,
  type: i % 3 === 0 ? 'series' : 'movie',
  thumbnailUrl: `https://picsum.photos/id/${i + 10}/400/600`,
  bannerUrl: `https://picsum.photos/id/${i + 10}/1280/720`,
  releaseYear: 2023 - (i % 5),
  duration: i % 3 === 0 ? '3 Seasons' : '2h 15m',
  genre: ['Action', 'Sci-Fi', i % 2 === 0 ? 'Thriller' : 'Adventure'],
  rating: 'PG-13',
  cast: ['Actor One', 'Actor Two', 'Actor Three'],
  seasons: i % 3 === 0 ? [
    {
      season: 1,
      episodes: Array.from({ length: 8 }, (_, j) => ({
        episode: j + 1,
        title: `Episode ${j + 1}: The Beginning`,
        duration: '45m',
        thumbnailUrl: `https://picsum.photos/id/${i * 10 + j}/300/150`,
        progress: Math.floor(Math.random() * 101),
      })),
    },
    {
      season: 2,
      episodes: Array.from({ length: 8 }, (_, j) => ({
        episode: j + 1,
        title: `Episode ${j + 1}: The Middle`,
        duration: '48m',
        thumbnailUrl: `https://picsum.photos/id/${i * 20 + j}/300/150`,
        progress: 0,
      })),
    }
  ] : undefined,
}));

export const SUBSCRIPTION_PLANS: SubscriptionPlan[] = [
  {
    name: 'Free Trial',
    price: '$0/mo',
    features: ['Access to limited library', '720p Resolution', 'Watch on 1 screen', 'Ads included'],
    isPopular: false,
  },
  {
    name: 'Standard',
    price: '$9.99/mo',
    features: ['Unlimited movies & series', '1080p Full HD', 'Watch on 2 screens', 'Download on 2 devices'],
    isPopular: true,
  },
  {
    name: 'Premium',
    price: '$15.99/mo',
    features: ['Unlimited movies & series', '4K + HDR', 'Watch on 4 screens', 'Download on 4 devices'],
    isPopular: false,
  }
];

export const FEATURED_CONTENT = MOCK_CONTENT[4];
