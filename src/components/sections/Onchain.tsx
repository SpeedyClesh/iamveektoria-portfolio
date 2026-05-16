"use client";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { siteConfig } from "@/lib/data";
import { Copy, ExternalLink, CheckCircle } from "lucide-react";
import { useState } from "react";

const onchainStats = [
  { label: "Network", value: "Base (L2)", color: "#0052FF" },
  { label: "Basename", value: "Iamveektoria.base.eth", color: "#0052FF" },
  { label: "Episodes", value: "57+ Base TV", color: "#D4007A" },
  { label: "Status", value: "🟢 Active Builder", color: "#00C853" },
];

const baseProjects = [
  {
    name: "Base TV",
    description: "Weekly Base ecosystem news & highlights show",
    handle: "@therealbasetv",
    link: "https://x.com/therealbasetv",
    color: "#0052FF",
  },
  {
    name: "Growth In Web3",
    description: "Community learning platform built on Base principles",
    handle: "@growthinweb3",
    link: "https://linktr.ee/growthinweb3",
    color: "#D4007A",
  },
  {
    name: "LearnOnchain",
    description: "Blockchain education platform — 10,000+ learners",
    handle: "@onchainlearn",
    link: "https://www.learnonchain.org",
    color: "#0052FF",
  },
];

export default function Onchain() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [copied, setCopied] = useState(false);

  const copyAddress = () => {
    navigator.clipboard.writeText(siteConfig.walletAddress);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="onchain" className="section-padding relative overflow-hidden bg-surface/20" ref={ref}>
      {/* Base blue glow */}
      <div
        className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full opacity-10 blur-[130px] pointer-events-none"
        style={{ background: "radial-gradient(circle, #0052FF, transparent)" }}
      />

      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-3 mb-6"
        >
          <span className="font-mono text-xs text-base-light tracking-widest uppercase">07 / Onchain</span>
          <div className="flex-1 h-px bg-surface-border max-w-xs" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* LEFT */}
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-display text-4xl lg:text-5xl font-bold text-white mb-6"
            >
              Living &amp; Building<br />
              <span className="text-gradient-base">Onchain. On Base.</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-text-secondary text-lg leading-relaxed mb-10"
            >
              Victoria isn&apos;t just talking about Base — she&apos;s building on it. From Base TV to
              LearnOnchain, her commitment to the Base ecosystem runs deep. Pay her, follow her,
              or build with her — all onchain.
            </motion.p>

            {/* Wallet card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="rounded-2xl p-6 mb-6 border border-base/30"
              style={{ background: "linear-gradient(135deg, rgba(0,82,255,0.1), rgba(0,82,255,0.03))" }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-base flex items-center justify-center">
                  <div className="w-5 h-5 rounded-sm bg-white" />
                </div>
                <div>
                  <p className="font-mono text-xs text-base-light uppercase tracking-wider">Base Network</p>
                  <p className="font-display font-semibold text-white">{siteConfig.basename}</p>
                </div>
              </div>

              <div className="bg-ink/50 rounded-xl p-4 flex items-center justify-between gap-3">
                <p className="font-mono text-xs text-text-muted truncate">{siteConfig.walletAddress}</p>
                <button
                  onClick={copyAddress}
                  className="flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-lg bg-base/20 text-base-light hover:bg-base/30 transition-colors duration-200 flex-shrink-0"
                >
                  {copied ? <CheckCircle size={12} className="text-green-400" /> : <Copy size={12} />}
                  {copied ? "Copied!" : "Copy"}
                </button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <a
                  href={`https://basescan.org/address/${siteConfig.walletAddress}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl border border-base/30 text-base-light text-sm font-medium hover:bg-base/10 transition-colors duration-300"
                >
                  <ExternalLink size={13} />
                  View on Basescan
                </a>
                <a
                  href={`https://www.base.org/name/iamveektoria`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 py-3 rounded-xl bg-base text-white text-sm font-medium hover:bg-base-light transition-colors duration-300"
                >
                  Pay on Base
                </a>
              </div>
            </motion.div>

            {/* Onchain stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-2 gap-3"
            >
              {onchainStats.map((stat) => (
                <div key={stat.label} className="glass rounded-xl p-4 border border-surface-border">
                  <p className="font-mono text-xs text-text-muted uppercase tracking-wider mb-2">{stat.label}</p>
                  <p className="font-display font-semibold text-white text-sm" style={{ color: stat.color === "#00C853" ? stat.color : undefined }}>
                    {stat.value}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* RIGHT — Base Projects */}
          <div>
            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="font-mono text-xs text-text-muted uppercase tracking-widest mb-6"
            >
              Base Ecosystem Contributions
            </motion.p>

            <div className="flex flex-col gap-4">
              {baseProjects.map((project, i) => (
                <motion.a
                  key={project.name}
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: 30 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.4 + i * 0.12 }}
                  className="group flex items-center gap-5 p-5 rounded-2xl border border-surface-border hover:border-opacity-60 transition-all duration-300 hover:-translate-x-1 bg-surface/50"
                  style={{ borderColor: `${project.color}20` }}
                >
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${project.color}20`, border: `1px solid ${project.color}40` }}
                  >
                    <div className="w-5 h-5 rounded-sm" style={{ background: project.color }} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-display font-semibold text-white mb-0.5">{project.name}</p>
                    <p className="font-mono text-xs mb-1" style={{ color: project.color }}>{project.handle}</p>
                    <p className="text-text-muted text-xs leading-relaxed">{project.description}</p>
                  </div>
                  <ExternalLink size={14} className="text-text-muted group-hover:text-white transition-colors flex-shrink-0" />
                </motion.a>
              ))}
            </div>

            {/* Zora placeholder */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="mt-6 rounded-2xl p-6 border border-dashed border-surface-border text-center"
            >
              <p className="font-mono text-xs text-text-muted uppercase tracking-widest mb-2">NFT Gallery</p>
              <p className="text-text-secondary text-sm">Zora collection coming soon — check back.</p>
              <a
                href="https://zora.co/invite/iamveektoria"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-3 text-magenta-light text-sm font-medium hover:underline"
              >
                Visit Zora Profile <ExternalLink size={12} />
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
