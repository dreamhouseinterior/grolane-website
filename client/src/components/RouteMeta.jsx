import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const BASE = 'https://grolane.in';
const META = {
  '/': ['Grolane | Dedicated & On-Site Software Team: Web, Mobile, Backend, QA', 'Grolane is a software development team of backend and mobile engineers, project managers and testers. We work at your location until delivery to build web apps, mobile apps and business systems.'],
  '/about': ['About Grolane | Software Delivery Team', 'Meet the Grolane delivery team: project manager, backend and mobile engineers and testers working together from requirements to handover.'],
  '/services': ['Services | Web, Mobile, Backend, QA, Project Management, Cloud | Grolane', 'Web application development, mobile apps, backend and API development, software testing and QA, project management, and cloud deployment from one delivery team.'],
  '/industries': ['Industries | Retail, Interior, Service, CRM, Fintech, Logistics | Grolane', 'See the kinds of software Grolane builds: retail and showroom billing, interior catalogs and quotations, service businesses, CRM and inventory, fintech, logistics and more.'],
  '/portfolio': ['Our Work | Reference Solutions | Grolane', 'A look at the kinds of digital products Grolane designs and develops for web and mobile.'],
  '/contact': ['Contact Grolane | Discuss Your Software Project', 'Tell us about your project. No technical knowledge needed. Ask for an on-site or dedicated team, and track your enquiry with your reference ID.'],
  '/privacy-policy': ['Privacy Policy | Grolane', 'How Grolane collects, uses and protects the information you share through its website.'],
  '/terms-and-conditions': ['Terms & Conditions | Grolane', 'Terms for using the Grolane website, sending enquiries, quotations, on-site work and our design sign-off workflow.'],
};

function setMeta(attr, key, value) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
  el.setAttribute('content', value);
}

function setCanonical(href) {
  let el = document.head.querySelector('link[rel="canonical"]');
  if (!el) { el = document.createElement('link'); el.rel = 'canonical'; document.head.appendChild(el); }
  el.href = href;
}

// Sets the title, description and canonical link for each public page.
export default function RouteMeta() {
  const { pathname } = useLocation();
  useEffect(() => {
    const path = pathname.replace(/\/+$/, '') || '/';
    const m = META[path];
    if (!m) { document.title = 'Page not found | Grolane'; return; }
    document.title = m[0];
    setMeta('name', 'description', m[1]);
    setMeta('property', 'og:title', m[0]);
    setMeta('property', 'og:description', m[1]);
    setMeta('property', 'og:url', BASE + (path === '/' ? '/' : path));
    setCanonical(BASE + (path === '/' ? '/' : path));
  }, [pathname]);
  return null;
}
