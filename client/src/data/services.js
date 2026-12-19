import { Globe, Smartphone, Server, ShieldCheck, ClipboardList, Cloud } from 'lucide-react';

// caps are technical terms
export const SERVICES = [
  { id: 'web', Icon: Globe, glow: '124,131,255', projectType: 'Web Application',
    caps: ['Business portals', 'CRM & ERP systems', 'SaaS platforms', 'Admin dashboards', 'React.js', 'Node.js'] },
  { id: 'mobile', Icon: Smartphone, glow: '240,217,160', projectType: 'Mobile Application',
    caps: ['Android', 'iOS', 'Flutter', 'Fintech apps', 'Push notifications'] },
  { id: 'backend', Icon: Server, glow: '94,196,170', projectType: 'Custom Software',
    caps: ['Node.js', 'Java', 'Spring Boot', 'REST APIs', 'Database management', 'Third-party integrations'] },
  { id: 'qa', Icon: ShieldCheck, glow: '134,239,172', projectType: 'Custom Software',
    caps: ['Manual testing', 'Automation testing', 'API testing', 'Performance testing'] },
  { id: 'pm', Icon: ClipboardList, glow: '244,114,182', projectType: 'Custom Software',
    caps: ['Requirement gathering', 'Sprint planning', 'Team coordination', 'Product delivery'] },
  { id: 'cloud', Icon: Cloud, glow: '125,211,252', projectType: 'Custom Software',
    caps: ['AWS deployment', 'CI/CD', 'Server configuration', 'Maintenance & support'] },
];

export const TECH = ['React.js', 'Node.js', 'Express.js', 'Java', 'Spring Boot', 'MongoDB', 'MySQL', 'Flutter', 'Dart', 'REST APIs', 'AWS', 'CI/CD', 'GitHub'];
