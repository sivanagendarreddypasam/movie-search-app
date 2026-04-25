import { motion } from 'motion/react';

export default function SkeletonCard() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col overflow-hidden rounded-2xl bg-zinc-900/50 border border-white/5 animate-pulse"
    >
      <div className="aspect-[2/3] w-full bg-zinc-800/80" />
      <div className="p-4 space-y-3">
        <div className="h-5 w-3/4 rounded-md bg-zinc-800" />
        <div className="flex justify-between">
          <div className="h-4 w-12 rounded-md bg-zinc-800" />
          <div className="h-4 w-16 rounded-md bg-zinc-800" />
        </div>
      </div>
    </motion.div>
  );
}
