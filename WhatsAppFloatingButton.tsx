/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface WhatsAppFloatingButtonProps {
  phoneNumber?: string;
  whatsappLink?: string;
}

export default function WhatsAppFloatingButton({
  whatsappLink = 'https://wa.me/message/JCOUM7I4Z2XVB1',
}: WhatsAppFloatingButtonProps) {
  return (
    <motion.a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.8 }}
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.97 }}
      aria-label="Message Bako Cars Concierge on WhatsApp"
      className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 h-11 px-4 sm:px-5 bg-[#0B0D10]/92 hover:bg-[#F3EFE8] text-[#F3EFE8] hover:text-[#07080A] border border-[rgba(200,178,138,0.42)] hover:border-[#F3EFE8] backdrop-blur-md transition-colors duration-300 cursor-pointer shadow-2xl"
    >
      <MessageCircle className="w-4 h-4 stroke-[1.6]" />
      <span className="font-mono text-[10px] uppercase tracking-[0.2em] whitespace-nowrap">
        Concierge
      </span>
    </motion.a>
  );
}
