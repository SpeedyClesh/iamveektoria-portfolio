import { siteConfig, socialLinks } from "@/lib/data";
import { Twitter, Youtube, Linkedin, Github, Instagram } from "lucide-react";

const footerLinks = [
  { label: "X (Twitter)", href: socialLinks.twitter, Icon: Twitter },
  { label: "YouTube", href: socialLinks.youtube, Icon: Youtube },
  { label: "LinkedIn", href: socialLinks.linkedin, Icon: Linkedin },
  { label: "GitHub", href: socialLinks.github, Icon: Github },
  { label: "Instagram", href: socialLinks.instagram, Icon: Instagram },
];

export default function Footer() {
  return (
    <footer className="border-t border-surface-border bg-ink">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-16">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Brand */}
          <div className="text-center md:text-left">
            <p className="font-display text-2xl font-semibold text-white mb-1">
              Victoria Enebeli
            </p>
            <p className="text-text-muted text-sm font-mono">
              {siteConfig.basename}
            </p>
          </div>

          {/* Quote */}
          <p className="font-display italic text-lg text-text-secondary text-center">
            &ldquo;{siteConfig.quote}&rdquo;
          </p>

          {/* Socials */}
          <div className="flex items-center gap-4">
            {footerLinks.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="w-10 h-10 rounded-full border border-surface-border flex items-center justify-center text-text-muted hover:text-magenta-light hover:border-magenta transition-all duration-300"
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-surface-border flex flex-col md:flex-row items-center justify-between gap-4 text-text-muted text-sm">
          <p>© {new Date().getFullYear()} Victoria Enebeli. All rights reserved.</p>
          <p className="font-mono text-xs">
            Built with ❤️ on{" "}
            <span className="text-base-light">Base</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
