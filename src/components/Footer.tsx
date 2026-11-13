import { Instagram } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-16 px-6">
      <div className="max-w-5xl mx-auto text-center">
        <h2 className="font-display text-3xl md:text-4xl font-bold mb-2">
          <span className="text-gold-gradient">TheGurlStylez</span>
        </h2>
        <p className="font-accent text-lg italic text-muted-foreground mb-8">
          "Where That Girl Styles You"
        </p>

        <div className="flex justify-center gap-6 mb-8">
          <a
            href="https://www.instagram.com/thegurlstylez_/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
            aria-label="Instagram"
          >
            <Instagram size={20} />
          </a>
          <a
            href="https://uk.pinterest.com/thegurlstylez_/"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
            aria-label="Pinterest"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M12 0a12 12 0 0 0-4.37 23.17c-.1-.94-.2-2.4.04-3.44l1.4-5.96s-.36-.72-.36-1.78c0-1.66.97-2.9 2.17-2.9 1.02 0 1.52.77 1.52 1.7 0 1.03-.66 2.57-.99 4-.28 1.2.6 2.17 1.78 2.17 2.13 0 3.77-2.25 3.77-5.5 0-2.87-2.06-4.88-5.01-4.88-3.42 0-5.42 2.56-5.42 5.2 0 1.03.4 2.13.89 2.73a.36.36 0 0 1 .08.34l-.33 1.36c-.05.22-.18.27-.4.16-1.5-.7-2.43-2.9-2.43-4.66 0-3.81 2.76-7.3 7.97-7.3 4.18 0 7.43 2.98 7.43 6.97 0 4.16-2.62 7.5-6.26 7.5-1.22 0-2.37-.64-2.77-1.39l-.75 2.87c-.27 1.06-1.01 2.38-1.5 3.18A12 12 0 1 0 12 0z" />
            </svg>
          </a>
          <a
            href="https://www.tiktok.com/@thegurlstylez_"
            target="_blank"
            rel="noopener noreferrer"
            className="w-12 h-12 border border-border flex items-center justify-center hover:border-primary hover:text-primary transition-colors"
            aria-label="TikTok"
          >
            <svg viewBox="0 0 24 24" className="w-5 h-5 fill-current">
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.75a8.18 8.18 0 0 0 4.76 1.52V6.84a4.84 4.84 0 0 1-1-.15z" />
            </svg>
          </a>
        </div>

        <div className="w-16 h-[1px] bg-gold-gradient mx-auto mb-6" />

        <p className="font-body text-xs text-muted-foreground">
          © {new Date().getFullYear()} TheGurlStylez. All rights reserved.
        </p>
        <p className="font-body text-xs text-muted-foreground mt-1">
          Personal: <a href="https://www.instagram.com/mslizzyx/" target="_blank" rel="noopener noreferrer" className="text-primary hover:text-gold-light transition-colors">@mslizzyx</a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
