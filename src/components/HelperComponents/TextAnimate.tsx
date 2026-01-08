import { motion } from "framer-motion";
import React from "react";

function TextAnimate({ text, duration }: { text: string; duration: number }) {
  return text.split("").map((el, i) => (
    <motion.span
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{
        duration: duration,
        delay: i / 10,
      }}
      key={i}
    >
      {el}
    </motion.span>
  ));
}

export default TextAnimate;
