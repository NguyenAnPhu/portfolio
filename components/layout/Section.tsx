"use client";

import { HTMLMotionProps,motion } from "framer-motion";

import { cn } from "@/lib/utils";

interface SectionProps extends HTMLMotionProps<"section"> {
  children: React.ReactNode;
  id?: string;
  title?: string;
  subtitle?: string;
}

export function Section({ children, id, title, subtitle, className, ...props }: SectionProps) {
  return (
    <motion.section
      id={id}
      className={cn("relative py-16 md:py-24", className)}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      viewport={{ once: true, margin: "-80px" }}
      {...props}
    >
      {(title || subtitle) && (
        <div className="mx-auto mb-12 w-full max-w-(--spacing-container) px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 border-b border-border pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              {id && <p className="mono-label mb-2.5">/{id}</p>}
              {title && (
                <h2 className="text-2xl font-semibold tracking-tight text-foreground md:text-[1.75rem]">
                  {title}
                </h2>
              )}
            </div>
            {subtitle && (
              <p className="max-w-md text-sm leading-6 text-muted-foreground md:text-right">
                {subtitle}
              </p>
            )}
          </div>
        </div>
      )}
      {children}
    </motion.section>
  );
}
