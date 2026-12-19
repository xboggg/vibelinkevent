import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import SEO, { createBreadcrumbSchema } from "@/components/SEO";
import { CinematicHero } from "@/components/events/CinematicHero";
import { WhatsAppFAQ } from "@/components/WhatsAppFAQ";
import { CurrencyToggle } from "@/components/CurrencyToggle";
import { useCurrency } from "@/hooks/useCurrency";
import { formatCurrencyAmount, getCurrencyRateNote } from "@/lib/currency";
import { EVENT_PACKAGES } from "@/data/eventPackages";
import { portfolioItems } from "@/data/portfolioItems";
import heroImg from "@/assets/hero-celebration.jpg";
import {
  ArrowRight,
  Calendar,
  Car,
  Check,
  Compass,
  ExternalLink,
  Globe,
  Heart,
  Hotel,
  MessageCircle,
  Plane,
  Shield,
  Sparkles,
  Video,
  Wallet,
  Zap,
} from "lucide-react";

const diasporaBreadcrumb = createBreadcrumbSchema([
  { name: "Home", url: "/" },
  { name: "Diaspora & Homecoming", url: "/diaspora" },
]);

const frictionSolvers = [
  {
    icon: Car,
    title: "Stop Uber & Bolt Drop-Off Chaos",
    desc: "Accra December traffic and vague landmarks stall guests. Every VibeLink invite ships with Google Maps pins and one-tap Uber, Bolt & Yango deep links.",
    addonHint: "Book a Ride add-on · GHS 100",
    tint: "from-emerald-500 to-teal-600",
  },
  {
    icon: Hotel,
    title: "Protect Guests From Short-Let Scams",
    desc: "Share host-vetted hotels and apartments near East Legon, Cantonments, Aburi, or Ada right inside your invitation so visiting family don't gamble on social-media listings.",
    addonHint: "Nearby Accommodation · GHS 100",
    tint: "from-amber-500 to-orange-600",
  },
  {
    icon: Video,
    title: "Include Family Who Skipped the Flight",
    desc: "With peak holiday airfare topping $1,200–$1,800, embed your YouTube or Zoom livestream plus MoMo/card gifting so relatives in London, New York, or Toronto still show up.",
    addonHint: "Livestream & MoMo ledger included on Weddings",
    tint: "from-purple-500 to-indigo-600",
  },
  {
    icon: Globe,
    title: "Built for Multi-City & Dual-Language Families",
    desc: "Coordinating Friday's traditional engagement in Kumasi, Saturday's reception in Accra, and Sunday's thanksgiving? Keep all schedules on one 3G-light link, with optional Twi, Ga, Ewe, or French.",
    addonHint: "Multi-day timeline + Bilingual support",
    tint: "from-rose-500 to-pink-600",
  },
];

const diasporaShowcases = [
  {
    slug: "eric-sherita-save-the-date",
    badge: "Save the Date · Real Client",
    highlight: "Golden-hour hero, countdown, Add-to-Calendar & wishes carousel",
  },
  {
    slug: "frank-hannah-engagement",
    badge: "Traditional Engagement · Real Client",
    highlight: "5-step programme, landmark directions & bride/groom side RSVP",
  },
  {
    slug: "baby-boy-coleman-christening",
    badge: "Naming & Dedication · Demo",
    highlight: "Animated splash, wishes wall & diaspora-friendly RSVP",
  },
];

const faqs = [
  {
    question: "Can I pay from the UK, US, Canada, or Europe?",
    answer:
      "Yes. You can pay by international debit/credit card via Paystack, bank transfer, or Mobile Money. Toggle USD, GBP, or EUR on this page to see indicative pricing; checkout processes in GHS.",
  },
  {
    question: "Do we need someone in Accra to meet you in person?",
    answer:
      "No. VibeLink operates 100% online via WhatsApp (+49 157 5717 8561 / +233 24 414 7594) and live preview links — built specifically for Ghanaian families at home and abroad.",
  },
  {
    question: "How fast can you deliver if our family gathering is in early January?",
    answer:
      "Standard bespoke delivery is 5–7 business days. If your event is around the corner, select Rush Delivery (+GHS 300) for 48-hour turnaround.",
  },
  {
    question: "We got engaged during December in Ghana — when should we book for 2027?",
    answer:
      "Lock your Save-the-Date early while you're still excited (it's FREE when you choose Full Payment on your Wedding package, or GHS 500 as an add-on), and we build out the full dual-ceremony invitation closer to your date.",
  },
  {
    question: "What if our venue, hotel block, or time changes?",
    answer:
      "We update your live link for free before the event. The URL stays identical, so you never have to re-blast corrected JPEGs across family WhatsApp groups.",
  },
];

