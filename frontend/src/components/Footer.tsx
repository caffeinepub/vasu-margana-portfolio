import { Heart } from 'lucide-react';

export default function Footer() {
  const year = new Date().getFullYear();
  const appId = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'vasu-margana-portfolio'
  );

  return (
    <footer className="border-t border-white/5 py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-muted-foreground text-sm">
          <span className="font-display font-semibold text-foreground">VM</span>
          <span className="text-white/20">·</span>
          <span>© {year} Vasu Margana. All rights reserved.</span>
        </div>

        <div className="flex items-center gap-1.5 text-muted-foreground text-sm">
          <span>Built with</span>
          <Heart size={13} className="text-teal fill-teal" />
          <span>using</span>
          <a
            href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal hover:text-teal-bright transition-colors font-medium"
          >
            caffeine.ai
          </a>
        </div>
      </div>
    </footer>
  );
}
