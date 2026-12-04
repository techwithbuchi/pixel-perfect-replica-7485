import { useState } from "react";
import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDownRight,
  ArrowRight,
  ArrowUpRight,
  Armchair,
  Building2,
  Check,
  ClipboardCheck,
  Compass,
  Facebook,
  Heart,
  House,
  Instagram,
  Layers3,
  Lightbulb,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Ruler,
  Sparkles,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import newHomeImage from "@/assets/lagos-bedroom.webp";
import livingRoomImage from "@/assets/lagos-living-room.webp";
import portfolioBeautyInstallation from "@/assets/portfolio-beauty-installation.jpg";
import portfolioBeautyMirrors from "@/assets/portfolio-beauty-mirrors.jpg";
import portfolioBeautyStations from "@/assets/portfolio-beauty-stations.jpg";
import portfolioBeautyVanity from "@/assets/portfolio-beauty-vanity.jpg";
import portfolioBedroom from "@/assets/portfolio-bedroom.jpg";
import portfolioLoungeInstallation from "@/assets/portfolio-lounge-installation.jpg";
import portfolioMediaWall from "@/assets/portfolio-media-wall.jpg";
import portfolioMediaWallInstallation from "@/assets/portfolio-media-wall-installation.jpg";
import portfolioStudioFitout from "@/assets/portfolio-studio-fitout.jpg";
import { businessContact, createWhatsAppUrl, socialLinks } from "@/lib/contact";

const navigation = [
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Gallery", href: "#gallery" },
  { label: "New home", href: "#new-home" },
  { label: "Our approach", href: "#approach" },
  { label: "Contact", href: "#contact" },
];

const services = [
  {
    number: "01",
    icon: House,
    title: "Complete Interior Furnishing",
    description: "Beautifully furnished living spaces, bedrooms and entire properties.",
  },
  {
    number: "02",
    icon: Sparkles,
    title: "Decoration & Styling",
    description: "Wall designs, lighting, decorative finishes and thoughtful final details.",
  },
  {
    number: "03",
    icon: Armchair,
    title: "Furniture Sourcing",
    description: "Coordinating custom-made and ready-made furniture for your space.",
  },
  {
    number: "04",
    icon: Ruler,
    title: "Space Planning & Consultation",
    description: "Property visits, measurements, layout planning and design recommendations.",
  },
  {
    number: "05",
    icon: Building2,
    title: "Office & Commercial Furnishing",
    description: "Functional, welcoming interiors for offices and commercial properties.",
  },
];

const galleryItems = [
  { title: "Layered bedroom feature wall", category: "Residential", image: portfolioBedroom, alt: "Completed bedroom with an upholstered bed, walnut wall cladding and warm feature lighting", stage: "Completed project" },
  { title: "Living room media wall", category: "Residential", image: portfolioMediaWall, alt: "Completed living room media wall with warm timber battens, display shelving and television", stage: "Completed project" },
  { title: "Black-and-gold vanity", category: "Commercial", image: portfolioBeautyVanity, alt: "Completed black vanity cabinets with gold trim and full-length mirrors in a beauty studio", stage: "Completed project" },
  { title: "Illuminated mirror stations", category: "Commercial", image: portfolioBeautyMirrors, alt: "Completed beauty studio interior with illuminated oval mirrors and individual styling stations", stage: "Completed project" },
  { title: "Lounge feature wall", category: "Residential", image: portfolioLoungeInstallation, alt: "Installers fitting a feature wall and floating console in a lounge", stage: "Installation in progress" },
  { title: "Timber dressing stations", category: "Commercial", image: portfolioBeautyStations, alt: "Timber slat wall, illuminated mirrors and matching cabinets during installation", stage: "Installation in progress" },
  { title: "Beauty studio installation", category: "Commercial", image: portfolioBeautyInstallation, alt: "Beauty studio fitting-out with mirrored stations and materials on the floor", stage: "Installation in progress" },
  { title: "Studio fit-out", category: "Commercial", image: portfolioStudioFitout, alt: "Commercial studio fit-out with built-in timber shelving, finished ceiling lights and installers", stage: "Installation in progress" },
  { title: "Media wall fitting", category: "Residential", image: portfolioMediaWallInstallation, alt: "Residential media wall during installation with tools and visible cabling", stage: "Installation in progress" },
];

const values = [
  { icon: Lightbulb, title: "Creativity & innovation" },
  { icon: Check, title: "Quality & excellence" },
  { icon: ClipboardCheck, title: "Honesty & transparency" },
  { icon: Heart, title: "Customer satisfaction" },
  { icon: Compass, title: "Professionalism" },
  { icon: Layers3, title: "Attention to detail" },
];

