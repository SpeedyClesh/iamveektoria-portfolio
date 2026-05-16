"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { experience } from "@/lib/data";

export default function Experience() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="experience" className="section-padding relative overflow-hidden bg-surface/30" ref={ref}>
      <div
        className="absolute top-1/2 right-0 w-[400px] h-[400px] rounded-full opacity-8 blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #D4007A, transparent)" }}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="font-mono text-xs text-magenta-light tracking-widest uppercase">03 / Experience</span>
          <div className="flex-1 h-px bg-surface-border max-w-xs" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl lg:text-6xl font-bold text-white mb-16"
        >
          The Track Record.
        </motion.h2>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-6 top-0 bottom-0 w-px bg-surface-border hidden md:block" />

          <div className="flex flex-col gap-8">
            {experience.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -30 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
                className="group relative md:pl-20"
              >
                {/* Timeline dot */}
                <div
                  className="absolute left-4 top-6 w-4 h-4 rounded-full border-2 border-ink hidden md:block transition-all duration-300 group-hover:scale-125"
                  style={{ background: item.color, boxShadow: `0 0 12px ${item.color}60` }}
                />

                <div className="glass rounded-2xl p-7 border border-surface-border hover:border-opacity-60 transition-all duration-300 group-hover:-translate-y-1"
                  style={{ borderColor: `${item.color}20` }}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
                    <div>
                      <h3 className="font-display text-xl font-bold text-white mb-1">{item.role}</h3>
                      <p className="font-medium text-sm" style={{ color: item.color }}>{item.org}</p>
                    </div>
                    <span className="font-mono text-xs text-text-muted bg-surface-raised px-3 py-1.5 rounded-full whitespace-nowrap self-start">
                      {item.period}
                    </span>
                  </div>
                  <p className="text-text-secondary text-sm leading-relaxed">{item.description}</p>
                  <div className="mt-5 h-px" style={{ background: `linear-gradient(90deg, ${item.color}40, transparent)` }} />
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
