/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface PriceOptions {
  standard?: number;
  premium?: number;
  single?: number;
  double?: number;
  small?: number;
  medium?: number;
  large?: number;
  xl?: number;
}

export interface MenuItem {
  id: string;
  name: string;
  category: string;
  categoryLabel: string;
  type: 'burgers' | 'pizza' | 'sides' | 'drinks' | 'desi' | 'deals' | 'wraps-sandwiches';
  price: number | PriceOptions;
  description: string;
  image: string;
  isBestSeller?: boolean;

}

export interface CartItem {
  item: MenuItem;
  selectedOption?: string; // e.g., 'Single', 'Double', 'Medium', 'XL'
  selectedPrice: number;
  quantity: number;
}

export type TrackingStatus = 'placed' | 'confirmed' | 'preparing' | 'delivery' | 'delivered';

export interface TrackingOrder {
  id: string;
  name: string;
  phone: string;
  deliveryType: 'Delivery' | 'Pickup';
  address: string;
  items: CartItem[];
  total: number;
  timestamp: string;
  notes: string;
  paymentMethod: string;
}