const clients = [
  "Homeowners & property developers",
  "Landlords & property investors",
  "Individuals moving into new homes",
  "Hotels & hospitality businesses",
  "Offices & corporate organisations",
  "Property management companies",
];

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "P.D. Interior Concepts | Interior Decoration in Lagos" },
      {
        name: "description",
        content:
          "Complete interior decoration and furnishing in Ajah, Lagos. Thoughtful space planning, furniture sourcing and styling for homes and businesses.",
      },
      {
        property: "og:title",
        content: "P.D. Interior Concepts | Interior Decoration in Lagos",
      },
      {
        property: "og:description",
        content:
          "Complete interior decoration and furnishing in Ajah, Lagos for homes, offices and commercial spaces.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [galleryFilter, setGalleryFilter] = useState("All spaces");
  const visibleGallery = galleryItems.filter(
    (item) => galleryFilter === "All spaces" || item.category === galleryFilter,
  );

  return (
    <div id="top" className="min-h-screen bg-background text-foreground">
      <header className="site-header sticky top-0 z-50 border-b border-border/80">
        <div className="relative mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-5 py-2.5 md:px-10 lg:px-14">
          <a href="#top" aria-label="P.D. Interior Concepts home" className="group flex shrink-0 items-center gap-2.5">
            <span aria-hidden="true" className="relative grid size-9 place-items-center border border-gold text-primary after:absolute after:inset-1 after:border after:border-gold/40">
              <span className="relative font-display text-base font-semibold tracking-[-0.12em]">
                P<span className="text-gold">D</span>
              </span>
            </span>
            <span className="leading-none">
              <span className="block font-display text-[17px] font-semibold tracking-wide">P.D. Interior</span>
              <span className="mt-1.5 block text-[9px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">Concepts · Ajah, Lagos</span>
            </span>
          </a>

          <nav
            id="mobile-navigation"
            aria-label="Main navigation"
            className={`${menuOpen ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col gap-0 border-b border-border bg-background px-6 pb-4 pt-2 lg:static lg:flex lg:flex-row lg:items-center lg:gap-7 lg:border-0 lg:bg-transparent lg:p-0`}
          >
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="nav-link border-b border-border/70 py-3 lg:border-0 lg:py-0"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <Button asChild size="sm" className="hidden rounded-none px-4 md:inline-flex">
              <a href={createWhatsAppUrl()} target="_blank" rel="noreferrer">
                <MessageCircle aria-hidden="true" />
                <span>Let’s talk</span>
              </a>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="lg:hidden"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="hero relative flex min-h-[min(620px,78svh)] items-center overflow-hidden md:min-h-[min(780px,88svh)]" aria-labelledby="hero-title">
          <img
            className="hero-image size-full object-cover"
            src={livingRoomImage}
            alt="A refined Lagos apartment living room with layered lighting, warm ivory seating and locally inspired art"
            fetchPriority="high"
          />
          <div className="hero-frame" aria-hidden="true" />
          <div className="hero-copy relative z-10 mx-auto w-full max-w-[1440px] px-6 py-14 text-background md:px-16 md:py-16 lg:px-24">
            <p className="mb-5 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.12em] sm:text-xs">
              <span className="h-px w-10 bg-gold" />
              Ajah, Lagos · Interior decoration & furnishing
            </p>
            <h1 id="hero-title" className="max-w-4xl font-display text-5xl font-medium leading-[0.9] sm:text-6xl md:text-8xl">
              <span className="block">P.D. Interior</span>
              <span className="block text-gold">Concepts</span>
            </h1>
            <p className="mt-5 max-w-2xl font-display text-xl sm:text-2xl md:text-3xl">
              Complete Interior Decoration & Furnishing
            </p>
            <p className="mt-1 font-display text-lg italic text-background/90 sm:text-xl">
              “Your Space, Our Creativity, Your Comfort.”
            </p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-background/85 md:text-base md:leading-7">
              Transforming ordinary spaces into beautiful, functional and comfortable environments. From complete home furnishing to elegant interior styling, we bring your vision to life.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="h-12 rounded-none px-6">
                <a href={createWhatsAppUrl()} target="_blank" rel="noreferrer">
                  Let’s Transform Your Space
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="h-12 rounded-none border-background/60 bg-transparent px-6 text-background shadow-none hover:bg-background/10 hover:text-background"
              >
                <a href="#gallery">
                  Explore Our Spaces
                  <ArrowDownRight aria-hidden="true" />
                </a>
              </Button>
            </div>
          </div>
          <div className="absolute bottom-8 right-10 z-10 hidden items-center gap-3 text-xs text-background/85 md:flex">
            <span className="h-px w-12 bg-gold" />
            MADE FOR THE WAY YOU LIVE
          </div>
          <div className="absolute bottom-8 left-10 z-10 text-xs text-background/85 md:left-16 lg:left-24">
            Illustrative design concept
          </div>
        </section>

        <section id="about" className="scroll-mt-20 px-5 py-12 md:px-10 md:py-20 lg:px-14">
          <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
            <div className="relative mx-auto w-full max-w-lg">
              <div className="gallery-image aspect-[4/3] overflow-hidden sm:aspect-[4/5]">
                <img
                  src={portfolioMediaWall}
                  alt="Completed P.D. Interior Concepts living room media wall with warm timber battens and display shelving"
                  loading="lazy"
                  decoding="async"
                  className="size-full object-cover"
                />
              </div>
              <div className="absolute -bottom-3 right-0 max-w-[13rem] border-l-2 border-gold bg-background px-4 py-3 shadow-sm sm:-right-4">
                <p className="text-[10px] font-semibold uppercase tracking-wider text-primary">Completed project</p>
                <p className="mt-1 font-display text-lg">A considered detail.</p>
              </div>
            </div>
            <div className="pt-2 lg:py-8">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">A Lagos home, your way</p>
              <h2 className="max-w-xl font-display text-4xl leading-[0.98] md:text-5xl">
                Creating spaces that feel like home.
              </h2>
              <p className="mt-5 text-sm leading-6 text-muted-foreground md:text-base md:leading-7">
                P.D. Interior Concepts creates beautiful, comfortable and functional homes and commercial spaces across Lagos.
              </p>
              <p className="mt-3 text-sm leading-6 text-muted-foreground md:text-base md:leading-7">
                From furniture sourcing and space planning to complete furnishing and styling, we shape each space around your vision, needs and budget.
              </p>
              <div className="mt-6 border-t border-border pt-4">
                <p className="max-w-sm text-sm leading-6 text-muted-foreground">
                  From a single-room refresh to a complete property, your space deserves a personal touch.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="scroll-mt-20 bg-secondary px-5 py-12 md:px-10 md:py-20 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">Thoughtful from start to finish</p>
                <h2 className="font-display text-4xl leading-none md:text-5xl">What we do</h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-muted-foreground">
                The right details bring a room together. We help you plan, furnish and style spaces that work beautifully for everyday life.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-3">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <article key={service.number} className={`group flex min-h-40 flex-col border border-border bg-background p-3.5 transition-colors hover:border-gold sm:min-h-48 sm:p-5 ${service.number === "05" ? "col-span-2 lg:col-span-1" : ""}`}>
                    <div className="mb-4 flex items-center justify-between sm:mb-5">
                      <span className="font-display text-xl text-gold sm:text-2xl">{service.number}</span>
                      <Icon aria-hidden="true" className="size-5 text-primary transition-transform group-hover:-translate-y-1 sm:size-6" />
                    </div>
                    <h3 className="font-display text-lg leading-tight sm:text-2xl">{service.title}</h3>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground sm:mt-3 sm:text-sm sm:leading-6">{service.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="gallery" className="scroll-mt-20 px-5 py-12 md:px-10 md:py-20 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <div className="mb-7 flex flex-col justify-between gap-5 md:flex-row md:items-end">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">Residential & commercial interiors</p>
                <h2 className="font-display text-4xl leading-none md:text-5xl">Selected projects</h2>
              </div>
              <div className="flex flex-wrap gap-2" role="group" aria-label="Filter project gallery">
                {["All spaces", "Residential", "Commercial"].map((filter) => (
                  <Button
                    key={filter}
                    type="button"
                    size="sm"
                    variant={galleryFilter === filter ? "default" : "outline"}
                    aria-pressed={galleryFilter === filter}
                    onClick={() => setGalleryFilter(filter)}
                    className="rounded-none"
                  >
                    {filter}
                  </Button>
                ))}
              </div>
            </div>
            <p className="mb-5 max-w-3xl border-l-2 border-gold pl-4 text-sm leading-6 text-muted-foreground">
              A selection of completed spaces and studio installations in progress, photographed by P.D. Interior Concepts.
            </p>
            <div className="grid grid-cols-2 gap-x-3 gap-y-6 sm:gap-x-5 sm:gap-y-8 lg:grid-cols-4">
              {visibleGallery.map((item, index) => (
                <figure key={item.title} className={index % 2 === 1 ? "lg:mt-10" : ""}>
                  <div className="gallery-image relative aspect-[4/5] overflow-hidden bg-muted">
                    <img
                      src={item.image}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                      className="size-full object-cover"
                    />
                    <span className="absolute left-2 top-2 bg-foreground/90 px-2 py-1 text-[9px] font-semibold uppercase tracking-wider text-background sm:left-3 sm:top-3 sm:text-[10px]">
                      {item.stage}
                    </span>
                  </div>
                  <figcaption className="flex items-start justify-between gap-3 border-b border-border py-4">
                    <span>
                      <span className="block font-display text-lg leading-tight sm:text-2xl">{item.title}</span>
                      <span className="mt-1 block text-[10px] text-muted-foreground sm:text-xs">{item.category}</span>
                    </span>
                    <ArrowUpRight aria-hidden="true" className="mt-2 size-4 shrink-0 text-gold" />
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section id="approach" className="scroll-mt-20 border-y border-border bg-background px-5 py-12 md:px-10 md:py-20 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <div className="mb-8 max-w-2xl">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">What guides our work</p>
              <h2 className="font-display text-4xl leading-none md:text-5xl">Our vision & mission</h2>
            </div>
            <div className="grid gap-0 md:grid-cols-2">
              <article className="border-y border-border py-6 md:border-r md:pr-12 md:py-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold">Our vision</p>
                <p className="max-w-xl font-display text-xl leading-relaxed md:text-2xl">
                  To become a recognised and trusted interior decoration and furnishing brand known for creativity, quality, professionalism and customer satisfaction.
                </p>
              </article>
              <article className="border-b border-border py-6 md:pl-12 md:py-8">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-gold">Our mission</p>
                <p className="max-w-xl font-display text-xl leading-relaxed md:text-2xl">
                  To provide quality interior solutions that balance beauty, comfort and function while respecting each client’s preferences and budget.
                </p>
              </article>
            </div>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
              {values.map((value) => {
                const Icon = value.icon;
                return (
                  <div key={value.title} className="flex items-center gap-2.5 border-b border-border py-3 sm:gap-4 sm:py-4">
                    <Icon aria-hidden="true" className="size-4 shrink-0 text-gold sm:size-5" />
                    <p className="text-xs font-semibold sm:text-sm">{value.title}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        <section id="new-home" className="scroll-mt-20 bg-secondary/60 px-5 py-10 md:px-10 md:py-14 lg:px-14">
          <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
            <figure className="relative overflow-hidden">
              <img
                src={newHomeImage}
                alt="Illustrative warm contemporary bedroom with natural wood, soft cream bedding and gentle lighting"
                loading="lazy"
                decoding="async"
                className="aspect-[16/10] w-full object-cover lg:aspect-[4/3]"
              />
              <figcaption className="absolute bottom-3 left-3 bg-background/90 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-wider text-foreground sm:text-[10px]">
                Illustrative design concept
              </figcaption>
            </figure>
            <div>
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-primary">A new home, made yours</p>
              <h2 className="font-display text-4xl leading-[0.98] md:text-5xl">Just Moved Into a New Home?</h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-muted-foreground md:text-base md:leading-7">
                Let's help you transform your new space into a beautiful, comfortable home. From furniture sourcing to complete interior furnishing, we'll help bring your vision to life.
              </p>
              <Button asChild size="lg" className="mt-5 h-11 rounded-none px-5">
                <a href={createWhatsAppUrl(businessContact.newHomeWhatsAppMessage)} target="_blank" rel="noreferrer">
                  Let's Furnish Your Home
                  <ArrowUpRight aria-hidden="true" />
                </a>
              </Button>
              <ul aria-label="Who we work with" className="mt-5 grid gap-x-4 gap-y-2 sm:grid-cols-2">
                {clients.map((client) => (
                  <li key={client} className="flex items-start gap-2 text-xs leading-5 text-muted-foreground">
                    <Check aria-hidden="true" className="mt-0.5 size-3.5 shrink-0 text-gold" />
                    <span>{client}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-20 bg-primary px-5 py-12 text-primary-foreground md:px-10 md:py-20 lg:px-14">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.82fr] lg:items-end">
              <div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-accent">Let’s begin with a conversation</p>
                <h2 className="max-w-3xl font-display text-4xl leading-[0.95] md:text-6xl">
                  Let’s bring your vision to life.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-6 text-primary-foreground/80 md:text-base md:leading-7">
                  Ready to transform your home, office or commercial space? Get in touch with P.D. Interior Concepts today. We’d love to discuss your ideas and help create a space you’ll love.
                </p>
                <Button asChild size="lg" variant="secondary" className="mt-6 h-12 rounded-none px-6">
                  <a href={createWhatsAppUrl()} target="_blank" rel="noreferrer">
                    <MessageCircle aria-hidden="true" />
                    Send a WhatsApp enquiry
                    <ArrowRight aria-hidden="true" />
                  </a>
                </Button>
              </div>
              <div className="border-t border-primary-foreground/25 lg:pb-1">
                <a href={`tel:${businessContact.phoneE164}`} className="group flex items-center justify-between gap-4 border-b border-primary-foreground/25 py-5">
                  <span className="flex items-center gap-4">
                    <Phone aria-hidden="true" className="size-5 text-accent" />
                    <span>
                      <span className="block text-xs text-primary-foreground/70">Phone</span>
                      <span className="mt-1 block text-base font-semibold">{businessContact.displayPhone}</span>
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
                <a href={`mailto:${businessContact.email}`} className="group flex items-center justify-between gap-4 border-b border-primary-foreground/25 py-5">
                  <span className="flex items-center gap-4">
                    <Mail aria-hidden="true" className="size-5 text-accent" />
                    <span>
                      <span className="block text-xs text-primary-foreground/70">Email</span>
                      <span className="mt-1 block break-all text-sm font-semibold sm:text-base">{businessContact.email}</span>
                    </span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-4 shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
                </a>
                <div className="flex items-start gap-4 border-b border-primary-foreground/25 py-5">
                  <MapPin aria-hidden="true" className="mt-1 size-5 shrink-0 text-accent" />
                  <span>
                    <span className="block text-xs text-primary-foreground/70">Office address</span>
                    <span className="mt-1 block text-sm leading-6 font-semibold">{businessContact.address}</span>
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-foreground px-5 py-10 text-background md:px-10 lg:px-14">
        <div className="mx-auto grid max-w-6xl gap-10 border-b border-background/20 pb-9 md:grid-cols-[1.2fr_0.8fr_1fr]">
          <div>
            <a href="#top" className="font-display text-3xl">P.D. Interior Concepts</a>
            <p className="mt-3 font-display text-lg italic text-background/75">Your Space, Our Creativity, Your Comfort.</p>
            <p className="mt-3 text-xs text-background/65">Complete Interior Decoration & Furnishing · Ajah, Lagos</p>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase text-gold">Explore</h2>
            <nav aria-label="Footer navigation" className="mt-4 flex flex-col items-start gap-2 text-sm text-background/80">
              {navigation.slice(0, 5).map((item) => (
                <a key={item.href} href={item.href} className="transition-colors hover:text-background">{item.label}</a>
              ))}
            </nav>
          </div>
          <div>
            <h2 className="text-xs font-semibold uppercase text-gold">Say hello</h2>
            <a href={`mailto:${businessContact.email}`} className="mt-4 block break-all text-sm text-background/80 transition-colors hover:text-background">{businessContact.email}</a>
            <a href={`tel:${businessContact.phoneE164}`} className="mt-2 block text-sm text-background/80 transition-colors hover:text-background">{businessContact.displayPhone}</a>
            <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-sm text-background/80">
              <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-background">
                <Instagram aria-hidden="true" className="size-4" />
                Instagram
              </a>
              <a href={socialLinks.facebook} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-background">
                <Facebook aria-hidden="true" className="size-4" />
                Facebook
              </a>
            </div>
          </div>
        </div>
        <div className="mx-auto flex max-w-6xl flex-col gap-2 pt-5 text-xs text-background/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} P.D. Interior Concepts. All rights reserved.</p>
          <a href="#top" className="inline-flex items-center gap-2 transition-colors hover:text-background">Back to top <ArrowUpRight aria-hidden="true" className="size-3" /></a>
        </div>
      </footer>

      <Button
        asChild
        size="lg"
        className="whatsapp-float fixed bottom-5 right-5 z-40 h-12 rounded-full px-4 md:bottom-7 md:right-7"
      >
        <a href={createWhatsAppUrl()} target="_blank" rel="noreferrer" aria-label="Start a WhatsApp enquiry">
          <MessageCircle aria-hidden="true" />
          <span className="hidden sm:inline">WhatsApp enquiry</span>
        </a>
      </Button>
    </div>
  );
}
