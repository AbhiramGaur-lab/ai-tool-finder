export interface Tool {
  id: string;
  name: string;
  description: string;
  fullDescription?: string;
  link: string;
  modelType?: string;
  pricing: 'free' | 'paid' | 'freemium';
  rating: number;
  popularity: number;
  strengths?: string[];
  weaknesses?: string[];
  supportedTasks?: string[];
  documentationLinks?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Category {
  id: string;
  name: string;
  description?: string;
}

export interface Tag {
  id: string;
  name: string;
}

export interface RankedTool extends Tool {
  rankingScore: number;
  tags: Tag[];
  categories: Category[];
}
