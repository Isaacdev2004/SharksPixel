import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function AgeVerificationModal() {
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const hasVerified = localStorage.getItem("ageVerified");
    if (!hasVerified) {
      setIsOpen(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("ageVerified", "true");
    setIsOpen(false);
  };

  const handleDecline = () => {
    window.location.href = "https://www.google.com";
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] bg-background/98 backdrop-blur-lg flex items-center justify-center p-4"
          data-testid="age-verification-modal"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="max-w-2xl w-full bg-card border border-border rounded-lg p-8 sm:p-12 text-center"
          >
            <div className="mb-8">
              <h1 className="font-serif text-3xl sm:text-4xl font-bold mb-4">
                <span className="text-foreground">FKK Club </span>
                <span className="text-primary">Sharks</span>
              </h1>
            </div>

            <div className="mb-8 space-y-4">
              <p className="text-lg text-foreground">
                Die nachfolgenden Seiten beinhalten eindeutige erotische Inhalte und sind für Minderjährige nicht geeignet.
              </p>
              <p className="text-base text-muted-foreground">
                Ich bin mindestens 18 Jahre und habe den Hinweis zur Kenntnis genommen:
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                onClick={handleAccept}
                className="hover-elevate active-elevate-2"
                data-testid="button-accept"
              >
                Eingang
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={handleDecline}
                className="hover-elevate active-elevate-2"
                data-testid="button-decline"
              >
                Verlassen
              </Button>
            </div>

            <div className="mt-8 pt-6 border-t border-border flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
              <a href="/impressum" className="hover:text-primary transition-colors" data-testid="link-modal-impressum">
                Impressum
              </a>
              <a href="/datenschutz" className="hover:text-primary transition-colors" data-testid="link-modal-datenschutz">
                Datenschutz
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
