import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  alignment?: "left" | "center" | "right";
  className?: string;
  light?: boolean;
}

export function SectionHeading({ 
  title, 
  subtitle, 
  alignment = "center", 
  className,
  light = false
}: SectionHeadingProps) {
  return (
    <div className={cn(
      "mb-12",
      alignment === "center" && "text-center",
      alignment === "right" && "text-right",
      className
    )}>
      {subtitle && (
        <motion.span 
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="block text-accent font-bold tracking-widest uppercase text-sm mb-2"
        >
          {subtitle}
        </motion.span>
      )}
      <motion.h2 
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.1 }}
        className={cn(
          "text-3xl md:text-4xl font-display font-bold uppercase tracking-tight relative inline-block pb-4",
          light ? "text-white" : "text-primary"
        )}
      >
        {title}
        <span className={cn(
          "absolute bottom-0 h-1 bg-accent w-1/3",
          alignment === "center" && "left-1/2 -translate-x-1/2",
          alignment === "left" && "left-0",
          alignment === "right" && "right-0"
        )} />
      </motion.h2>
    </div>
  );
}
