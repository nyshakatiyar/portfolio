import { motion } from "framer-motion";

import {
  SiPython,
  SiNodedotjs,
  SiDocker,
  SiTensorflow,
  SiMongodb,
  SiMysql,
  SiReact,
  SiJavascript,
  SiGit,
  SiCplusplus,
  SiOpencv,
  SiFastapi,
  SiStreamlit,
  SiLangchain,
  SiHuggingface,
} from "react-icons/si";

import { FaJava } from "react-icons/fa";

const icons = {
  Python: SiPython,
  Java: FaJava,
  "C++": SiCplusplus,
  JavaScript: SiJavascript,

  Docker: SiDocker,
  Git: SiGit,

  TensorFlow: SiTensorflow,
  OpenCV: SiOpencv,
  HuggingFace: SiHuggingface,
  LangChain: SiLangchain,
  Streamlit: SiStreamlit,

  "Node.js": SiNodedotjs,
  "React.js": SiReact,
  FastAPI: SiFastapi,

  MongoDB: SiMongodb,
  MySQL: SiMysql,
};

export default function SkillPlanet({ skill }) {
  const Icon = icons[skill];

  return (
    <motion.div
      whileHover={{
        scale: 1.08,
        y: -10,
      }}
      animate={{
        y: [-5, 5, -5],
      }}
      transition={{
        repeat: Infinity,
        duration: 4 + Math.random() * 2,
      }}
      className="group
      w-28
      h-28
      rounded-full
      bg-white/5
      backdrop-blur-xl
      border
      border-white/15
      hover:border-[#d8ebff]
      hover:shadow-[0_0_30px_rgba(216,235,255,.35)]
      transition-all
      duration-500
      flex
      flex-col
      justify-center
      items-center"
    >
      {Icon && (
        <Icon
          size={34}
          className="mb-2 text-[#d8ebff] transition-all duration-500 group-hover:scale-110"
        />
      )}

      <h3 className="text-[#d8ebff] text-sm font-semibold text-center px-2">
        {skill}
      </h3>
    </motion.div>
  );
}