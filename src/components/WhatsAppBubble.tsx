import { WHATSAPP_URL } from '../data/siteData';

export function WhatsAppBubble() {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Fazer pedido pelo WhatsApp"
      title="Fale conosco pelo WhatsApp"
      className="fixed bottom-6 right-5 z-20 flex items-center justify-center w-[56px] h-[56px] rounded-full bg-[#25d366] text-white shadow-[0_4px_12px_rgba(0,0,0,0.2)] hover:scale-105 hover:shadow-[0_8px_20px_rgba(0,0,0,0.28)] transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2b1a14]"
    >
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M16.002 3.2C8.943 3.2 3.2 8.943 3.2 16.002c0 2.26.592 4.464 1.716 6.404L3.2 28.8l6.56-1.72a12.76 12.76 0 0 0 6.242 1.622h.005c7.057 0 12.793-5.743 12.793-12.7c0-3.394-1.32-6.584-3.717-8.983A12.69 12.69 0 0 0 16.002 3.2Zm7.523 18.258c-.315.887-1.844 1.694-2.55 1.797-.652.095-1.478.135-2.386-.15-.55-.176-1.258-.408-2.164-.799-3.806-1.644-6.292-5.48-6.482-5.734-.19-.253-1.547-2.06-1.547-3.93 0-1.87.98-2.79 1.328-3.17.348-.38.76-.475 1.013-.475.253 0 .506.002.728.013.234.012.548-.089.857.654.316.76 1.076 2.63 1.17 2.82.095.19.158.412.032.665-.127.253-.19.412-.38.633-.19.222-.4.496-.57.665-.19.19-.388.396-.167.776.222.38.986 1.627 2.118 2.636 1.454 1.298 2.68 1.7 3.06 1.89.38.19.602.158.823-.095.222-.253.95-1.108 1.203-1.488.253-.38.506-.317.854-.19.348.127 2.216 1.045 2.596 1.235.38.19.633.285.728.443.095.158.095.918-.22 1.805Z"
          fill="currentColor"
        />
      </svg>
    </a>
  );
}
