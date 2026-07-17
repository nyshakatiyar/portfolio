import { motion } from "framer-motion";

export default function ShootingStar() {
  return (
    <motion.div
      className="absolute top-10 -left-40 w-48 h-[2px]
      bg-gradient-to-r
      from-transparent
      via-[#FFF4E6]
      to-transparent
      rotate-[25deg]
      blur-[1px]"
      animate={{
        x: [0, 2200],
        y: [0, 900],
        opacity: [0, 1, 1, 0],
      }}
      transition={{
        repeat: Infinity,
        repeatDelay: 10,
        duration: 1.8,
        ease: "easeOut",
      }}
    />
  );
}