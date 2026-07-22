import { MessageCircle } from "lucide-react";

export default function whatsAppButton() {
  return (
    <a
      href="https://wa.me/5500000000000"
      target="_blank"
      className="fixed bottom-8 right-8 z-50 flex h-16 w-16 items-center justify-center rounded-full bg-[#25D366] text-white shadow-2xl transition hover:scale-110"
      rel="noreferrer"
    >
      <MessageCircle size={30} />
    </a>
  );
}