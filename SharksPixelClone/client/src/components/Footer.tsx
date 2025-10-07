import { Link } from "wouter";
import { Mail, Phone, MapPin, Facebook, Instagram } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border" data-testid="footer">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-12">
          {/* Contact Info */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-4 text-primary">Kontakt</h3>
            <div className="space-y-3">
              <a href="tel:+496151123456" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors" data-testid="link-phone">
                <Phone size={18} />
                <span>+49 (0) 6151 123 456</span>
              </a>
              <a href="mailto:info@fkk-sharks.de" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors" data-testid="link-email">
                <Mail size={18} />
                <span>info@fkk-sharks.de</span>
              </a>
              <div className="flex items-start gap-2 text-muted-foreground">
                <MapPin size={18} className="mt-1 flex-shrink-0" />
                <span>
                  FKK Club Sharks<br />
                  Musterstraße 123<br />
                  64283 Darmstadt
                </span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-4 text-primary">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/preise" data-testid="link-footer-preise">
                  <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">Preise</span>
                </Link>
              </li>
              <li>
                <Link href="/club-infos" data-testid="link-footer-club-infos">
                  <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">Club Infos</span>
                </Link>
              </li>
              <li>
                <Link href="/galerie" data-testid="link-footer-galerie">
                  <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">Galerie</span>
                </Link>
              </li>
              <li>
                <Link href="/kontakt" data-testid="link-footer-kontakt">
                  <span className="text-muted-foreground hover:text-primary transition-colors cursor-pointer">Kontakt & Anfahrt</span>
                </Link>
              </li>
            </ul>
          </div>

          {/* Opening Hours */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-4 text-primary">Öffnungszeiten</h3>
            <div className="space-y-2 text-muted-foreground">
              <p>Mo-Do: 11:00-4:00 Uhr</p>
              <p>Fr+Sa: 10:00-5:00 Uhr</p>
              <p>So: 10:00-4:00 Uhr</p>
            </div>
          </div>

          {/* Social & Languages */}
          <div>
            <h3 className="font-serif text-xl font-semibold mb-4 text-primary">Folgen Sie uns</h3>
            <div className="flex gap-4 mb-6">
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Facebook" data-testid="link-facebook">
                <Facebook size={24} />
              </a>
              <a href="#" className="text-muted-foreground hover:text-primary transition-colors" aria-label="Instagram" data-testid="link-instagram">
                <Instagram size={24} />
              </a>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-2">Sprache:</p>
              <div className="flex flex-wrap gap-2">
                <span className="px-2 py-1 text-xs bg-primary text-primary-foreground rounded">DE</span>
                <span className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded hover-elevate cursor-pointer">EN</span>
                <span className="px-2 py-1 text-xs bg-secondary text-secondary-foreground rounded hover-elevate cursor-pointer">FR</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground text-center sm:text-left">
              © {currentYear} FKK Club Sharks. Alle Rechte vorbehalten.
            </p>
            <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
              <Link href="/impressum" data-testid="link-impressum">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">Impressum</span>
              </Link>
              <Link href="/datenschutz" data-testid="link-datenschutz">
                <span className="text-sm text-muted-foreground hover:text-primary transition-colors cursor-pointer">Datenschutz</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
