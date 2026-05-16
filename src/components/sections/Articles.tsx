"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { articles, socialLinks } from "@/lib/data";
import { ArrowRight, BookOpen, Clock } from "lucide-react";

const contentPillars = [
  { label: "Web3 Opportunities", emoji: "💰", desc: "Verified stipends, internships & ambassador programs" },
  { label: "AI Tools & Automation", emoji: "🤖", desc: "Platforms tested personally before sharing" },
  { label: "Career Coaching", emoji: "🎯", desc: "CV tips, positioning & landing Web3 roles" },
  { label: "Base TV Episodes", emoji: "📺", desc: "Weekly Base ecosystem news & highlights" },
  { label: "DeFi & Markets", emoji: "📊", desc: "Insights on crypto finance & market movements" },
  { label: "UK Relocation", emoji: "🇬🇧", desc: "Practical advice for Nigerians moving to the UK" },
];

export default function Articles() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="content" className="section-padding relative overflow-hidden" ref={ref}>
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[400px] rounded-full opacity-8 blur-[120px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #0052FF, transparent)" }}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="font-mono text-xs text-magenta-light tracking-widest uppercase">06 / Content</span>
          <div className="flex-1 h-px bg-surface-border max-w-xs" />
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-4xl lg:text-6xl font-bold text-white mb-4"
        >
          Alpha. Education.<br />
          <span className="text-gradient-base">Real Talk.</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-text-secondary text-lg mb-16 max-w-xl"
        >
          Victoria only shares what she&apos;s tested. Every piece of content is verified, valuable, and built to get you results.
        </motion.p>

        {/* Content Pillars */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-16">
          {contentPillars.map((pillar, i) => (
            <motion.div
              key={pillar.label}
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.08 }}
              className="glass rounded-xl p-5 border border-surface-border hover:border-magenta/30 transition-all duration-300 group"
            >
              <span className="text-2xl block mb-3">{pillar.emoji}</span>
              <h3 className="font-display font-semibold text-white mb-2">{pillar.label}</h3>
              <p className="text-text-muted text-sm">{pillar.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Articles */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="font-mono text-xs text-text-muted uppercase tracking-widest mb-6"
        >
          Technical Writing
        </motion.p>
        <div className="grid md:grid-cols-2 gap-6 mb-10">
          {articles.map((article, i) => (
            <motion.a
              key={article.title}
              href={article.link}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.6 + i * 0.12 }}
              className="group glass rounded-2xl p-7 border border-surface-border hover:border-magenta/30 transition-all duration-300 hover:-translate-y-1 block"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs text-magenta-light bg-magenta/10 px-3 py-1 rounded-full">
                  {article.tag}
                </span>
                <div className="flex items-center gap-2 text-text-muted text-xs">
                  <Clock size={11} />
                  <span>{article.readTime}</span>
                </div>
              </div>
              <h3 className="font-display text-lg font-semibold text-white mb-3 group-hover:text-magenta-light transition-colors duration-300">
                {article.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-4">{article.excerpt}</p>
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-text-muted">{article.date}</span>
                <div className="flex items-center gap-1 text-magenta-light text-sm opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span>Read</span>
                  <ArrowRight size={13} />
                </div>
              </div>
            </motion.a>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="flex flex-wrap gap-4"
        >
          <a
            href={socialLinks.hashnode}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-surface-border rounded-full text-text-secondary hover:text-white hover:border-magenta transition-all duration-300 text-sm font-medium"
          >
            <BookOpen size={15} />
            Read All Articles on Hashnode
          </a>
          <a
            href={socialLinks.youtube}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-6 py-3 border border-surface-border rounded-full text-text-secondary hover:text-white hover:border-base transition-all duration-300 text-sm font-medium"
          >
            Watch on YouTube
            <ArrowRight size={14} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
