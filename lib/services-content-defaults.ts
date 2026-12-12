export type ServiceCard = {
  title: string;
  description: string;
  image: string;
};

export const SERVICES_CONTENT_DEFAULTS = {
  services: [
    {
      title: "Specialty Coffee & Espresso",
      description: "Rich, coffeehouse-quality espresso drinks crafted for coffee lovers.",
      image:
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Protein Shakes & Smoothies",
      description: "High-protein blends made to fuel workouts and busy days.",
      image:
        "https://images.unsplash.com/photo-1553530666-ba11a7da3888?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Low / Zero-Sugar Drinks",
      description: "Better-tasting drinks with lower-sugar and zero-sugar options.",
      image:
        "https://images.unsplash.com/photo-1497515114629-f71d768fd07c?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Healthy Meals & Bowls",
      description: "Balanced, flavorful bowls built with smarter ingredients.",
      image:
        "https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Wraps & Sandwiches",
      description: "Craveable wraps and sandwiches made with goal-friendly choices.",
      image:
        "https://images.unsplash.com/photo-1540713434306-58505cf1b6fc?auto=format&fit=crop&w=800&q=80",
    },
    {
      title: "Grab-and-Go Options",
      description: "Quick, healthy options ready for life on the move.",
      image:
        "https://images.unsplash.com/photo-1600335895229-6e75511892c8?auto=format&fit=crop&w=800&q=80",
    },
  ] as ServiceCard[],
  cateringImage:
    "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=1200&q=80",
};

export type ServicesContent = typeof SERVICES_CONTENT_DEFAULTS;

/**
 * Merges stored service cards over the defaults card-by-card. Blank text keeps
 * its default; an image saved as "" means the admin removed it (no image shown).
 */
export function mergeServicesContent(stored: Partial<ServicesContent> | undefined): ServicesContent {
  const d = SERVICES_CONTENT_DEFAULTS;
  const storedCards = Array.isArray(stored?.services) ? stored.services : [];
  return {
    services: d.services.map((card, i) => ({
      title: storedCards[i]?.title?.trim() || card.title,
      description: storedCards[i]?.description?.trim() || card.description,
      image: typeof storedCards[i]?.image === "string" ? storedCards[i].image : card.image,
    })),
    cateringImage: typeof stored?.cateringImage === "string" ? stored.cateringImage : d.cateringImage,
  };
}
