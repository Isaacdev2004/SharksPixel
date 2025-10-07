import { PricingTable } from "@/components/PricingTable";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { PricingItem } from "@shared/schema";

const mainPricing: PricingItem[] = [
  {
    title: "Tagesticket",
    price: "65€",
    description: "Mo-Do",
  },
  {
    title: "Freitag & Samstag",
    price: "69€",
    description: "Wochenende",
  },
  {
    title: "Mittwochs-Special",
    price: "50€",
    description: "Ganztägig",
  },
  {
    title: "Sonntag bis 14 Uhr",
    price: "50€",
    description: "Vormittag",
  },
];

const included = {
  wellness: [
    "Dampfbad 45°-50°",
    "Gartensauna 80°",
    "Finnische Sauna 90°",
    "Pools und Whirlpools",
    "Kalttauchbecken",
  ],
  service: [
    "Parkmöglichkeit",
    "Wechselndes Buffet",
    "Softdrinks",
    "Kaffeespezialitäten",
  ],
  comfort: [
    "Bademantel",
    "Frische Handtücher und Badeschuhe",
    "Großzügige Umkleiden",
    "Abschließbare Spinde & Safes",
    "Hygieneartikel",
  ],
};

export default function Preise() {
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
              Eintritt im FKK Club Sharks
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Ein ganzer Tag im FKK Sharks in Darmstadt: unser Tagesticket kostet nur 65€ (69€ Freitags und Samstags) 
              und beinhaltet die Nutzung unseres Wellnessbereichs, alle Erfrischungsgetränke und Kaffeespezialitäten 
              an der Bar sowie das Buffet im Bistro.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Pricing */}
      <section className="py-16 sm:py-24 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <PricingTable items={mainPricing} />
        </div>
      </section>

      {/* What's Included */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">Im Eintritt enthalten</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">Wellness</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {included.wellness.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check size={18} className="text-primary flex-shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">Service</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {included.service.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check size={18} className="text-primary flex-shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
            >
              <Card>
                <CardHeader>
                  <CardTitle className="font-serif text-2xl">Wohlfühlen</CardTitle>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-3">
                    {included.comfort.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Check size={18} className="text-primary flex-shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VIP Section */}
      <section className="py-16 sm:py-24 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card className="border-primary">
              <CardHeader>
                <CardTitle className="font-serif text-3xl text-center">VIP Bereich</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-center text-lg text-muted-foreground leading-relaxed">
                  Für alle die sich etwas besonderes gönnen möchten steht unser VIP Bereich zur Verfügung. 
                  Mit eigener großzügiger Lounge und 3 exklusiv luxuriös ausgestatteten, privaten Zimmern.
                </p>
                <div className="text-center pt-4">
                  <p className="text-sm text-muted-foreground">Preise auf Anfrage</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
