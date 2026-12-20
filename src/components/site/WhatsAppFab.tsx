import { whatsappUrl } from "@/lib/site";

import { WhatsAppIcon } from "./WhatsAppIcon";

export function WhatsAppFab() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with us on WhatsApp"
      className="group fixed bottom-5 right-5 z-30 flex h-14 items-center gap-0 rounded-full bg-whatsapp px-4 text-primary-foreground shadow-elegant transition-all duration-300 hover:-translate-y-1 hover:gap-2 hover:pr-5"
    >
      <WhatsAppIcon className="size-6" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold transition-all duration-300 group-hover:max-w-40">
        Chat on WhatsApp
      </span>
    </a>
  );
}
