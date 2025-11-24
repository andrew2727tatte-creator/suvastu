import { PackageOption, DiscountOption } from './types';
import { Home, Trees, Building2, Utensils, Wifi, Car, Music, ShieldCheck } from 'lucide-react';

export const PACKAGES: PackageOption[] = [
  {
    id: 'p1',
    name: 'Classic Celebration',
    price: 135000,
    features: ['Ground Floor Access', 'Basic Lighting', 'Dining Area', 'Kitchen Access']
  },
  {
    id: 'p2',
    name: 'Grand Celebration',
    price: 155000,
    features: ['Ground Floor', 'Guest Rooms (4)', 'Lawn Area', 'Standard Decor Setup']
  },
  {
    id: 'p3',
    name: 'Royal Celebration',
    price: 200000,
    features: ['Ground Floor', 'Guest Rooms (8)', 'Lawn Area', 'Third Floor Access', 'Premium Lighting']
  }
];

export const DISCOUNTS: DiscountOption[] = [
  { id: 'none', label: 'No Discount', value: 0 },
  { id: 'd5', label: 'Seasonal 5% Offer (Save ₹5,000)', value: 5000 },
  { id: 'd10', label: 'Early Bird 10% Offer (Save ₹10,000)', value: 10000 },
  { id: 'd15', label: 'Premium 15% Offer (Save ₹15,000)', value: 15000 },
];

export const FEATURES_LIST = [
  { icon: Building2, title: "Spacious Halls", desc: "Elegant interiors capable of hosting 500+ guests." },
  { icon: Trees, title: "Lush Green Lawn", desc: "Perfect for outdoor receptions and photography." },
  { icon: Home, title: "Luxury Rooms", desc: "Comfortable stay for the bride, groom, and family." },
  { icon: Car, title: "Valet Parking", desc: "Ample parking space with dedicated security." },
  { icon: Utensils, title: "Gourmet Catering", desc: "Partnered with city's best chefs for exquisite dining." },
  { icon: ShieldCheck, title: "24/7 Security", desc: "CCTV surveillance and guard patrols for safety." },
];