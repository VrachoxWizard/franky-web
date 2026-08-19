"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";

export default function PageTransition({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const prefersReducedMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const prevPathnameRef = useRef(pathname);

  // Read previous pathname before layout effect commits the new one.
  // eslint-disable-next-line react-hooks/refs -- intentional: enter animation only on route change
  const animateOnEnter = mounted && prevPathnameRef.current !== pathname;

  useLayoutEffect(() => {
    prevPathnameRef.current = pathname;
  }, [pathname]);

  useEffect(() => {
    queueMicrotask(() => setMounted(true));
  }, []);

  const variants = prefersReducedMotion
    ? {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
      }
    : {
        initial: {
          opacity: 0,
          rotateY: -10,
          x: 48,
        },
        animate: {
          opacity: 1,
          rotateY: 0,
          x: 0,
        },
        exit: {
          opacity: 0,
          rotateY: 10,
          x: -48,
        },
      };

  if (!mounted) {
    return <div className="flex flex-1 flex-col">{children}</div>;
  }

  return (
    <div className="flex flex-1 flex-col perspective-[1200px]">
      <AnimatePresence mode="wait" initial={false}>
        <motion.div
          key={pathname}
          variants={variants}
          initial={animateOnEnter ? "initial" : false}
          animate="animate"
          exit="exit"
          transition={{
            duration: prefersReducedMotion ? 0.2 : 0.55,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="flex flex-1 flex-col origin-left"
        >
          {children}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
