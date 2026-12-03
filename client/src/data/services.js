import { Globe, Smartphone, LayoutTemplate, Building2, Wallet, Code2 } from 'lucide-react';

// caps are technical terms and stay in English in every language
export const SERVICES = [
  { id: 'web', Icon: Globe, glow: '124,131,255', projectType: 'Web Application',
    caps: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'] },
  { id: 'mobile', Icon: Smartphone, glow: '240,217,160', projectType: 'Mobile Application',
    caps: ['Flutter', 'Dart', 'Android', 'iOS', 'Push notifications', 'API integration'] },
  { id: 'website', Icon: LayoutTemplate, glow: '201,151,63', projectType: 'Business Website',
    caps: ['Responsive design', 'React.js', 'SEO-friendly structure', 'Admin content control'] },
  { id: 'crm', Icon: Building2, glow: '94,196,170', projectType: 'CRM / ERP Software',
    caps: ['Custom CRM', 'ERP modules', 'Role-based admin panels', 'Reporting & CSV export'] },
  { id: 'fintech', Icon: Wallet, glow: '124,131,255', projectType: 'Fintech Application',
    caps: ['Digital wallets', 'Payment gateways', 'AEPS', 'DMT', 'BBPS', 'Ledger management'] },
  { id: 'custom', Icon: Code2, glow: '244,114,182', projectType: 'Custom Software',
    caps: ['Custom platforms', 'Third-party API integrations', 'Workflow automation'] },
];

export const TECH = ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'MySQL', 'Flutter', 'Dart', 'REST APIs', 'AWS', 'GitHub'];