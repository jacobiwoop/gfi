import { LucideIcon } from 'lucide-react';

export interface Metric {
  id: number;
  value: string;
  label: string;
  icon: LucideIcon;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: LucideIcon;
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
}

export interface TeamMember {
  id: number;
  name: string;
  role: string;
  bio: string;
  imageUrl: string;
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: string;
  priceValue: number; // Added numeric price for calculations
  image: string;
}

export interface CartItem extends Product {
  quantity: number;
}
