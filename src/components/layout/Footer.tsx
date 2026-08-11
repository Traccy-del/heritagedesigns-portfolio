import Link from "next/link";
import { siteConfig } from "@/content/site";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative mt-8">
      <div className="shimmer-line mb-0" />
      <div className="glass-strong border-t border-white/10">
        <Container className="py-16 lg:py-20">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
            <div className="lg:col-span-2">
              <Link href="/" className="font-display text-3xl tracking-tight gradient-text">
                {siteConfig.name}
              </Link>
              <p className="mt-4 max-w-md text-muted leading-relaxed text-sm">
                {siteConfig.tagline} Ecommerce, automation, and CRM systems — designed with heritage.
              </p>
              <p className="mt-4 text-xs text-muted/60 uppercase tracking-widest">
                Founded by {siteConfig.founder.name}
              </p>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-accent">Work</h4>
              <ul className="space-y-2">
                {[
                  { href: "/work", label: "All Projects" },
                  { href: "/work/ecommerce", label: "Ecommerce" },
                  { href: "/work/automation", label: "Automation" },
                  { href: "/work/crm", label: "CRM" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted hover:text-accent transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-xs font-bold uppercase tracking-widest mb-4 text-accent">Connect</h4>
              <ul className="space-y-2">
                {[
                  { href: "/about", label: "About" },
                  { href: "/services", label: "Services" },
                  { href: "/insights", label: "Insights" },
                  { href: "/contact", label: "Contact" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="text-sm text-muted hover:text-accent transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
                <li>
                  <a href={`mailto:${siteConfig.email}`} className="text-sm text-muted hover:text-accent transition-colors">
                    {siteConfig.email}
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between gap-4 text-xs text-muted/60">
            <p>&copy; {currentYear} {siteConfig.name}. All rights reserved.</p>
            <div className="flex gap-6">
              <a href={siteConfig.social.linkedin} target="_blank" rel="me noopener noreferrer" className="hover:text-accent transition-colors uppercase tracking-widest">LinkedIn</a>
              <a href={siteConfig.social.github} target="_blank" rel="me noopener noreferrer" className="hover:text-accent transition-colors uppercase tracking-widest">GitHub</a>
              <a href={siteConfig.social.twitter} target="_blank" rel="me noopener noreferrer" className="hover:text-accent transition-colors uppercase tracking-widest">Twitter</a>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}
