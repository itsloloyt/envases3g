"use client";
import { motion, type HTMLMotionProps } from "motion/react";
import { useReducedMotion } from "@/lib/reduced-motion";

export const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({ delay = 0, y = 28, ...props }: HTMLMotionProps<"div"> & { delay?: number; y?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease, delay }}
      {...props}
    />
  );
}

