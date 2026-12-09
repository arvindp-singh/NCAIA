export interface EventCampaignContent {
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  image: { src: string; alt: string };
  date: string;
  time: string;
  venue: string[];
  highlights: string[];
  cta: string;
  ctaHref: string;
  footerNote: string;
}

export const eventCampaignContent: EventCampaignContent = {
  badge: "Upcoming Event",
  title: "Empowering Small Businesses & Startups",
  subtitle: "Federal, State Opportunities & Congressional Awards 2026",
  description:
    "Startup ideas in AI, cybersecurity, quantum computing, and more. The perfect opportunity to register your business.",
  image: {
    src: "/images/events/small-business-event-flyer.jpeg",
    alt: "NCAIA Empowering Small Businesses & Startups event flyer",
  },
  date: "Tuesday, December 15, 2026",
  time: "12:00 PM – 6:00 PM",
  venue: [
    "Capitol Hill · Rayburn House Office Building, Room 2075",
    "45 Independence Avenue SW, Washington, DC 20515",
  ],
  highlights: [
    "Keynote Speakers",
    "Tech Entrepreneurs",
    "Business Success Stories",
    "Meet & Greet Networking",
    "Awards Ceremony",
  ],
  cta: "For More Information & To Register",
  ctaHref:
    "https://funzippy.com/event/Empowering-Small-Businesses-%26-Startups-Quantum-Computing-AI-Cybersecurity/miqfsvsouII",
  footerNote: "Together We Build Stronger Businesses & Communities",
};