export default function DiasporaHomecoming() {
  const [currency, setCurrency] = useCurrency();

  const weddingPkg = EVENT_PACKAGES.find((p) => p.id === "wedding")!;
  const engagementPkg = EVENT_PACKAGES.find((p) => p.id === "engagement")!;
  const milestonePkg = EVENT_PACKAGES.find((p) => p.id === "milestone-birthday")!;
  const namingPkg = EVENT_PACKAGES.find((p) => p.id === "naming")!;

  const showcaseItems = diasporaShowcases
    .map((entry) => {
      const item = portfolioItems.find((p) => p.slug === entry.slug);
      return item ? { ...entry, item } : null;
    })
    .filter(Boolean) as Array<(typeof diasporaShowcases)[number] & { item: (typeof portfolioItems)[number] }>;

  return (
    <Layout>
      <SEO
        title="Ghana Diaspora & Homecoming Invitations (2026 / 2027)"
        description="Hosting a December homecoming milestone or planning a 2027 Ghana wedding from abroad? VibeLink builds WhatsApp-ready digital hubs with Uber/Bolt pins, vetted stays, livestream embeds & Paystack card/MoMo payments."
        keywords="Ghana diaspora wedding invitation, December in GH invitation, destination wedding Accra 2027, Ghana homecoming party RSVP, Paystack wedding invite Ghana"
        canonical="/diaspora"
        ogImage="https://vibelinkevent.com/og/hero-wedding.jpg"
        jsonLd={diasporaBreadcrumb}
      />

      {/* 1. Cinematic Hero */}
      <CinematicHero
        image={heroImg}
        imageAlt="Ghanaian diaspora family celebration"
        imageObjectPos="center 25%"
        chip="Ghana & The Diaspora · 2026 / 2027"
        heading="Celebrating in Ghana."
        headingHighlight="Zero Guest Chaos."
        subheading="Whether you're hosting a January homecoming milestone while family is in town or locking in a 2027 wedding from London, New York, or Toronto — coordinate every venue, ride, stay, and livestream on one link."
        primaryCta={{
          label: "Start Your Diaspora Hub",
          href: "/get-started?package=wedding&addons=book-a-ride,nearby-accommodation",
        }}
        secondaryCta={{ label: "Compare All Packages", href: "/pricing" }}
        trustRow={[
          "USD / GBP / EUR clarity · Pay via Paystack or MoMo",
          "5–7 day bespoke · 48h Rush available",
          "Full deposit refund before design begins",
        ]}
      />

      {/* 2. Two Windows: Immediate Milestones vs 2027 Destination Pipeline */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-10 pb-5 border-b border-border/60">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-bold uppercase tracking-widest mb-3">
                <Plane className="h-3.5 w-3.5" /> Two Ways Diaspora Families Use VibeLink
              </span>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground">
                Home Right Now, or Planning 2027 From Abroad?
              </h2>
              <p className="text-muted-foreground mt-2">
                {getCurrencyRateNote(currency)}
              </p>
            </div>
            <CurrencyToggle currency={currency} onChange={setCurrency} className="self-start md:self-end" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {/* Window 1: Early-Jan / Homecoming Milestones */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="rounded-2xl border-2 border-amber-500/30 bg-card p-6 md:p-8 flex flex-col justify-between shadow-sm hover:shadow-lg transition-shadow"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 text-xs font-bold uppercase tracking-wider">
                    <Zap className="h-3.5 w-3.5" /> Immediate · 48h Rush Ready
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">Dec / Jan Milestones</span>
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Homecoming Milestones & Family Thanksgivings
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  When relatives from Accra, Kumasi, and abroad are finally in Ghana at the same time — host 50th/60th birthdays, outdoorings, thanksgiving services, or memorials without messy group-chat confusion.
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-muted/50 border border-border">
                    <div>
                      <p className="font-semibold text-sm text-foreground">{milestonePkg.name}</p>
                      <p className="text-xs text-muted-foreground">Decade timeline, video guestbook & MoMo gifts</p>
                    </div>
                    <div className="text-right shrink-0 ml-3">
                      <p className="font-bold text-foreground">
                        {formatCurrencyAmount(milestonePkg.price, currency, { approxPrefix: currency !== "GHS" })}
                      </p>
                      {currency !== "GHS" && (
                        <p className="text-[11px] text-muted-foreground">{milestonePkg.priceLabel}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-muted/50 border border-border">
                    <div>
                      <p className="font-semibold text-sm text-foreground">{namingPkg.name}</p>
                      <p className="text-xs text-muted-foreground">8-day tradition explainer, name reveal & wishes wall</p>
                    </div>
                    <div className="text-right shrink-0 ml-3">
                      <p className="font-bold text-foreground">
                        {formatCurrencyAmount(namingPkg.price, currency, { approxPrefix: currency !== "GHS" })}
                      </p>
                      {currency !== "GHS" && (
                        <p className="text-[11px] text-muted-foreground">{namingPkg.priceLabel}</p>
                      )}
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-foreground/85 mb-8">
                  {[
                    "Optional 48-hour Rush delivery (+GHS 300) for early-January events",
                    "Google Maps + Uber/Bolt/Yango pins so guests find the venue fast",
                    "Livestream embed for family members who couldn't fly in",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-amber-500 flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild variant="gold" className="flex-1">
                  <Link to="/get-started?package=milestone-birthday&addons=rush-48h,book-a-ride">
                    Launch Milestone Hub <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/get-started?package=naming&addons=rush-48h,livestream,book-a-ride">
                    Naming / Outdooring
                  </Link>
                </Button>
              </div>
            </motion.div>

            {/* Window 2: Engaged in Ghana / 2027 Destination Pipeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl border-2 border-primary/40 bg-card p-6 md:p-8 flex flex-col justify-between shadow-md ring-2 ring-primary/10"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/15 text-primary text-xs font-bold uppercase tracking-wider">
                    <Heart className="h-3.5 w-3.5" /> 2027 Wedding Pipeline
                  </span>
                  <span className="text-xs font-semibold text-muted-foreground">Engaged in GH?</span>
                </div>

                <h3 className="text-2xl font-bold text-foreground mb-2">
                  Engagements & Destination Weddings (2027)
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                  Got engaged over the holidays or touring venues in Aburi, Labadi, Ada, or Cape Coast before flying back? Lock in your Save-the-Date early and coordinate both families on one hub.
                </p>

                <div className="space-y-3 mb-6">
                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-primary/5 border border-primary/20">
                    <div>
                      <p className="font-semibold text-sm text-foreground">{weddingPkg.name} Package</p>
                      <p className="text-xs text-muted-foreground">Traditional + church + reception, seating & livestream</p>
                    </div>
                    <div className="text-right shrink-0 ml-3">
                      <p className="font-bold text-primary">
                        {formatCurrencyAmount(weddingPkg.price, currency, { approxPrefix: currency !== "GHS" })}
                      </p>
                      {currency !== "GHS" && (
                        <p className="text-[11px] text-muted-foreground">{weddingPkg.priceLabel}</p>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-3.5 rounded-xl bg-muted/50 border border-border">
                    <div>
                      <p className="font-semibold text-sm text-foreground">{engagementPkg.name} Package</p>
                      <p className="text-xs text-muted-foreground">Customary marriage, knocking teaser & Twi subtitles</p>
                    </div>
                    <div className="text-right shrink-0 ml-3">
                      <p className="font-bold text-foreground">
                        {formatCurrencyAmount(engagementPkg.price, currency, { approxPrefix: currency !== "GHS" })}
                      </p>
                      {currency !== "GHS" && (
                        <p className="text-[11px] text-muted-foreground">{engagementPkg.priceLabel}</p>
                      )}
                    </div>
                  </div>
                </div>

                <ul className="space-y-2 text-sm text-foreground/85 mb-8">
                  {[
                    "Free Save-the-Date teaser in 24h when you choose Full Payment (or GHS 500 add-on)",
                    "Host-vetted Nearby Accommodation + Book-a-Ride links for overseas guests",
                    "Separate hidden pages for bridal shower, bachelor/bachelorette & bridal party",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-primary flex-shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild className="flex-1">
                  <Link to="/get-started?package=wedding&addons=book-a-ride,nearby-accommodation">
                    Start 2027 Wedding Hub <ArrowRight className="ml-2 h-4 w-4" />
                  </Link>
                </Button>
                <Button asChild variant="outline">
                  <Link to="/get-started?package=engagement&addons=twi-subtitles,book-a-ride">
                    Engagement Only
                  </Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Diaspora Friction Solvers */}
      <section className="py-16 lg:py-24 bg-muted/40">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary/20 text-secondary text-xs font-bold uppercase tracking-widest mb-3">
              <Compass className="h-3.5 w-3.5" /> Built for Ghana Ground Realities
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              Why Diaspora Hosts Outgrow Printed Cards & Flyers
            </h2>
            <p className="text-muted-foreground text-base md:text-lg">
              Every December wave exposes the same guest headaches — traffic delays, accommodation scams, and relatives stuck abroad. VibeLink handles all four on one link.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {frictionSolvers.map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.08 }}
                className="rounded-2xl bg-card border border-border p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.tint} flex items-center justify-center shadow-md mb-4`}>
                  <item.icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">{item.desc}</p>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  <Sparkles className="h-3 w-3" /> {item.addonHint}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Real Work & London Diaspora Quote */}
      <section className="py-16 lg:py-20 bg-background">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-3">
              See Live Diaspora-Ready Invitations
            </h2>
            <p className="text-muted-foreground">
              Explore real Ghanaian engagements, Save-the-Dates, and family ceremonies already running on VibeLink.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {showcaseItems.map(({ badge, highlight, item }) => (
              <div
                key={item.slug}
                className="rounded-2xl border border-border bg-card overflow-hidden shadow-sm hover:shadow-lg transition-all flex flex-col"
              >
                <div className="aspect-[4/3] overflow-hidden bg-muted relative">
                  <img
                    src={item.thumbnail || item.image}
                    alt={item.title}
                    className="w-full h-full object-cover"
                    style={{ objectPosition: item.imagePosition || "center" }}
                    loading="lazy"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/70 text-white text-[11px] font-semibold backdrop-blur-sm">
                    {badge}
                  </span>
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="font-bold text-foreground text-lg mb-1">{item.title}</h3>
                    <p className="text-xs text-muted-foreground mb-4">{highlight}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <Button asChild size="sm" variant="outline" className="flex-1">
                      <Link to={`/portfolio/${item.slug}`}>Case Study</Link>
                    </Button>
                    {item.demoUrl && (
                      <Button asChild size="sm" className="flex-1">
                        <a href={item.demoUrl} target="_blank" rel="noopener noreferrer">
                          {item.demoLabel || "Open Live"} <ExternalLink className="ml-1.5 h-3.5 w-3.5" />
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Verified testimonial + TechTrendi guest utility note */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            <div className="lg:col-span-2 rounded-2xl bg-gradient-to-br from-primary/10 via-secondary/5 to-card border border-primary/20 p-6 md:p-8 flex flex-col justify-between">
              <p className="text-foreground text-base md:text-lg italic leading-relaxed mb-4">
                "Planning from the UK for a Ghana event was stressful. VibeLink made the invitation side effortless."
              </p>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <div>
                  <p className="font-bold text-foreground text-sm">Afia Mensah</p>
                  <p className="text-xs text-muted-foreground">London, UK · Ghana Wedding Client</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                  <Wallet className="h-3.5 w-3.5 text-primary" /> Paid online · Fully remote
                </span>
              </div>
            </div>

            <div className="rounded-2xl bg-card border border-border p-6 flex flex-col justify-between">
              <div>
                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-secondary mb-2">
                  Guest Travel Prep
                </span>
                <h3 className="font-bold text-foreground text-base mb-2">
                  Flying Guests Into Kotoka (ACC)?
                </h3>
                <p className="text-xs text-muted-foreground leading-relaxed mb-4">
                  Check Ghana e-Visa/ETA entry updates, MoMo fee calculators, and Ghana scam-safety tools on our sister tech hub, TechTrendi, before sharing travel notes with overseas guests.
                </p>
              </div>
              <a
                href="https://techtrendi.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-primary hover:underline"
              >
                Visit TechTrendi Ghana Tools <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Diaspora FAQ */}
      <section className="py-16 lg:py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-10 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Questions From Abroad
            </h2>
            <p className="text-muted-foreground text-sm md:text-base">
              Tap a question — instant answer below.
            </p>
          </div>
          <WhatsAppFAQ
            faqs={faqs}
            intro="Hi 👋 Here are the top answers for Ghanaian families and couples planning from abroad:"
          />
        </div>
      </section>

      {/* 6. Final CTA */}
      <section className="py-16 lg:py-20 bg-gradient-to-br from-[#6B46C1] via-[#553C9A] to-[#322659] text-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl text-center">
          <Calendar className="h-10 w-10 text-secondary mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-black mb-4">
            Lock In Your Ghana Celebration Before Flights & Venues Fill Up
          </h2>
          <p className="text-white/80 text-base md:text-lg mb-8">
            Start with a 2-minute intake form, or book a free consultation call while you're planning across time zones.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Button asChild size="lg" variant="gold" className="font-bold">
              <Link to="/get-started?package=wedding&addons=book-a-ride,nearby-accommodation">
                Start Your Order <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10">
              <Link to="/book-consultation">Book Free Consultation</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10">
              <a href="https://wa.me/4915757178561" target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 h-4 w-4" /> WhatsApp Us
              </a>
            </Button>
          </div>
          <p className="text-white/65 text-xs mt-5 inline-flex items-center gap-1.5">
            <Shield className="h-3.5 w-3.5 text-green-400" />
            Standard 5–7 business days · 48h Rush +GHS 300 · Full deposit refund before design begins
          </p>
        </div>
      </section>
    </Layout>
  );
}
