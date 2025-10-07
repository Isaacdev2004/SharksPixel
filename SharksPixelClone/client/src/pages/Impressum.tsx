import { motion } from "framer-motion";

export default function Impressum() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 sm:py-24 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-8" data-testid="text-page-title">Impressum</h1>

            <div className="prose prose-invert max-w-none">
              <h2 className="font-serif text-2xl font-semibold mb-4">Angaben gemäß § 5 TMG</h2>
              <p className="mb-6">
                FKK Club Sharks GmbH<br />
                Musterstraße 123<br />
                64283 Darmstadt<br />
                Deutschland
              </p>

              <h2 className="font-serif text-2xl font-semibold mb-4 mt-8">Vertreten durch</h2>
              <p className="mb-6">
                Geschäftsführer: Max Mustermann
              </p>

              <h2 className="font-serif text-2xl font-semibold mb-4 mt-8">Kontakt</h2>
              <p className="mb-6">
                Telefon: +49 (0) 6151 123 456<br />
                E-Mail: info@fkk-sharks.de
              </p>

              <h2 className="font-serif text-2xl font-semibold mb-4 mt-8">Registereintrag</h2>
              <p className="mb-6">
                Eintragung im Handelsregister<br />
                Registergericht: Amtsgericht Darmstadt<br />
                Registernummer: HRB 12345
              </p>

              <h2 className="font-serif text-2xl font-semibold mb-4 mt-8">Umsatzsteuer-ID</h2>
              <p className="mb-6">
                Umsatzsteuer-Identifikationsnummer gemäß §27 a Umsatzsteuergesetz:<br />
                DE123456789
              </p>

              <h2 className="font-serif text-2xl font-semibold mb-4 mt-8">Haftungsausschluss</h2>
              <h3 className="font-serif text-xl font-medium mb-3 mt-6">Haftung für Inhalte</h3>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Die Inhalte unserer Seiten wurden mit größter Sorgfalt erstellt. Für die Richtigkeit, Vollständigkeit und 
                Aktualität der Inhalte können wir jedoch keine Gewähr übernehmen. Als Diensteanbieter sind wir gemäß § 7 Abs.1 TMG 
                für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich.
              </p>

              <h3 className="font-serif text-xl font-medium mb-3 mt-6">Haftung für Links</h3>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Unser Angebot enthält Links zu externen Webseiten Dritter, auf deren Inhalte wir keinen Einfluss haben. 
                Deshalb können wir für diese fremden Inhalte auch keine Gewähr übernehmen. Für die Inhalte der verlinkten Seiten 
                ist stets der jeweilige Anbieter oder Betreiber der Seiten verantwortlich.
              </p>

              <h3 className="font-serif text-xl font-medium mb-3 mt-6">Urheberrecht</h3>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Die durch die Seitenbetreiber erstellten Inhalte und Werke auf diesen Seiten unterliegen dem deutschen Urheberrecht. 
                Die Vervielfältigung, Bearbeitung, Verbreitung und jede Art der Verwertung außerhalb der Grenzen des Urheberrechtes 
                bedürfen der schriftlichen Zustimmung des jeweiligen Autors bzw. Erstellers.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
