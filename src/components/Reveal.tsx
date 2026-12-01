import { motion } from "framer-motion";
import type { ReactNode } from "react";

// Gentle fade as a section scrolls into view. Opacity only, so it stays light.
export default function Reveal({ children, className = "", id }: { children: ReactNode; className?: string; id?: string }) {
  return (
    <motion.div id={id} className={className} initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true, margin: "-10% 0px" }} transition={{ duration: 0.7 }}>
      {children}
    </motion.div>
  );
}
