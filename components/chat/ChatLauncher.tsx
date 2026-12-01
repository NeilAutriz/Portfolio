'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useMediaQuery } from '@/lib/hooks';
import { useIntroDone } from '@/lib/intro';
import { EASE } from '@/lib/utils';
import ChatPanel from './ChatPanel';

/**
 * Floating "Ask about Mark" button, shown whenever the hero chat is off-screen.
 * Opens a full-screen sheet on phones and a floating card on larger screens.
 */
export default function ChatLauncher() {
  const ready = useIntroDone();
  const phone = useMediaQuery('(max-width: 639px)');
  const [heroChatVisible, setHeroChatVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // Hide the launcher while the hero chat itself is on screen
  useEffect(() => {
    const target = document.getElementById('hero-chat');
    const onScroll = () => setScrolled(window.scrollY > 240);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    if (!target) {
      setHeroChatVisible(false);
      return () => window.removeEventListener('scroll', onScroll);
    }
    const io = new IntersectionObserver(([entry]) => setHeroChatVisible(entry.isIntersecting), { threshold: 0.15 });
    io.observe(target);
    return () => {
      io.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Escape closes; lock page scroll behind the full-screen sheet on phones
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    if (phone) document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [open, phone]);

  const showButton = ready && scrolled && !heroChatVisible && !open;

  return (
    <>
      <AnimatePresence>
        {showButton && (
          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            initial={{ opacity: 0, y: 24, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 24, scale: 0.9 }}
            transition={{ duration: 0.4, ease: EASE }}
            aria-label="Ask about Mark"
            className="group fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-4 z-[65] flex items-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-gold-300 via-brand-400 to-flare-400 p-3.5 text-sm font-semibold text-ink shadow-[0_12px_40px_-8px_rgba(249,115,22,0.75)] sm:bottom-6 sm:right-6 sm:px-5"
          >
            <span className="absolute inset-y-0 left-0 w-1/3 animate-shimmer bg-gradient-to-r from-transparent via-white/50 to-transparent" />
            <MessageCircle className="relative h-5 w-5" />
            <span className="relative hidden sm:inline">Ask about Mark</span>
            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500 sm:hidden" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop on larger screens */}
            <motion.div
              key="backdrop"
              aria-hidden
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[74] hidden bg-black/20 backdrop-blur-[2px] sm:block"
            />
            <motion.div
              key="sheet"
              role="dialog"
              aria-modal={phone}
              aria-label="Ask about Mark"
              initial={phone ? { y: '100%' } : { opacity: 0, y: 24, scale: 0.96 }}
              animate={phone ? { y: 0 } : { opacity: 1, y: 0, scale: 1 }}
              exit={phone ? { y: '100%' } : { opacity: 0, y: 24, scale: 0.96 }}
              transition={{ duration: phone ? 0.45 : 0.35, ease: EASE }}
              style={{ transformOrigin: 'bottom right' }}
              className="fixed inset-0 z-[75] h-[100dvh] sm:inset-auto sm:bottom-6 sm:right-6 sm:h-[min(620px,calc(100dvh-3rem))] sm:w-[400px]"
            >
              <ChatPanel variant="floating" onClose={() => setOpen(false)} />
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
