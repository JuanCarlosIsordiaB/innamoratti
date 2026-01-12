export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: string;
  category: 'focaccia' | 'coffee' | 'dessert';
  imageUrl: string;
  popular?: boolean;
}

export interface PairingRecommendation {
  focaccia: string;
  coffee: string;
  reasoning: string;
}

export enum AiStatus {
  IDLE = 'IDLE',
  LOADING = 'LOADING',
  SUCCESS = 'SUCCESS',
  ERROR = 'ERROR',
}