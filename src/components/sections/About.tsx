"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { siteConfig } from "@/lib/data";
import { MapPin, GraduationCap, Heart } from "lucide-react";

const skills = [
  { label: "Web3 Education", level: 98, color: "#D4007A" },
  { label: "Community Management", level: 95, color: "#D4007A" },
  { label: "Content Creation & KOL", level: 93, color: "#0052FF" },
  { label: "DeFi & Blockchain", level: 90, color: "#0052FF" },
  { label: "Career Coaching", level: 88, color: "#D4007A" },
  { label: "AI Tools & Automation", level: 85, color: "#0052FF" },
  { label: "Frontend Development", level: 72, color: "#D4007A" },
  { label: "Research & Strategy", level: 94, color: "#0052FF" },
];

const facts = [
  { icon: MapPin, label: "Location", value: "United Kingdom 🇬🇧" },
  { icon: GraduationCap, label: "Education", value: "BSc Mathematics — FUPRE" },
  { icon: Heart, label: "Passion", value: "Empowering people through Web3" },
];

export default function About() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" className="section-padding relative overflow-hidden" ref={ref}>
      <div
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-10 blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #D4007A, transparent)" }}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-16"
        >
          <span className="font-mono text-xs text-magenta-light tracking-widest uppercase">01 / About</span>
          <div className="flex-1 h-px bg-surface-border max-w-xs" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* LEFT — Images */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative w-full max-w-[440px] aspect-[3/4] rounded-3xl overflow-hidden">
              <Image
                src="/images/headshot1.jpg"
                alt="Victoria Enebeli"
                fill
                className="object-cover object-top"
                sizes="440px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <p className="font-display italic text-xl text-white leading-snug">
                  &ldquo;{siteConfig.quote}&rdquo;
                </p>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -bottom-8 -right-4 w-44 h-56 rounded-2xl overflow-hidden border-2 border-ink shadow-card"
            >
              <Image
                src="/images/lifestyle-london.jpg"
                alt="Victoria in London"
                fill
                className="object-cover object-center"
                sizes="176px"
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 }}
              className="absolute -top-6 -right-4 glass rounded-2xl p-4 shadow-magenta-sm"
            >
              <p className="font-display text-3xl font-bold text-gradient-magenta">4+</p>
              <p className="font-mono text-xs text-text-muted mt-1">Years in Web3</p>
            </motion.div>
          </motion.div>

          {/* RIGHT — Content */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl lg:text-5xl font-bold text-white leading-tight mb-8"
            >
              From Warri to the World —<br />
              <span className="text-gradient-magenta">Building Loud.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-text-secondary text-lg leading-relaxed mb-6"
            >
              {siteConfig.bio}
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-text-secondary leading-relaxed mb-10"
            >
              I hold a BSc in Mathematics from the Federal University of Petroleum Resources (FUPRE) —
              which means I approach Web3 not just with passion, but with analytical precision.
              Numbers, patterns, systems — Web3 is just math with better incentives.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-col gap-3 mb-12"
            >
              {facts.map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-lg bg-surface-raised border border-surface-border flex items-center justify-center flex-shrink-0">
                    <Icon size={15} className="text-magenta-light" />
                  </div>
                  <div>
                    <span className="font-mono text-xs text-text-muted uppercase tracking-wider mr-3">{label}</span>
                    <span className="text-text-secondary text-sm">{value}</span>
                  </div>
                </div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <p className="font-mono text-xs text-text-muted uppercase tracking-widest mb-6">Core Competencies</p>
              <div className="flex flex-col gap-4">
                {skills.map((skill, i) => (
                  <div key={skill.label}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-text-secondary font-medium">{skill.label}</span>
                      <span className="font-mono text-xs text-text-muted">{skill.level}%</span>
                    </div>
                    <div className="h-1 bg-surface-raised rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: `${skill.level}%` } : {}}
                        transition={{ duration: 1, delay: 0.6 + i * 0.08, ease: "easeOut" }}
                        className="h-full rounded-full"
                        style={{ background: skill.color }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
