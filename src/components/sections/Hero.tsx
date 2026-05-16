"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";
import { ArrowDown, ExternalLink } from "lucide-react";
import { siteConfig, stats } from "@/lib/data";

const roles = [
  "Web3 Educator",
  "KOL & Founder",
  "Career Coach",
  "Base Advocate",
  "Community Builder",
];

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      ref={ref}
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden"
    >
      {/* Background atmosphere */}
      <div className="absolute inset-0 z-0">
        <div
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full opacity-20 blur-[120px]"
          style={{ background: "radial-gradient(circle, #D4007A 0%, transparent 70%)" }}
        />
        <div
          className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full opacity-15 blur-[100px]"
          style={{ background: "radial-gradient(circle, #0052FF 0%, transparent 70%)" }}
        />
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: "60px 60px",
          }}
        />
      </div>

      <motion.div
        style={{ y, opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 pt-32 pb-20"
      >
        <div className="grid lg:grid-cols-2 gap-16 items-center min-h-[80vh]">
          {/* LEFT — Text Content */}
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="inline-flex items-center gap-2 mb-8 w-fit"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-magenta opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-magenta" />
              </span>
              <span className="font-mono text-xs text-text-secondary tracking-widest uppercase">
                Available for Collaborations
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-display text-5xl sm:text-6xl xl:text-7xl font-bold leading-[1.05] mb-6"
            >
              <span className="text-white block">The World&apos;s</span>
              <span className="text-gradient-magenta block">Best Web3</span>
              <span className="text-white block">Educator.</span>
            </motion.h1>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="flex flex-wrap gap-2 mb-8"
            >
              {roles.map((role, i) => (
                <span
                  key={role}
                  className="px-3 py-1 rounded-full text-xs font-mono font-medium border"
                  style={{
                    borderColor: i % 2 === 0 ? "rgba(212,0,122,0.3)" : "rgba(0,82,255,0.3)",
                    color: i % 2 === 0 ? "#FF2D9B" : "#3D7FFF",
                    background: i % 2 === 0 ? "rgba(212,0,122,0.08)" : "rgba(0,82,255,0.08)",
                  }}
                >
                  {role}
                </span>
              ))}
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-text-secondary text-lg leading-relaxed mb-10 max-w-lg"
            >
              Helping SMMs, CMs & Marketers get paid in Web3. Founder of{" "}
              <span className="text-magenta-light font-medium">Growth In Web3</span> &{" "}
              <span className="text-base-light font-medium">Base TV</span>.
              Building the future onchain.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="flex flex-wrap items-center gap-4"
            >
              <a
                href="#services"
                className="group relative px-8 py-4 bg-magenta text-white font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-magenta hover:scale-105"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Work With Me <ExternalLink size={16} />
                </span>
                <div className="absolute inset-0 bg-magenta-light opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </a>
              <a
                href="#projects"
                className="px-8 py-4 border border-surface-border text-white font-semibold rounded-full hover:border-magenta hover:text-magenta-light transition-all duration-300"
              >
                View Projects
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="grid grid-cols-4 gap-6 mt-14 pt-10 border-t border-surface-border"
            >
              {stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-2xl font-display font-bold text-white">{stat.value}</p>
                  <p className="text-text-muted text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, x: 40 }}
            animate={{ opacity: 1, scale: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <div
                className="w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] rounded-full border border-magenta/20 animate-spin-slow"
                style={{ background: "conic-gradient(from 0deg, transparent 0deg, rgba(212,0,122,0.1) 90deg, transparent 180deg)" }}
              />
            </div>
            <div
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full blur-[80px] opacity-40"
              style={{ background: "radial-gradient(circle, #D4007A, transparent)" }}
            />
            <div className="relative w-[320px] h-[420px] lg:w-[400px] lg:h-[520px]">
              <div className="absolute inset-0 rounded-3xl overflow-hidden gradient-border">
                <Image
                  src="/images/pfp.jpg"
                  alt="Victoria Enebeli — Web3 Educator & Founder"
                  fill
                  priority
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 320px, 400px"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent" />
              </div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 1 }}
                className="absolute -bottom-5 -left-5 glass rounded-2xl px-5 py-4 shadow-card"
              >
                <p className="font-display font-semibold text-white text-base">Victoria Enebeli</p>
                <p className="font-mono text-xs text-magenta-light mt-0.5">{siteConfig.basename}</p>
              </motion.div>
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 1.2, type: "spring" }}
                className="absolute -top-4 -right-4 glass rounded-xl px-4 py-3 shadow-base"
              >
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-sm bg-base-DEFAULT" />
                  <span className="font-mono text-xs text-base-light font-medium">Base Builder</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="font-mono text-xs text-text-muted tracking-widest uppercase">Scroll</span>
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>
            <ArrowDown size={16} className="text-text-muted" />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Marquee ticker */}
      <div className="relative z-10 border-y border-surface-border py-4 overflow-hidden bg-ink/50 backdrop-blur-sm">
        <div className="marquee-content flex items-center gap-16 text-text-muted font-mono text-xs uppercase tracking-widest">
          {[
            "Web3 Educator","Base Advocate","Growth In Web3","Base TV","KOL",
            "Community Manager","Career Coach","Mathematician","Polygon Advocate","DeFi Expert","Content Creator",
            "Web3 Educator","Base Advocate","Growth In Web3","Base TV","KOL",
            "Community Manager","Career Coach","Mathematician","Polygon Advocate","DeFi Expert","Content Creator",
          ].map((item, i) => (
            <span key={i} className="flex items-center gap-16 whitespace-nowrap">
              {item}
              <span className="w-1 h-1 rounded-full bg-magenta inline-block" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
