
export interface Project {
  id: number;
  imageUrl: string;
  category: string;
  date: string;
  title: string;
  author: string;
  price?: string;
  featured?: boolean;
}
