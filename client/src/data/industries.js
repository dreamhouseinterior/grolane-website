import { Store, Hammer, Wrench, Users, ShoppingCart, KeyRound, Truck, Car, Coins, Wallet, Trophy } from 'lucide-react';

// featured = shown first and highlighted (local walk-in businesses).
// glow = "r,g,b" accent behind each preview. tags are technical terms, kept in English.
export const INDUSTRIES = [
  { id: 'retail', Icon: Store, cat: 'commerce', featured: true, glow: '255,138,76', projectType: 'Custom Software',
    tags: ['Billing & invoices', 'Low-stock alerts', 'Daily sales & dues', 'Customer records'] },
  { id: 'interior', Icon: Hammer, cat: 'commerce', featured: true, glow: '201,151,63', projectType: 'Custom Software',
    tags: ['Digital catalog', 'Size & finish options', 'Instant quotations', 'Vendor & order tracking'] },
  { id: 'service', Icon: Wrench, cat: 'commerce', featured: true, glow: '94,196,170', projectType: 'Custom Software',
    tags: ['Appointments & jobs', 'Customer history', 'Follow-up reminders', 'Invoices & dues'] },
  { id: 'crm', Icon: Users, cat: 'enterprise', featured: true, glow: '124,131,255', projectType: 'CRM / ERP Software',
    tags: ['Customer & lead records', 'Inventory & stock', 'Follow-up reminders', 'Reports & CSV export'] },
  { id: 'ecommerce', Icon: ShoppingCart, cat: 'commerce', glow: '240,217,160', projectType: 'E-commerce Platform',
    tags: ['Smart cart', 'Shipping APIs', 'GST invoicing', 'Seller dashboard'] },
  { id: 'rental', Icon: KeyRound, cat: 'mobility', glow: '201,151,63', projectType: 'Web Application',
    tags: ['Availability calendar', 'Online booking', 'Deposits & payments', 'Admin panel'] },
  { id: 'logistics', Icon: Truck, cat: 'mobility', glow: '94,196,170', projectType: 'Custom Software',
    tags: ['Geo-fencing', 'Route tracking', 'OTP proof of delivery', 'SMS alerts'] },
  { id: 'ride', Icon: Car, cat: 'mobility', glow: '240,217,160', projectType: 'Mobile Application',
    tags: ['Google Maps SDK', 'Live GPS tracking', 'OTP ride verification', 'In-app payments'] },
  { id: 'gold', Icon: Coins, cat: 'fintech', glow: '201,151,63', projectType: 'Fintech Application',
    tags: ['UPI AutoPay', 'Live rate APIs', 'Digital receipts', 'Multi-tier commissions'] },
  { id: 'fintech', Icon: Wallet, cat: 'fintech', glow: '124,131,255', projectType: 'Fintech Application',
    tags: ['Wallet ledger', 'Payment gateways', 'AEPS / DMT / BBPS', 'KYC review'] },
  { id: 'sports', Icon: Trophy, cat: 'sports', glow: '94,196,170', projectType: 'Web Application',
    tags: ['Player registration', 'Fixture engine', 'Online fee collection', 'PDF certificates'] },
];

export const FILTERS = ['all', 'fintech', 'mobility', 'commerce', 'enterprise', 'sports'];
