const env = import.meta.env;
const clean = (v) => (v || '').trim();

export const COMPANY = {
  phone: clean(env.VITE_COMPANY_PHONE),
  email: clean(env.VITE_COMPANY_EMAIL),
  address: clean(env.VITE_COMPANY_ADDRESS).split('|').map((s) => s.trim()).filter(Boolean),
  mapUrl: clean(env.VITE_COMPANY_MAP_URL),
  whatsapp: clean(env.VITE_WHATSAPP_NUMBER).replace(/\D/g, ''),
};