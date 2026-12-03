import { Coins, Wallet, Car, Truck, KeyRound, Wrench, ShoppingCart, Users, Trophy } from 'lucide-react';

// glow = "r,g,b" accent used behind each preview. tags are technical terms, kept in English.
export const INDUSTRIES = [
  { id: 'gold', Icon: Coins, cat: 'fintech', glow: '201,151,63', projectType: 'Fintech Application',
    tags: ['UPI AutoPay', 'Live rate APIs', 'Digital receipts', 'Multi-tier commissions'] },
  { id: 'fintech', Icon: Wallet, cat: 'fintech', glow: '124,131,255', projectType: 'Fintech Application',
    tags: ['Wallet ledger', 'Payment gateways', 'AEPS / DMT / BBPS', 'KYC review'] },
  { id: 'ride', Icon: Car, cat: 'mobility', glow: '240,217,160', projectType: 'Mobile Application',
    tags: ['Google Maps SDK', 'Live GPS tracking', 'OTP ride verification', 'In-app payments'] },
  { id: 'logistics', Icon: Truck, cat: 'mobility', glow: '94,196,170', projectType: 'Custom Software',
    tags: ['Geo-fencing', 'Route tracking', 'OTP proof of delivery', 'SMS alerts'] },
  { id: 'rental', Icon: KeyRound, cat: 'mobility', glow: '201,151,63', projectType: 'Web Application',
    tags: ['Availability calendar', 'Online booking', 'Deposits & payments', 'Admin panel'] },
  { id: 'service', Icon: Wrench, cat: 'commerce', glow: '244,114,182', projectType: 'Mobile Application',
    tags: ['Provider profiles', 'Slot scheduling', 'Ratings & reviews', 'Push notifications'] },
  { id: 'ecommerce', Icon: ShoppingCart, cat: 'commerce', glow: '240,217,160', projectType: 'E-commerce Platform',
    tags: ['Smart cart', 'Shipping APIs', 'GST invoicing', 'Seller dashboard'] },
  { id: 'crm', Icon: Users, cat: 'enterprise', glow: '124,131,255', projectType: 'CRM / ERP Software',
    tags: ['Lead assignment', 'Follow-up reminders', 'Role-based access', 'Reports & CSV export'] },
  { id: 'sports', Icon: Trophy, cat: 'sports', glow: '94,196,170', projectType: 'Web Application',
    tags: ['Player registration', 'Fixture engine', 'Online fee collection', 'PDF certificates'] },
];

export const FILTERS = ['all', 'fintech', 'mobility', 'commerce', 'enterprise', 'sports'];