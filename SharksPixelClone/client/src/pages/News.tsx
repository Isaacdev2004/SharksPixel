import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Calendar } from "lucide-react";
import type { NewsItem } from "@shared/schema";

export default function News() {
  const { data: newsItems, isLoading, error } = useQuery<NewsItem[]>({
    queryKey: ["/api", "news"],
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary mb-4"></div>
          <p className="text-muted-foreground">Lädt...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <Card className="max-w-md">
          <CardContent className="pt-6">
            <p className="text-destructive">Fehler beim Laden der News. Bitte versuchen Sie es später erneut.</p>
          </CardContent>
        </Card>
      </div>
    );
  }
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
              News & Events
            </h1>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
              Bleiben Sie auf dem Laufenden über Neuigkeiten, Events und besondere Angebote.
            </p>
          </motion.div>
        </div>
      </section>

      {/* News Items */}
      <section className="py-16 sm:py-24 px-4 sm:px-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {newsItems && newsItems.length > 0 ? newsItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              data-testid={`news-item-${index}`}
            >
              <Card className="hover-elevate">
                <CardHeader>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground mb-3">
                    <Calendar size={16} />
                    <span>{item.date}</span>
                  </div>
                  <CardTitle className="font-serif text-2xl sm:text-3xl">{item.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-lg text-foreground">{item.excerpt}</p>
                  <p className="text-muted-foreground leading-relaxed">{item.content}</p>
                </CardContent>
              </Card>
            </motion.div>
          )) : (
            <Card>
              <CardContent className="pt-6 text-center text-muted-foreground">
                Keine News verfügbar.
              </CardContent>
            </Card>
          )}
        </div>
      </section>
    </div>
  );
}
