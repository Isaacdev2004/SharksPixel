import { type ContactMessage, type InsertContactMessage, type NewsItem, type InsertNewsItem } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Contact Messages
  createContactMessage(message: InsertContactMessage): Promise<ContactMessage>;
  getContactMessages(): Promise<ContactMessage[]>;
  
  // News Items
  getNewsItems(): Promise<NewsItem[]>;
  getNewsItem(id: string): Promise<NewsItem | undefined>;
}

export class MemStorage implements IStorage {
  private contactMessages: Map<string, ContactMessage>;
  private newsItems: Map<string, NewsItem>;

  constructor() {
    this.contactMessages = new Map();
    this.newsItems = new Map();
    this.seedNewsItems();
  }

  private seedNewsItems() {
    const news: InsertNewsItem[] = [
      {
        title: "Neue Wellness-Angebote ab Dezember",
        date: "15. Dezember 2024",
        excerpt: "Wir erweitern unser Wellness-Angebot mit neuen exklusiven Massagen und Treatments.",
        content: "Ab Dezember bieten wir Ihnen noch mehr Entspannung und Luxus. Freuen Sie sich auf neue Thai-Massagen, Hot-Stone-Treatments und vieles mehr.",
        imageUrl: null,
      },
      {
        title: "Mittwochs-Special: Jetzt nur 50€",
        date: "1. Dezember 2024",
        excerpt: "Jeden Mittwoch ganztägig nur 50€ Eintritt - Genießen Sie den vollen Service zum Sonderpreis.",
        content: "Nutzen Sie unser Mittwochs-Special und erleben Sie den FKK Club Sharks zum vergünstigten Preis. Alle Inklusivleistungen wie gewohnt verfügbar.",
        imageUrl: null,
      },
      {
        title: "VIP-Bereich erweitert",
        date: "20. November 2024",
        excerpt: "Unser VIP-Bereich wurde um eine luxuriöse Suite erweitert.",
        content: "Für noch mehr Exklusivität haben wir unseren VIP-Bereich erweitert. Die neue Suite bietet höchsten Komfort und absolute Privatsphäre.",
        imageUrl: null,
      },
    ];

    news.forEach((item) => {
      const id = randomUUID();
      const newsItem: NewsItem = {
        ...item,
        id,
        createdAt: new Date(),
      };
      this.newsItems.set(id, newsItem);
    });
  }

  async createContactMessage(insertMessage: InsertContactMessage): Promise<ContactMessage> {
    const id = randomUUID();
    const message: ContactMessage = {
      ...insertMessage,
      id,
      createdAt: new Date(),
    };
    this.contactMessages.set(id, message);
    return message;
  }

  async getContactMessages(): Promise<ContactMessage[]> {
    return Array.from(this.contactMessages.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getNewsItems(): Promise<NewsItem[]> {
    return Array.from(this.newsItems.values()).sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime()
    );
  }

  async getNewsItem(id: string): Promise<NewsItem | undefined> {
    return this.newsItems.get(id);
  }
}

export const storage = new MemStorage();
