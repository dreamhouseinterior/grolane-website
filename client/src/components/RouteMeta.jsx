import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const BASE = 'https://grolane.in';
const META = {
  '/': ['Grolane | Software Development: Web, Mobile, CRM & Fintech', 'Grolane builds web applications, mobile apps, business websites, CRM/ERP and fintech platforms. Share your idea in your own language and we guide you from design to launch.'],
  '/about': ['About Grolane | Software Development Team', 'Learn how Grolane works: simple conversations, approved designs before coding, weekly progress updates and a confident launch.'],
  '/services': ['Services | Web, Mobile, CRM/ERP, Fintech & Custom Software | Grolane', 'Web application development, Android and iOS apps, business websites, CRM and ERP systems, fintech platforms and custom software.'],
  '/industries': ['Industries | Gold, Fintech, Ride Booking, Logistics, E-commerce | Grolane', 'See the kinds of platforms Grolane builds: gold investment, fintech, ride booking, logistics, rentals, service apps, e-commerce, CRM and sports.'],
  '/portfolio': ['Our Work | Reference Solutions | Grolane', 'A look at the kinds of digital products Grolane designs and develops for web and mobile.'],
  '/contact': ['Contact Grolane | Share Your Project Idea', 'Tell us your idea in your own language. No technical knowledge needed. Track your enquiry with your reference ID.'],
  '/privacy-policy': ['Privacy Policy | Grolane', 'How Grolane collects, uses and protects the information you share through its website.'],
  '/terms-and-conditions': ['Terms & Conditions | Grolane', 'Terms for using the Grolane website, sending enquiries, quotations and our design sign-off workflow.'],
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