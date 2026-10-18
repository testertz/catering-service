import { MessageCircle } from 'lucide-react';
import { useLanguage } from '@/i18n';

const WHATSAPP_NUMBER = '255712345678'; // business WhatsApp number

export default function WhatsAppButton() {
  const { t } = useLanguage();
  const href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    'Habari! I would like to request a quote for catering.'
  )}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-0 rounded-full bg-[#25D366] p-4 text-white shadow-xl shadow-emerald-900/30 transition-all duration-300 hover:gap-2 hover:pr-5"
      aria-label={t('whatsapp.label')}
    >
      <MessageCircle className="h-6 w-6 shrink-0" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-[180px]">
        {t('whatsapp.label')}
      </span>
    </a>
  );
}
