import { Hero } from "@/components/Hero";
import { PricingTable } from "@/components/PricingTable";
import { FAQAccordion } from "@/components/FAQAccordion";
import { motion } from "framer-motion";
import { Link } from "wouter";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Waves, Wine, UtensilsCrossed, Sparkles, Crown } from "lucide-react";
import type { PricingItem } from "@shared/schema";
import saunaImage from "@assets/generated_images/Luxury_spa_sauna_interior_7146eac0.png";
import barImage from "@assets/generated_images/Luxury_club_bar_interior_030b8c08.png";

const quickPricing: PricingItem[] = [
  { title: "Tagesticket", price: "65€", description: "Mo-Do" },
  { title: "Freitag & Samstag", price: "69€", description: "Wochenende" },
  { title: "Mittwochs-Special", price: "50€", description: "Ganztägig" },
  { title: "Sonntag bis 14 Uhr", price: "50€", description: "Vormittag" },
];

const features = [
  {
    icon: Waves,
    title: "Wellness",
    description: "Diverse Sauna-Erlebnisse, Dampfbad, Whirlpools und Ruhebereich runden das Wellness-Gefühl ab.",
    link: "/galerie",
  },
  {
    icon: Wine,
    title: "Bar",
    description: "Hotspot und Herzstück unseres Saunaclubs: an unserer gut bestückten Bar erfüllen wir alle Getränkewünsche.",
    link: "/club-infos",
  },
  {
    icon: UtensilsCrossed,
    title: "Restaurant",
    description: "Unsere vielfach gelobte Küche sorgt rund um die Uhr für das leibliche Wohl unserer Gäste.",
    link: "/club-infos",
  },
  {
    icon: Crown,
    title: "VIP",
    description: "Für alle die sich etwas besonderes gönnen möchten steht unser VIP Bereich zur Verfügung.",
    link: "/preise",
  },
];

const faqItems = [
  {
    question: "Wieviel kostet der Eintritt im FKK Club Sharks?",
    answer: "Tagesticket 65€, Freitag + Samstag 69€, Mittwochs ganztägig 50€, Sonntag bis 14 Uhr 50€",
  },
  {
    question: "Wie sind die Öffnungszeiten?",
    answer: "Mo-Do 11:00-4:00 Uhr, Fr+Sa 10:00-5:00 Uhr, So 10:00-4:00 Uhr",
  },
  {
    question: "Was ist ein FKK Saunaclub?",
    answer: "Man kann sich einen FKK-Club als eine Mischung aus Wellnesshotel, Bar, Restaurant und Discothek vorstellen. Kalte Getränke, Sauna, Dampfbad, Whirlpool, Pool, tolles Essen: hier gibt es alles um es sich so richtig gut gehen zu lassen.",
  },
  {
    question: "Muss ich einen Bademantel oder Handtücher mitbringen?",
    answer: "Du brauchst nichts weiter mitzubringen, du erhältst am Empfang beim Einchecken einen Bademantel, frische Handtücher und desinfizierte Badeschuhe.",
  },
];

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />

      {/* Prices Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-4" data-testid="text-prices-title">Preise</h2>
            <p className="text-lg text-muted-foreground">Was kostet der Eintritt?</p>
          </motion.div>
          <PricingTable items={quickPricing} />
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-8"
          >
            <Link href="/preise">
              <Button size="lg" variant="outline" className="hover-elevate active-elevate-2" data-testid="button-view-all-prices">
                Alle Preise ansehen
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Opening Hours */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-6" data-testid="text-hours-title">
                Öffnungszeiten
              </h2>
              <div className="space-y-4 text-lg">
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Mo-Do</span>
                  <span className="font-medium">11:00-4:00 Uhr</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">Fr+Sa</span>
                  <span className="font-medium">10:00-5:00 Uhr</span>
                </div>
                <div className="flex justify-between py-2 border-b border-border">
                  <span className="text-muted-foreground">So</span>
                  <span className="font-medium">10:00-4:00 Uhr</span>
                </div>
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-64 sm:h-80 rounded-lg overflow-hidden"
            >
              <img src={barImage} alt="Die Bar im FKK Sharks" className="w-full h-full object-cover" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Star Divider */}
      <div className="flex justify-center py-8">
        <Sparkles className="text-primary" size={32} />
      </div>

      {/* Features Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-background">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">Club Infos</h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Link href={feature.link}>
                  <Card className="h-full hover-elevate cursor-pointer">
                    <CardHeader>
                      <feature.icon className="text-primary mb-3" size={40} />
                      <CardTitle className="font-serif text-xl">{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-muted-foreground text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Teaser */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">Galerie</h2>
            <p className="text-lg text-muted-foreground mb-8">
              Der FKK Club Sharks: ein kleiner Einblick, mehr Bilder und eine ausführliche Übersicht gibt es hier:
            </p>
            <Link href="/galerie">
              <Button size="lg" className="hover-elevate active-elevate-2" data-testid="button-view-gallery">
                Galerie Bilder
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-background">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">FAQ</h2>
          </motion.div>
          <FAQAccordion items={faqItems} />
        </div>
      </section>
    </div>
  );
}
