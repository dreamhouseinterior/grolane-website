import { MessageCircle } from 'lucide-react';
import { COMPANY } from '../config/company.js';
import { useLang } from '../i18n/LanguageContext.jsx';

// Floating chat button. Shows only when VITE_WHATSAPP_NUMBER is set.
export default function WhatsAppButton() {
  const { t } = useLang();
  if (!COMPANY.whatsapp) return null;
  const href = `https://wa.me/${COMPANY.whatsapp}?text=${encodeURIComponent(t('wa.msg'))}`;
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t('footer.whatsapp')}
      className="fixed bottom-5 right-4 z-40 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold leading-snug text-[#06210f] shadow-xl shadow-black/40 transition-transform hover:scale-105 sm:right-6"
    >
      <MessageCircle size={20} aria-hidden />
      <span className="hidden sm:inline">{t('footer.whatsapp')}</span>
    </a>
  );
}
