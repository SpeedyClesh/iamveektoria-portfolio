"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { testimonials, siteConfig } from "@/lib/data";
import { Quote } from "lucide-react";

export default function Testimonials() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="testimonials" className="section-padding relative overflow-hidden" ref={ref}>
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] opacity-8 blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #D4007A, transparent)" }}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="font-mono text-xs text-magenta-light tracking-widest uppercase">08 / Social Proof</span>
          <div className="flex-1 h-px bg-surface-border max-w-xs" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl lg:text-6xl font-bold text-white mb-16 text-center"
        >
          The People Have<br />
          <span className="text-gradient-magenta">Spoken.</span>
        </motion.h2>

        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
              className="glass rounded-2xl p-8 border border-surface-border hover:border-magenta/20 transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              <Quote size={24} className="text-magenta/40 mb-4 flex-shrink-0" />
              <p className="font-display italic text-lg text-white leading-relaxed mb-6 flex-1">
                &ldquo;{t.quote}&rdquo;
              </p>
              <div className="border-t border-surface-border pt-5">
                <p className="font-semibold text-white text-sm">{t.author}</p>
                <p className="font-mono text-xs text-text-muted mt-0.5">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Big quote */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center py-16 border-y border-surface-border"
        >
          <p className="font-display text-3xl md:text-5xl font-bold italic text-gradient-magenta max-w-3xl mx-auto leading-tight">
            &ldquo;{siteConfig.quote}&rdquo;
          </p>
          <p className="font-mono text-sm text-text-muted mt-6">— {siteConfig.name}</p>
        </motion.div>
      </div>
    </section>
  );
}
