
export type Page = 'landing' | 'login' | 'home' | 'detail' | 'player' | 'profile' | 'search' | 'downloads';

export interface ContentItem {
  id: number;
  title: string;
  description: string;
  type: 'movie' | 'series';
  thumbnailUrl: string;
  bannerUrl: string;
  releaseYear: number;
  duration: string;
  genre: string[];
  rating: string;
  cast: string[];
  seasons?: Season[];
}

export interface Season {
  season: number;
  episodes: Episode[];
}

export interface Episode {
  episode: number;
  title: string;
  duration: string;
  thumbnailUrl: string;
  progress: number; // 0 to 100
}

export interface SubscriptionPlan {
  name: string;
  price: string;
  features: string[];
  isPopular: boolean;
}
