"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { speaking } from "@/lib/data";
import { MapPin, Calendar, Mic, Mail } from "lucide-react";

export default function Speaking() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="speaking" className="section-padding relative overflow-hidden" ref={ref}>
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] opacity-10 blur-[100px] pointer-events-none"
        style={{ background: "radial-gradient(ellipse, #0052FF, transparent)" }}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="font-mono text-xs text-magenta-light tracking-widest uppercase">04 / Speaking</span>
          <div className="flex-1 h-px bg-surface-border max-w-xs" />
        </motion.div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl lg:text-6xl font-bold text-white"
          >
            On Stages.<br />
            <span className="text-gradient-base">Across the World.</span>
          </motion.h2>
          <motion.a
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            href="mailto:hello@iamveektoria.com"
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-magenta text-magenta-light hover:bg-magenta hover:text-white transition-all duration-300 text-sm font-medium self-start lg:self-auto whitespace-nowrap"
          >
            <Mail size={15} />
            Book Me to Speak
          </motion.a>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {speaking.map((event, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
              className={`group relative rounded-2xl overflow-hidden border transition-all duration-500 hover:-translate-y-2 ${
                event.featured ? "border-magenta/30" : "border-surface-border"
              }`}
            >
              {/* Featured badge */}
              {event.featured && (
                <div className="absolute top-4 right-4 z-10">
                  <span className="font-mono text-xs bg-magenta text-white px-3 py-1 rounded-full uppercase tracking-wider">
                    Featured
                  </span>
                </div>
              )}

              {/* Image or gradient */}
              {event.image ? (
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={event.image}
                    alt={event.event}
                    fill
                    className="object-cover object-top group-hover:scale-105 transition-transform duration-700"
                    sizes="400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
                </div>
              ) : (
                <div className="h-40 flex items-center justify-center bg-surface-raised">
                  <Mic size={40} className="text-magenta/40" />
                </div>
              )}

              <div className="p-6 bg-surface">
                <div className="flex items-center gap-2 mb-3">
                  <span className="font-mono text-xs text-magenta-light uppercase tracking-widest px-2 py-1 bg-magenta/10 rounded-full">
                    {event.role}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-4">{event.event}</h3>
                <div className="flex flex-col gap-2 mb-4">
                  <div className="flex items-center gap-2 text-text-muted text-sm">
                    <MapPin size={13} className="text-magenta-light flex-shrink-0" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-2 text-text-muted text-sm">
                    <Calendar size={13} className="text-base-light flex-shrink-0" />
                    <span>{event.date}</span>
                  </div>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed">{event.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA Banner */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="mt-12 rounded-2xl p-10 text-center relative overflow-hidden"
          style={{ background: "linear-gradient(135deg, rgba(212,0,122,0.1), rgba(0,82,255,0.1))" }}
        >
          <div className="absolute inset-0 border border-magenta/20 rounded-2xl" />
          <Mic size={32} className="text-magenta-light mx-auto mb-4" />
          <h3 className="font-display text-2xl font-bold text-white mb-3">
            Want Victoria at Your Event?
          </h3>
          <p className="text-text-secondary mb-6 max-w-md mx-auto">
            From conference stages to online panels — Victoria brings energy, expertise, and real insights to every room.
          </p>
          <a
            href="mailto:hello@iamveektoria.com"
            className="inline-flex items-center gap-2 px-8 py-4 bg-magenta text-white font-semibold rounded-full hover:shadow-magenta hover:scale-105 transition-all duration-300"
          >
            <Mail size={16} />
            Send a Speaking Request
          </a>
        </motion.div>
      </div>
    </section>
  );
}
