import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Coffee,
  Zap,
  Droplet,
  Salad,
  Sandwich,
  ShoppingBag,
  Globe,
  Truck,
  Bike,
  ChefHat,
} from "lucide-react";
import { getSiteSettings } from "@/lib/settings";
import { getPageContent } from "@/lib/page-content";
import { getSafeImageUrl } from "@/lib/image-url";
import {
  SERVICES_CONTENT_DEFAULTS,
  mergeServicesContent,
  type ServicesContent,
} from "@/lib/services-content-defaults";
import OrderNowMenu from "@/components/OrderNowMenu";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Blend N Sizzle's services: specialty coffee, protein shakes, low and zero-sugar drinks, healthy meals, wraps, grab-and-go options and online ordering in Belleville.",
};

const SERVICE_ICONS = [Coffee, Zap, Droplet, Salad, Sandwich, ShoppingBag];

const DELIVERY_SERVICES = [
  {
    icon: Globe,
    title: "Online Ordering",
    description: "Order ahead and skip the line once our ordering platform goes live.",
  },
  {
    icon: Truck,
    title: "Uber Eats Integration",
    description: "Get Blend N Sizzle delivered straight to your door via Uber Eats.",
  },
  {
    icon: Bike,
    title: "DoorDash Integration",
    description: "Craving something sweet and goal-friendly? Order through DoorDash.",
  },
];

export default async function ServicesPage() {
  const [settings, stored] = await Promise.all([
    getSiteSettings(),
    getPageContent<ServicesContent>("services", SERVICES_CONTENT_DEFAULTS),
  ]);
  const content = mergeServicesContent(stored);
  const services = content.services.map((s, i) => ({ ...s, icon: SERVICE_ICONS[i] }));

  return (
    <>
      <section className="bg-cream/60 pb-16 pt-32 sm:pb-24 sm:pt-40">
        <div className="mx-auto max-w-4xl px-5 text-center lg:px-8">
          <span className="text-xs font-bold uppercase tracking-widest text-orange-deep">Services</span>
          <h1 className="mt-4 font-heading text-4xl font-extrabold leading-tight text-charcoal sm:text-5xl">
            Built for Cravings and Goals
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-charcoal/70">
            From premium coffee to macro-conscious meals, everything we make is designed to
            satisfy cravings without compromising your goals.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service.title}
              className="overflow-hidden rounded-3xl border border-beige bg-white shadow-sm transition-shadow hover:shadow-lg"
            >
              {service.image && (
                <div className="relative aspect-[4/3] w-full">
                  <Image
                    src={getSafeImageUrl(service.image)}
                    alt={service.title}
                    fill
                    sizes="(min-width: 1024px) 380px, 90vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="p-6">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange/10 text-orange-deep">
                  <service.icon size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-lg font-bold text-charcoal">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-charcoal/65">{service.description}</p>
                <Link
                  href="/pricing"
                  className="focus-ring mt-4 inline-block text-sm font-semibold text-orange-deep hover:underline"
                >
                  View Menu
                </Link>
              </div>
            </div>
          ))}

        </div>

        {settings.cateringEnabled && (
          <div className="mt-8 overflow-hidden rounded-3xl bg-beige shadow-sm">
            <div className={content.cateringImage ? "grid lg:grid-cols-2" : "grid"}>
              {content.cateringImage && (
                <div className="relative aspect-[16/9] w-full lg:aspect-auto lg:min-h-[320px]">
                  <Image
                    src={getSafeImageUrl(content.cateringImage)}
                    alt="Catering spread for a party"
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:px-12 lg:py-14">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-green/15 text-green-deep">
                  <ChefHat size={22} aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-2xl font-bold text-charcoal sm:text-3xl">
                  Catering
                </h3>
                <p className="mt-3 max-w-md text-charcoal/70">
                  Catering available for small and big parties — live catering also available.
                </p>
                <Link
                  href="/contact"
                  className="focus-ring mt-6 inline-flex w-fit items-center rounded-full bg-espresso px-6 py-3.5 font-semibold text-cream transition-transform hover:translate-x-0.5"
                >
                  Contact Us
                </Link>
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="bg-espresso py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-bold uppercase tracking-widest text-orange">
              Delivery &amp; Ordering
            </span>
            <h2 className="mt-3 font-heading text-3xl font-extrabold text-cream sm:text-4xl">
              Order Your Way
            </h2>
          </div>

          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {DELIVERY_SERVICES.map((service) => (
              <div key={service.title} className="rounded-3xl bg-cream/5 p-7 text-center">
                <span className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-orange/15 text-orange">
                  <service.icon size={24} aria-hidden="true" />
                </span>
                <h3 className="mt-5 font-heading text-lg font-bold text-cream">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-cream/65">{service.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 flex justify-center">
            <OrderNowMenu settings={settings} />
          </div>
        </div>
      </section>
    </>
  );
}
