import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";

export function CookieBanner() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasConsent = localStorage.getItem("cookieConsent");
    if (!hasConsent) {
      setTimeout(() => setIsOpen(true), 1000);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookieConsent", "true");
    setIsOpen(false);
  };

  const handleClose = () => {
    localStorage.setItem("cookieConsent", "true");
    setIsOpen(false);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-0 left-0 right-0 z-50 p-4 sm:p-6"
          data-testid="cookie-banner"
        >
          <div className="max-w-7xl mx-auto bg-card border border-border rounded-lg p-6 shadow-xl">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-sm text-foreground mb-4">
                  Diese Website benutzt Cookies. Wenn du die Website weiter nutzt, gehen wir von deinem Einverständnis aus.
                </p>
                <div className="flex flex-wrap gap-3">
                  <Button
                    onClick={handleAccept}
                    size="sm"
                    className="hover-elevate active-elevate-2"
                    data-testid="button-accept-cookies"
                  >
                    OK
                  </Button>
                  <a href="/impressum" className="text-sm text-primary hover:underline flex items-center" data-testid="link-cookie-impressum">
                    Impressum
                  </a>
                  <a href="/datenschutz" className="text-sm text-primary hover:underline flex items-center" data-testid="link-cookie-datenschutz">
                    Datenschutz
                  </a>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="text-muted-foreground hover:text-foreground transition-colors"
                aria-label="Close banner"
                data-testid="button-close-cookie"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
