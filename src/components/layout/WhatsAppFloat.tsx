import Image from "next/image";
import { whatsappLinks } from "@/lib/site";

export function WhatsAppFloat({ label }: { label: string }) {
  return (
    <a
      href={whatsappLinks.institucional}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="group fixed bottom-6 right-6 z-50 flex items-center gap-2 rounded-full bg-[#25D366] p-3.5 shadow-lg shadow-black/40 transition-transform hover:scale-105"
    >
      <Image
        src="/images/whatsapp.png"
        alt=""
        width={28}
        height={28}
        className="h-7 w-7"
        aria-hidden
      />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold text-white transition-all duration-300 group-hover:max-w-40 sm:block">
        {label}
      </span>
    </a>
  );
}
