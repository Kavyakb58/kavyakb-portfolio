"use client";

import { motion } from "framer-motion";

type FloatingCardProps = {
  icon: string;
  title: string;
  subtitle: string;
};

export default function FloatingCard({
  icon,
  title,
  subtitle,
}: FloatingCardProps) {
  return (
    <motion.div
      animate={{ y: [-5, 5, -5] }}
      transition={{
        duration: 4,
        repeat: Infinity,
        ease: "easeInOut",
      }}
      whileHover={{
        scale: 1.05,
      }}
      className="min-w-[220px] rounded-2xl border border-gray-200 bg-white p-4 shadow-xl"
    >
      <div className="flex items-center gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-2xl">
          {icon}
        </div>

        <div>
          <h3 className="font-bold">{title}</h3>
          <p className="text-sm text-gray-500">{subtitle}</p>
        </div>
      </div>
    </motion.div>
  );
}