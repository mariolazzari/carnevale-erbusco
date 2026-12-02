"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export function BlurFade({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: 22, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.65, delay, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}

export function ShimmerButton({
  children,
  href,
}: {
  children: ReactNode;
  href: string;
}) {
  return (
    <a href={href} className="shimmer-button group">
      <span>{children}</span>
      <span className="shimmer" />
    </a>
  );
}

export function Marquee({ children }: { children: ReactNode }) {
  return (
    <div className="marquee-wrap">
      <div className="marquee-track" aria-hidden="true">
        {[0, 1, 2, 3].map(item => (
          <div className="marquee-content" key={item}>
            {children}
          </div>
        ))}
      </div>
    </div>
  );
}

export function Particles() {
  return (
    <div className="particles" aria-hidden="true">
      {Array.from({ length: 28 }, (_, i) => (
        <i
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 100}%`,
            animationDelay: `${(i % 9) * -0.7}s`,
            animationDuration: `${5 + (i % 6)}s`,
            transform: `rotate(${i * 29}deg)`,
          }}
        />
      ))}
    </div>
  );
}
