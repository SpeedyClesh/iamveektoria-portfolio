"use client";
import { motion } from "framer-motion";
import Image from "next/image";
import { useInView } from "react-intersection-observer";
import { projects } from "@/lib/data";
import { ExternalLink, Lock } from "lucide-react";

export default function Projects() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="projects" className="section-padding relative overflow-hidden" ref={ref}>
      <div
        className="absolute bottom-0 left-0 w-[600px] h-[400px] rounded-full opacity-10 blur-[140px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #0052FF, transparent)" }}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="font-mono text-xs text-magenta-light tracking-widest uppercase">02 / Projects</span>
          <div className="flex-1 h-px bg-surface-border max-w-xs" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl lg:text-6xl font-bold text-white mb-4"
        >
          What I&apos;m Building.
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-text-secondary text-lg mb-16 max-w-xl"
        >
          Four ventures, one mission — making Web3 accessible, profitable, and unstoppable.
        </motion.p>

        {/* Featured projects — big cards */}
        <div className="grid lg:grid-cols-2 gap-6 mb-6">
          {projects.filter(p => p.featured).map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.2 + i * 0.15 }}
              className="group relative rounded-2xl overflow-hidden border border-surface-border bg-surface hover:border-opacity-50 transition-all duration-500 hover:-translate-y-1"
              style={{ borderColor: `${project.color}30` }}
            >
              {/* Banner */}
              {project.banner && (
                <div className="relative h-48 overflow-hidden">
                  <Image
                    src={project.banner}
                    alt={project.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="600px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-transparent to-surface" />
                </div>
              )}
              {!project.banner && (
                <div
                  className="h-48 flex items-center justify-center"
                  style={{ background: `linear-gradient(135deg, ${project.accent}, ${project.color}20)` }}
                >
                  {project.logo && (
                    <div className="relative w-32 h-16">
                      <Image src={project.logo} alt={project.name} fill className="object-contain" sizes="128px" />
                    </div>
                  )}
                </div>
              )}

              <div className="p-7">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <div className="flex items-center gap-3 mb-2">
                      {project.logo && !project.banner && null}
                      <div>
                        <p className="font-mono text-xs uppercase tracking-widest mb-1" style={{ color: project.color }}>
                          {project.role}
                        </p>
                        <h3 className="font-display text-2xl font-bold text-white">{project.name}</h3>
                      </div>
                    </div>
                    <p className="font-mono text-xs text-text-muted">{project.handle}</p>
                  </div>
                  {project.link && (
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 rounded-full border border-surface-border flex items-center justify-center text-text-muted hover:text-white hover:border-white transition-all duration-300 flex-shrink-0"
                    >
                      <ExternalLink size={15} />
                    </a>
                  )}
                </div>

                <p className="font-display italic text-sm mb-4" style={{ color: project.color }}>
                  &ldquo;{project.tagline}&rdquo;
                </p>
                <p className="text-text-secondary text-sm leading-relaxed">{project.description}</p>

                {/* Color accent bar */}
                <div className="mt-6 h-0.5 rounded-full" style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Coming Soon card — Syndicate Web */}
        {projects.filter(p => p.comingSoon).map((project, i) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.7 }}
            className="relative rounded-2xl overflow-hidden border border-magenta/20 p-8"
            style={{ background: "linear-gradient(135deg, rgba(212,0,122,0.05), rgba(13,13,13,0.9))" }}
          >
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-magenta/20 border border-magenta/30 flex items-center justify-center">
                    <Lock size={14} className="text-magenta-light" />
                  </div>
                  <span className="font-mono text-xs text-magenta-light uppercase tracking-widest">Stealth Mode</span>
                </div>
                <h3 className="font-display text-2xl font-bold text-white mb-2">{project.name}</h3>
                <p className="font-mono text-xs text-text-muted mb-3">{project.handle}</p>
                <p className="text-text-secondary text-sm leading-relaxed max-w-xl">{project.description}</p>
              </div>
              <div className="glass rounded-2xl px-8 py-6 text-center flex-shrink-0">
                <p className="font-display text-4xl font-bold text-gradient-magenta mb-1">🔒</p>
                <p className="font-mono text-xs text-text-muted uppercase tracking-widest mt-2">Coming Soon</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
