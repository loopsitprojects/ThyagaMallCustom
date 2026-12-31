'use client';

import React, { useEffect, useId } from 'react';
import { motion, AnimatePresence, useDragControls, useReducedMotion, PanInfo } from 'motion/react';
import { X } from 'lucide-react';

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  /** Pinned under the scrolling content, e.g. an "Apply" button. */
  footer?: React.ReactNode;
}

/** How far (px) or how fast (px/s) a downward drag must go to close the sheet. */
const DRAG_CLOSE_DISTANCE = 120;
const DRAG_CLOSE_VELOCITY = 600;

/**
 * A panel that slides up from the bottom of the screen, for phones.
 * Close it by tapping outside, the X, pressing Escape or dragging the handle down.
 */
export default function BottomSheet({ open, onClose, title, children, footer }: BottomSheetProps) {
  const titleId = useId();
  const reduceMotion = useReducedMotion();
  const dragControls = useDragControls();

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const onDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > DRAG_CLOSE_DISTANCE || info.velocity.y > DRAG_CLOSE_VELOCITY) onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="bottom-sheet"
          className="fixed inset-0 z-[90] flex items-end print:hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" onClick={onClose} aria-hidden />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            className="relative w-full max-h-[85vh] bg-white rounded-t-2xl shadow-2xl flex flex-col"
            initial={{ y: reduceMotion ? 0 : '100%' }}
            animate={{ y: 0 }}
            exit={{ y: reduceMotion ? 0 : '100%' }}
            transition={{ type: 'tween', ease: [0.32, 0.72, 0, 1], duration: 0.3 }}
            drag={reduceMotion ? false : 'y'}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.6 }}
            dragListener={false}
            dragControls={dragControls}
            onDragEnd={onDragEnd}
          >
            <SheetHeader
              titleId={titleId}
              title={title}
              onClose={onClose}
              onDragStart={(e) => dragControls.start(e)}
            />
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 pb-4">{children}</div>
            {footer && (
              <div className="border-t border-gray-100 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-white">
                {footer}
              </div>
            )}
            {!footer && <div className="pb-[env(safe-area-inset-bottom)]" />}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface SheetHeaderProps {
  titleId: string;
  title: string;
  onClose: () => void;
  onDragStart: (e: React.PointerEvent) => void;
}

function SheetHeader({ titleId, title, onClose, onDragStart }: SheetHeaderProps) {
  return (
    <div className="shrink-0 px-4 pt-2 pb-3 border-b border-gray-100 touch-none" onPointerDown={onDragStart}>
      <div className="mx-auto mb-2 h-1.5 w-10 rounded-full bg-gray-300" aria-hidden />
      <div className="flex items-center justify-between gap-3">
        <h2 id={titleId} className="text-base font-black text-gray-900">
          {title}
        </h2>
        <button
          type="button"
          onClick={onClose}
          onPointerDown={(e) => e.stopPropagation()}
          aria-label="Close"
          className="p-1.5 -mr-1.5 rounded-full text-gray-500 hover:bg-gray-100 cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
