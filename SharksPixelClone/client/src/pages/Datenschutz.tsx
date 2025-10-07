import { motion } from "framer-motion";

export default function Datenschutz() {
  return (
    <div className="min-h-screen pt-20">
      <section className="py-16 sm:py-24 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <h1 className="font-serif text-4xl sm:text-5xl font-bold mb-8" data-testid="text-page-title">Datenschutzerklärung</h1>

            <div className="prose prose-invert max-w-none">
              <h2 className="font-serif text-2xl font-semibold mb-4">1. Datenschutz auf einen Blick</h2>
              <h3 className="font-serif text-xl font-medium mb-3 mt-6">Allgemeine Hinweise</h3>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Die folgenden Hinweise geben einen einfachen Überblick darüber, was mit Ihren personenbezogenen Daten passiert, 
                wenn Sie unsere Website besuchen. Personenbezogene Daten sind alle Daten, mit denen Sie persönlich identifiziert 
                werden können.
              </p>

              <h2 className="font-serif text-2xl font-semibold mb-4 mt-8">2. Datenerfassung auf unserer Website</h2>
              <h3 className="font-serif text-xl font-medium mb-3 mt-6">Wer ist verantwortlich für die Datenerfassung auf dieser Website?</h3>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Die Datenverarbeitung auf dieser Website erfolgt durch den Websitebetreiber. Dessen Kontaktdaten können Sie dem 
                Impressum dieser Website entnehmen.
              </p>

              <h3 className="font-serif text-xl font-medium mb-3 mt-6">Wie erfassen wir Ihre Daten?</h3>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Ihre Daten werden zum einen dadurch erhoben, dass Sie uns diese mitteilen. Hierbei kann es sich z.B. um Daten handeln, 
                die Sie in ein Kontaktformular eingeben. Andere Daten werden automatisch beim Besuch der Website durch unsere IT-Systeme 
                erfasst. Das sind vor allem technische Daten (z.B. Internetbrowser, Betriebssystem oder Uhrzeit des Seitenaufrufs).
              </p>

              <h3 className="font-serif text-xl font-medium mb-3 mt-6">Wofür nutzen wir Ihre Daten?</h3>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Ein Teil der Daten wird erhoben, um eine fehlerfreie Bereitstellung der Website zu gewährleisten. Andere Daten können 
                zur Analyse Ihres Nutzerverhaltens verwendet werden.
              </p>

              <h2 className="font-serif text-2xl font-semibold mb-4 mt-8">3. Cookies</h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Unsere Website verwendet Cookies. Das sind kleine Textdateien, die Ihr Webbrowser auf Ihrem Endgerät speichert. 
                Cookies helfen uns dabei, unser Angebot nutzerfreundlicher, effektiver und sicherer zu machen.
              </p>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Einige Cookies sind "Session-Cookies." Solche Cookies werden nach Ende Ihrer Browser-Sitzung von selbst gelöscht. 
                Hingegen bleiben andere Cookies auf Ihrem Endgerät bestehen, bis Sie diese selbst löschen.
              </p>

              <h2 className="font-serif text-2xl font-semibold mb-4 mt-8">4. Kontaktformular</h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Wenn Sie uns per Kontaktformular Anfragen zukommen lassen, werden Ihre Angaben aus dem Anfrageformular inklusive der 
                von Ihnen dort angegebenen Kontaktdaten zwecks Bearbeitung der Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. 
                Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.
              </p>

              <h2 className="font-serif text-2xl font-semibold mb-4 mt-8">5. Ihre Rechte</h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Sie haben jederzeit das Recht unentgeltlich Auskunft über Herkunft, Empfänger und Zweck Ihrer gespeicherten 
                personenbezogenen Daten zu erhalten. Sie haben außerdem ein Recht, die Berichtigung, Sperrung oder Löschung dieser Daten 
                zu verlangen. Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit unter der im Impressum 
                angegebenen Adresse an uns wenden.
              </p>

              <h2 className="font-serif text-2xl font-semibold mb-4 mt-8">6. Google Maps</h2>
              <p className="mb-4 text-muted-foreground leading-relaxed">
                Diese Seite nutzt über eine API den Kartendienst Google Maps. Anbieter ist die Google Ireland Limited, Gordon House, 
                Barrow Street, Dublin 4, Irland. Zur Nutzung der Funktionen von Google Maps ist es notwendig, Ihre IP Adresse zu speichern. 
                Diese Informationen werden in der Regel an einen Server von Google in den USA übertragen und dort gespeichert.
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
