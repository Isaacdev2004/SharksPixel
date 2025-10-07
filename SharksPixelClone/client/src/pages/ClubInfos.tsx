import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import saunaImage from "@assets/generated_images/Luxury_spa_sauna_interior_7146eac0.png";
import whirlpoolImage from "@assets/generated_images/Premium_whirlpool_spa_area_6258f5a3.png";
import vipImage from "@assets/generated_images/VIP_lounge_interior_462a9aca.png";
import restaurantImage from "@assets/generated_images/Luxury_restaurant_dining_area_cd8bdc53.png";
import poolImage from "@assets/generated_images/Luxury_outdoor_pool_area_263dffbb.png";
import steamImage from "@assets/generated_images/Modern_steam_room_interior_d6c3cc27.png";

const sections = [
  {
    title: "Der Club",
    description: "Was bietet das FKK Sharks? Detaillierte Infos zu den diversen Bereichen unseres FKK Clubs. Ob Wellness, Party oder kulinarische Highlights, für jeden Geschmack ist etwas dabei.",
    image: saunaImage,
  },
  {
    title: "Wellness",
    description: "Wir im Sharks haben diverse Sauna-Erlebnisse im Angebot, wie z.B. unsere 90° Sauna mit wechselnden Aufgüssen oder unser Dampfbad. Verschiedene Whirlpools und Ruhebereich runden das Wellness-Gefühl ab.",
    image: whirlpoolImage,
  },
  {
    title: "Bar",
    description: "Hotspot und Herzstück unseres Saunaclubs: an unserer gut bestückten Bar bemühen wir uns, alle Getränkewünsche zu erfüllen. Von klassischen Cocktails bis zu erlesenen Spirituosen.",
    image: vipImage,
  },
  {
    title: "Restaurant",
    description: "Unsere vielfach gelobte Küche sorgt rund um die Uhr für das leibliche Wohl unserer Gäste. Von Frühstück, Mittagessen, Kuchen und Torten bis zum Abendessen möchten wir auch kulinarisch verwöhnen.",
    image: restaurantImage,
  },
  {
    title: "Pool & Außenbereich",
    description: "Genießen Sie unseren Außenpool mit stimmungsvoller Beleuchtung. Der perfekte Ort zum Entspannen unter freiem Himmel, umgeben von stilvoller Atmosphäre.",
    image: poolImage,
  },
  {
    title: "VIP Bereich",
    description: "Für alle die sich etwas besonderes gönnen möchten steht unser VIP Bereich zur Verfügung. Mit eigener großzügiger Lounge und 3 exklusiv luxuriös ausgestatteten, privaten Zimmern.",
    image: steamImage,
  },
];

export default function ClubInfos() {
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
              Club Infos
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Entdecken Sie alle Bereiche des FKK Club Sharks - von Wellness über kulinarische Genüsse bis hin zum exklusiven VIP-Bereich.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Sections */}
      <section className="py-16 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto space-y-24">
          {sections.map((section, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid md:grid-cols-2 gap-8 sm:gap-12 items-center ${
                index % 2 === 1 ? "md:flex-row-reverse" : ""
              }`}
            >
              <div className={index % 2 === 1 ? "md:order-2" : ""}>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold mb-4">{section.title}</h2>
                <p className="text-lg text-muted-foreground leading-relaxed">{section.description}</p>
              </div>
              <div className={`relative h-64 sm:h-80 rounded-lg overflow-hidden ${index % 2 === 1 ? "md:order-1" : ""}`}>
                <img
                  src={section.image}
                  alt={section.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-16 sm:py-24 px-4 sm:px-8 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="font-serif text-2xl">Hinweis zu den weiblichen Gästen</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-muted-foreground leading-relaxed">
                <p>
                  Wir weisen darauf hin, dass die anwesenden weiblichen Gäste nicht als Mitarbeiterinnen des FKK Club Sharks tätig sind, 
                  sondern als selbständige Unternehmerinnen, in eigenem Namen und auf eigene Rechnung.
                </p>
                <p>
                  Sämtliche angebotenen und kostenpflichtigen Dienstleistungen werden als Geschäftsbeziehung ausschließlich zwischen 
                  diesen Unternehmerinnen und den männlichen Gästen eingegangen.
                </p>
                <p>Das FKK Sharks hat keinen Einfluss auf die Ausgestaltung und Abwicklung.</p>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
