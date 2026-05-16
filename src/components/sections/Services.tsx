"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { services } from "@/lib/data";
import { Megaphone, Users, GraduationCap, Target, ArrowRight } from "lucide-react";

const iconMap: Record<string, React.ElementType> = {
  Megaphone,
  Users,
  GraduationCap,
  Target,
};

export default function Services() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="services" className="section-padding relative overflow-hidden bg-surface/20" ref={ref}>
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full opacity-8 blur-[140px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #D4007A, transparent)" }}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="font-mono text-xs text-magenta-light tracking-widest uppercase">05 / Hire Me</span>
          <div className="flex-1 h-px bg-surface-border max-w-xs" />
        </motion.div>

        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-display text-4xl lg:text-6xl font-bold text-white"
          >
            Let&apos;s Build<br />
            <span className="text-gradient-magenta">Together.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-text-secondary max-w-sm"
          >
            Whether you need a KOL, a community strategist, or a blockchain educator —
            Victoria delivers results, not just content.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mb-16">
          {services.map((service, i) => {
            const Icon = iconMap[service.icon] || Megaphone;
            return (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.2 + i * 0.12 }}
                className="group glass rounded-2xl p-8 border border-surface-border hover:border-magenta/30 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-12 h-12 rounded-xl bg-magenta/10 border border-magenta/20 flex items-center justify-center group-hover:bg-magenta/20 transition-colors duration-300">
                    <Icon size={20} className="text-magenta-light" />
                  </div>
                  <span className="font-mono text-xs text-text-muted bg-surface-raised px-3 py-1.5 rounded-full">
                    {service.price}
                  </span>
                </div>
                <h3 className="font-display text-xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-text-secondary text-sm leading-relaxed mb-6">{service.description}</p>
                <div className="flex items-center gap-2 text-magenta-light text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Get in touch</span>
                  <ArrowRight size={14} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Contact block */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="rounded-2xl overflow-hidden"
          style={{ background: "linear-gradient(135deg, #D4007A 0%, #2D0020 50%, #001A66 100%)" }}
        >
          <div className="p-10 md:p-14 grid md:grid-cols-2 gap-10 items-center">
            <div>
              <p className="font-mono text-xs text-white/60 uppercase tracking-widest mb-4">Ready to work together?</p>
              <h3 className="font-display text-3xl md:text-4xl font-bold text-white mb-4">
                Drop the Message.<br />Let&apos;s Make It Happen.
              </h3>
              <p className="text-white/70 leading-relaxed">
                From KOL campaigns to community builds to Web3 education programs —
                if you&apos;re serious about growing in Web3, Victoria is the partner you need.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <a
                href="https://x.com/iamveektoria_"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-6 py-4 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium transition-all duration-300 group"
              >
                <span>DM on X (Twitter)</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://t.me/Iamveektoriaa"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-6 py-4 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium transition-all duration-300 group"
              >
                <span>Message on Telegram</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="https://linktr.ee/growthinweb3"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between px-6 py-4 bg-white/10 hover:bg-white/20 rounded-xl text-white font-medium transition-all duration-300 group"
              >
                <span>Join Growth In Web3</span>
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
