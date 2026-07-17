import { motion } from "framer-motion";

const stars = Array.from({ length: 70 }, (_, i) => ({
  id: i,
  size: Math.random() * 2 + 1,
  left: Math.random() * 100,
  top: Math.random() * 100,
  delay: Math.random() * 4,
  duration: Math.random() * 3 + 2,
}));

export default function StarField() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">

      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute rounded-full bg-[#FFF4E6]"
          style={{
            width: star.size,
            height: star.size,
            left: `${star.left}%`,
            top: `${star.top}%`,
          }}
          animate={{
            opacity: [0.2, 1, 0.2],
            scale: [1, 1.6, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: star.duration,
            delay: star.delay,
            ease: "easeInOut",
          }}
        />
      ))}

    </div>
  );
}