import { motion } from "framer-motion";
import { GalleryGrid } from "@/components/GalleryGrid";
import type { GalleryImage } from "@shared/schema";
import saunaImage from "@assets/generated_images/Luxury_spa_sauna_interior_7146eac0.png";
import whirlpoolImage from "@assets/generated_images/Premium_whirlpool_spa_area_6258f5a3.png";
import vipImage from "@assets/generated_images/VIP_lounge_interior_462a9aca.png";
import restaurantImage from "@assets/generated_images/Luxury_restaurant_dining_area_cd8bdc53.png";
import poolImage from "@assets/generated_images/Luxury_outdoor_pool_area_263dffbb.png";
import steamImage from "@assets/generated_images/Modern_steam_room_interior_d6c3cc27.png";
import receptionImage from "@assets/generated_images/Reception_entrance_area_238202fa.png";
import barImage from "@assets/generated_images/Luxury_club_bar_interior_030b8c08.png";

const galleryImages: GalleryImage[] = [
  {
    id: "1",
    src: saunaImage,
    alt: "Luxuriöse Sauna mit eleganter Holzausstattung",
    category: "wellness",
  },
  {
    id: "2",
    src: whirlpoolImage,
    alt: "Premium Whirlpool Spa Bereich",
    category: "wellness",
  },
  {
    id: "3",
    src: vipImage,
    alt: "Exklusiver VIP Lounge Bereich",
    category: "vip",
  },
  {
    id: "4",
    src: restaurantImage,
    alt: "Eleganter Restaurant Bereich",
    category: "restaurant",
  },
  {
    id: "5",
    src: poolImage,
    alt: "Luxuriöser Außenpool mit Abendbeleuchtung",
    category: "outdoor",
  },
  {
    id: "6",
    src: steamImage,
    alt: "Modernes Dampfbad",
    category: "wellness",
  },
  {
    id: "7",
    src: receptionImage,
    alt: "Eleganter Empfangsbereich",
    category: "entrance",
  },
  {
    id: "8",
    src: barImage,
    alt: "Stilvolle Club Bar",
    category: "bar",
  },
];

export default function Galerie() {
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
              Galerie
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Der FKK Club Sharks: ein kleiner Einblick in unsere luxuriösen Räumlichkeiten und Wellness-Bereiche.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-16 sm:py-24 px-4 sm:px-8">
        <div className="max-w-7xl mx-auto">
          <GalleryGrid images={galleryImages} />
        </div>
      </section>
    </div>
  );
}
