import { motion } from "framer-motion";
import { ContactForm } from "@/components/ContactForm";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function Kontakt() {
  return (
    <div className="min-h-screen pt-20">
      {/* Header */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold mb-6" data-testid="text-page-title">
              Kontakt & Anfahrt
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Wir freuen uns auf Ihre Nachricht. Kontaktieren Sie uns oder besuchen Sie uns vor Ort.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info & Form */}
      <section className="py-16 sm:py-24 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-6"
            >
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-2xl flex items-center gap-3">
                    <MapPin className="text-primary" />
                    Adresse
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-lg leading-relaxed">
                    FKK Club Sharks<br />
                    Musterstraße 123<br />
                    64283 Darmstadt<br />
                    Deutschland
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-2xl flex items-center gap-3">
                    <Phone className="text-primary" />
                    Telefon
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <a href="tel:+496151123456" className="text-lg hover:text-primary transition-colors">
                    +49 (0) 6151 123 456
                  </a>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-2xl flex items-center gap-3">
                    <Mail className="text-primary" />
                    E-Mail
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <a href="mailto:info@fkk-sharks.de" className="text-lg hover:text-primary transition-colors">
                    info@fkk-sharks.de
                  </a>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-2xl flex items-center gap-3">
                    <Clock className="text-primary" />
                    Öffnungszeiten
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-lg">
                    <p>Mo-Do: 11:00-4:00 Uhr</p>
                    <p>Fr+Sa: 10:00-5:00 Uhr</p>
                    <p>So: 10:00-4:00 Uhr</p>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">Kontaktformular</CardTitle>
                </CardHeader>
                <CardContent>
                  <ContactForm />
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="py-16 px-4 sm:px-8 bg-card border-t border-border">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl font-semibold mb-8 text-center">Anfahrt</h2>
            <div className="relative h-96 rounded-lg overflow-hidden bg-secondary">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d41137.65835958695!2d8.617611!3d49.872831!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47bd70ec9c1d8c21%3A0x422d4d510db1ba0!2sDarmstadt!5e0!3m2!1sde!2sde!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="FKK Club Sharks Standort"
                data-testid="map-embed"
              />
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
