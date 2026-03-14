import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  Clock,
  MapPin,
  Menu,
  Phone,
  Scissors,
  Star,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";

/* ─────────────────── DATA ─────────────────── */

const hairStyles = [
  {
    id: 1,
    name: "Fade Cut",
    image: "/assets/generated/style-fade.dim_400x300.jpg",
    description:
      "A clean, gradual blend from skin to longer hair. Perfect for a sharp, modern look.",
    gender: "Men",
  },
  {
    id: 2,
    name: "Pompadour",
    image: "/assets/generated/style-pompadour.dim_400x300.jpg",
    description:
      "A classic style with volume on top swept back. Timeless and bold.",
    gender: "Men",
  },
  {
    id: 3,
    name: "Layered Cut",
    image: "/assets/generated/style-layers.dim_400x300.jpg",
    description:
      "Beautiful layers that add movement and texture. Great for all hair types.",
    gender: "Women",
  },
  {
    id: 4,
    name: "Undercut",
    image: "/assets/generated/style-undercut.dim_400x300.jpg",
    description:
      "Shaved or very short sides with longer hair on top. Edgy and versatile.",
    gender: "Men",
  },
  {
    id: 5,
    name: "Bob Cut",
    image: "/assets/generated/style-bob.dim_400x300.jpg",
    description:
      "A sleek chin-length cut that is elegant and easy to maintain.",
    gender: "Women",
  },
  {
    id: 6,
    name: "Textured Crop",
    image: "/assets/generated/style-textured-crop.dim_400x300.jpg",
    description: "Short crop with textured top. Low maintenance and stylish.",
    gender: "Men",
  },
];

const howToGuides = [
  {
    id: 1,
    title: "Basic Fade Cut",
    icon: "✂",
    steps: [
      "Wash and dry hair completely.",
      "Section the hair — separate top from sides.",
      "Start with clippers on a low guard (guard 1) on the sides.",
      "Work upward gradually increasing guard size.",
      "Blend the transition zone with a guard 2–3.",
      "Trim and taper around ears and neckline.",
      "Style as desired.",
    ],
  },
  {
    id: 2,
    title: "Simple Undercut",
    icon: "⚡",
    steps: [
      "Comb all hair down flat.",
      "Use a clipper with guard 0 or 1 on the sides and back.",
      "Create a clear horizontal guideline above the ears.",
      "Keep the top hair long.",
      "Blend the edge slightly.",
      "Style the top with pomade or wax.",
    ],
  },
  {
    id: 3,
    title: "Women's Bob Cut",
    icon: "♦",
    steps: [
      "Wash and detangle hair.",
      "Divide hair into sections — back, left, right.",
      "Start cutting from the back at chin length.",
      "Work forward to the sides matching the back length.",
      "Check both sides are even.",
      "Trim any flyaways.",
      "Blow-dry and straighten for a polished finish.",
    ],
  },
  {
    id: 4,
    title: "Layered Haircut",
    icon: "◈",
    steps: [
      "Start with clean, damp hair.",
      "Section hair into top, mid, and bottom layers.",
      "Cut the bottom layer straight across.",
      "Pull up the mid section and cut at a slight angle.",
      "Cut the top section shorter to create layers.",
      "Check for evenness.",
      "Add texturizing cuts if desired.",
      "Style with a round brush while blow-drying.",
    ],
  },
];

const proTips = [
  {
    id: "tip-cut-less",
    icon: "✂",
    text: "Always cut less than you think — you can always cut more.",
  },
  {
    id: "tip-sharp-scissors",
    icon: "⭐",
    text: "Use sharp, professional scissors for clean cuts.",
  },
  {
    id: "tip-dry-hair",
    icon: "💡",
    text: "Cut hair when dry if possible — wet hair appears longer and can shrink when dry.",
  },
];

/* ─────────────────── NAVBAR ─────────────────── */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#home", ocid: "nav.home.link" },
    { label: "Styles", href: "#styles", ocid: "nav.styles.link" },
    { label: "How-To Guide", href: "#howto", ocid: "nav.howto.link" },
    { label: "Videos", href: "#videos", ocid: "nav.videos.link" },
    { label: "Contact", href: "#contact", ocid: "nav.contact.link" },
  ];

  const handleNavClick = (href: string) => {
    setMenuOpen(false);
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.13_0.005_45/0.97)] backdrop-blur-md shadow-[0_4px_30px_oklch(0_0_0/0.5)] border-b border-[oklch(0.78_0.16_75/0.15)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <button
            type="button"
            onClick={() => handleNavClick("#home")}
            className="flex items-center gap-2.5 group"
          >
            <div className="relative">
              <Scissors
                className="w-6 h-6 text-primary transition-transform duration-300 group-hover:rotate-12"
                strokeWidth={1.5}
              />
            </div>
            <span className="font-display font-bold text-lg md:text-xl tracking-wide gold-gradient-text">
              PRAKASH STYLE SHOP
            </span>
          </button>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                data-ocid={link.ocid}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-primary transition-colors duration-200 relative group font-body tracking-wide"
              >
                {link.label}
                <span className="absolute bottom-0 left-4 right-4 h-px bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-left" />
              </a>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            className="md:hidden p-2 text-foreground/70 hover:text-primary transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
          >
            {menuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="md:hidden overflow-hidden bg-[oklch(0.13_0.005_45/0.98)] backdrop-blur-lg border-b border-[oklch(0.78_0.16_75/0.15)]"
          >
            <nav className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  data-ocid={link.ocid}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="px-4 py-3 text-sm font-medium text-foreground/80 hover:text-primary hover:bg-[oklch(0.78_0.16_75/0.08)] rounded-md transition-colors font-body tracking-wide"
                >
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

/* ─────────────────── HERO ─────────────────── */

function HeroSection() {
  const handleExplore = () => {
    const el = document.querySelector("#styles");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/assets/generated/hero-banner.dim_1200x500.jpg"
          alt="Prakash Hair Style Salon"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Multi-layer overlay for depth */}
        <div className="absolute inset-0 bg-gradient-to-b from-[oklch(0.13_0.005_45/0.7)] via-[oklch(0.13_0.005_45/0.6)] to-[oklch(0.13_0.005_45/0.95)]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[oklch(0.13_0.005_45/0.5)] via-transparent to-[oklch(0.13_0.005_45/0.5)]" />
        {/* Subtle gold vignette at bottom */}
        <div className="absolute bottom-0 left-0 right-0 h-48 bg-gradient-to-t from-background to-transparent" />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        {/* Decorative top element */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <span className="h-px w-12 md:w-20 bg-primary/60" />
          <Scissors className="w-5 h-5 text-primary" strokeWidth={1.5} />
          <span className="h-px w-12 md:w-20 bg-primary/60" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display font-bold text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight mb-4"
        >
          <span className="gold-gradient-text">PRAKASH</span>
          <br />
          <span className="text-foreground">STYLE SHOP</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="font-body text-lg md:text-xl text-foreground/70 mb-8 tracking-widest uppercase"
        >
          Your Style, Our Expertise
        </motion.p>

        {/* Star rating decoration */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center justify-center gap-1 mb-10"
        >
          {["star1", "star2", "star3", "star4", "star5"].map((starId) => (
            <Star key={starId} className="w-4 h-4 fill-primary text-primary" />
          ))}
          <span className="ml-2 text-sm text-foreground/60 font-body">
            Premium Barbershop
          </span>
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          <Button
            data-ocid="hero.primary_button"
            onClick={handleExplore}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90 font-body font-semibold tracking-widest uppercase text-sm px-10 py-6 rounded-none transition-all duration-300 hover:shadow-gold hover:scale-105 border border-primary/50"
          >
            Explore Styles
          </Button>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.2 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{
              duration: 1.8,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          >
            <ChevronDown className="w-6 h-6 text-primary/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────── STYLES GALLERY ─────────────────── */

function StylesSection() {
  return (
    <section
      id="styles"
      data-ocid="styles.section"
      className="py-24 px-4 bg-background"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-10 bg-primary/50" />
            <span className="text-primary font-body text-sm tracking-[0.3em] uppercase">
              Gallery
            </span>
            <span className="h-px w-10 bg-primary/50" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Hair Styles
          </h2>
          <p className="font-body text-foreground/60 max-w-xl mx-auto text-base">
            Explore our curated collection of premium haircuts, crafted with
            skill and precision.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hairStyles.map((style, index) => (
            <motion.div
              key={style.id}
              data-ocid={`styles.item.${style.id}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative rounded-lg overflow-hidden bg-card border border-border card-hover cursor-pointer"
            >
              {/* Image */}
              <div className="relative overflow-hidden aspect-[4/3]">
                <img
                  src={style.image}
                  alt={style.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  loading="lazy"
                />
                {/* Image overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[oklch(0.10_0.005_45/0.85)] via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity duration-300" />

                {/* Gender Badge */}
                <div className="absolute top-3 right-3">
                  <Badge
                    className={`font-body text-xs tracking-wider uppercase px-2.5 py-0.5 border ${
                      style.gender === "Men"
                        ? "bg-[oklch(0.78_0.16_75/0.2)] text-primary border-primary/40"
                        : "bg-[oklch(0.7_0.12_340/0.2)] text-pink-300 border-pink-400/40"
                    }`}
                  >
                    {style.gender}
                  </Badge>
                </div>
              </div>

              {/* Content */}
              <div className="p-5">
                <h3 className="font-display text-xl font-semibold text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
                  {style.name}
                </h3>
                <p className="font-body text-sm text-foreground/60 leading-relaxed">
                  {style.description}
                </p>
              </div>

              {/* Gold bottom border on hover */}
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── HOW-TO GUIDE ─────────────────── */

function HowToSection() {
  return (
    <section
      id="howto"
      data-ocid="howto.section"
      className="py-24 px-4 bg-[oklch(0.15_0.006_45)] relative overflow-hidden"
    >
      {/* Background decorative element */}
      <div className="absolute top-0 left-0 right-0 h-px section-divider" />
      <div className="absolute bottom-0 left-0 right-0 h-px section-divider" />
      <div className="absolute -top-40 -right-40 w-96 h-96 rounded-full bg-[oklch(0.78_0.16_75/0.04)] blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-[oklch(0.78_0.16_75/0.04)] blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-10 bg-primary/50" />
            <span className="text-primary font-body text-sm tracking-[0.3em] uppercase">
              Tutorial
            </span>
            <span className="h-px w-10 bg-primary/50" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            How To Cut Hair at Home
          </h2>
          <p className="font-body text-foreground/60 max-w-xl mx-auto text-base">
            Step-by-step guides to help you achieve professional-looking cuts
            from the comfort of your home.
          </p>
        </motion.div>

        {/* Accordion */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.7, delay: 0.1 }}
        >
          <Accordion type="single" collapsible className="space-y-3">
            {howToGuides.map((guide, index) => (
              <AccordionItem
                key={guide.id}
                value={`guide-${guide.id}`}
                data-ocid={`howto.item.${guide.id}`}
                className="bg-card border border-border rounded-lg overflow-hidden data-[state=open]:border-primary/40 transition-colors duration-200"
              >
                <AccordionTrigger className="px-6 py-5 hover:no-underline hover:bg-[oklch(0.78_0.16_75/0.05)] transition-colors duration-200 group">
                  <div className="flex items-center gap-4 text-left">
                    <span
                      className="text-2xl font-display text-primary"
                      aria-hidden="true"
                    >
                      {guide.icon}
                    </span>
                    <div>
                      <span className="font-body text-xs text-primary/70 tracking-[0.2em] uppercase block mb-0.5">
                        Guide {String(index + 1).padStart(2, "0")}
                      </span>
                      <span className="font-display text-lg font-semibold text-foreground group-data-[state=open]:text-primary transition-colors">
                        {guide.title}
                      </span>
                    </div>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-6">
                  <div className="border-t border-border/50 pt-5 mt-1">
                    <ol className="space-y-3">
                      {guide.steps.map((step, stepIndex) => (
                        // biome-ignore lint/suspicious/noArrayIndexKey: step order is fixed and static
                        <li key={stepIndex} className="flex items-start gap-3">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-[oklch(0.78_0.16_75/0.15)] border border-primary/30 text-primary text-xs font-semibold font-body flex items-center justify-center mt-0.5">
                            {stepIndex + 1}
                          </span>
                          <span className="font-body text-sm text-foreground/75 leading-relaxed pt-0.5">
                            {step}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>
      </div>
    </section>
  );
}

/* ─────────────────── VIDEO TUTORIALS ─────────────────── */

const videoTutorials = [
  {
    id: 1,
    youtubeId: "dQw4w9WgXcQ",
    title: "Classic Fade Haircut Tutorial",
  },
  {
    id: 2,
    youtubeId: "ScMzIvxBSi4",
    title: "Undercut Tutorial for Beginners",
  },
  {
    id: 3,
    youtubeId: "tgbNymZ7vqY",
    title: "Women's Bob Cut Step by Step",
  },
  {
    id: 4,
    youtubeId: "kJQP7kiw5Fk",
    title: "Layered Haircut Tutorial",
  },
];

function VideoSection() {
  return (
    <section
      id="videos"
      data-ocid="videos.section"
      className="py-24 px-4 bg-background relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full bg-[oklch(0.78_0.16_75/0.03)] blur-3xl pointer-events-none" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 rounded-full bg-[oklch(0.78_0.16_75/0.03)] blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-10 bg-primary/50" />
            <span className="text-primary font-body text-sm tracking-[0.3em] uppercase">
              Tutorial
            </span>
            <span className="h-px w-10 bg-primary/50" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
            Video Tutorials
          </h2>
          <p className="font-body text-foreground/60 max-w-xl mx-auto text-base">
            Watch and learn from professional haircut tutorials — pause, rewind,
            and master each technique at your own pace.
          </p>
        </motion.div>

        {/* Video Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {videoTutorials.map((video, index) => (
            <motion.div
              key={video.id}
              data-ocid={`videos.item.${video.id}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group bg-card border border-border rounded-lg overflow-hidden card-hover"
            >
              {/* Video title */}
              <div className="px-5 pt-5 pb-3 flex items-center gap-3">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[oklch(0.78_0.16_75/0.15)] border border-primary/30 flex items-center justify-center text-primary text-xs font-semibold font-body">
                  {index + 1}
                </span>
                <h3 className="font-display text-base font-semibold text-foreground group-hover:text-primary transition-colors duration-200 leading-snug">
                  {video.title}
                </h3>
              </div>

              {/* Responsive iframe wrapper */}
              <div className="px-5 pb-5">
                <div className="relative w-full aspect-video rounded-md overflow-hidden bg-[oklch(0.10_0.004_45)] border border-border/60">
                  <iframe
                    src={`https://www.youtube.com/embed/${video.youtubeId}`}
                    title={video.title}
                    className="absolute inset-0 w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  />
                </div>
              </div>

              {/* Gold bottom border on hover */}
              <div className="h-0.5 bg-primary scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── PRO TIPS ─────────────────── */

function TipsSection() {
  return (
    <section
      id="tips"
      data-ocid="tips.section"
      className="py-24 px-4 bg-background"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="h-px w-10 bg-primary/50" />
            <span className="text-primary font-body text-sm tracking-[0.3em] uppercase">
              Expert Advice
            </span>
            <span className="h-px w-10 bg-primary/50" />
          </div>
          <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground">
            Pro Tips
          </h2>
        </motion.div>

        {/* Tips Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {proTips.map((tip, index) => (
            <motion.div
              key={tip.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="relative p-8 bg-card border border-border rounded-lg group card-hover"
            >
              {/* Number watermark */}
              <span className="absolute top-4 right-5 font-display text-6xl font-bold text-foreground/5 select-none">
                {String(index + 1).padStart(2, "0")}
              </span>

              {/* Icon */}
              <div className="w-12 h-12 rounded-lg bg-[oklch(0.78_0.16_75/0.12)] border border-primary/20 flex items-center justify-center text-2xl mb-6 group-hover:bg-[oklch(0.78_0.16_75/0.2)] transition-colors duration-200">
                {tip.icon}
              </div>

              {/* Text */}
              <p className="font-body text-foreground/75 leading-relaxed text-base">
                "{tip.text}"
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────── CONTACT / FOOTER ─────────────────── */

function ContactSection() {
  return (
    <section
      id="contact"
      data-ocid="contact.section"
      className="relative overflow-hidden"
    >
      {/* Top divider */}
      <div className="h-px section-divider" />

      <div className="bg-[oklch(0.13_0.005_45)] py-24 px-4">
        {/* Decorative glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[oklch(0.78_0.16_75/0.04)] blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10">
          {/* Section Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="text-center mb-14"
          >
            <div className="flex items-center justify-center gap-3 mb-4">
              <span className="h-px w-10 bg-primary/50" />
              <span className="text-primary font-body text-sm tracking-[0.3em] uppercase">
                Find Us
              </span>
              <span className="h-px w-10 bg-primary/50" />
            </div>
            <h2 className="font-display text-4xl md:text-5xl font-bold text-foreground mb-4">
              Visit Us
            </h2>
            <p className="font-body text-foreground/60 max-w-md mx-auto">
              Come in for a fresh cut and experience the Prakash difference.
            </p>
          </motion.div>

          {/* Info Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {/* Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0 }}
              className="p-7 bg-card border border-border rounded-lg text-center group card-hover"
            >
              <div className="w-12 h-12 rounded-full bg-[oklch(0.78_0.16_75/0.12)] border border-primary/30 flex items-center justify-center mx-auto mb-4 group-hover:bg-[oklch(0.78_0.16_75/0.2)] transition-colors">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display text-base font-semibold text-foreground mb-2">
                Address
              </h3>
              <p className="font-body text-sm text-foreground/65 leading-relaxed">
                Prakash Style Shop
                <br />
                Gandhi Silai Road
              </p>
            </motion.div>

            {/* Phone */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="p-7 bg-card border border-border rounded-lg text-center group card-hover"
            >
              <div className="w-12 h-12 rounded-full bg-[oklch(0.78_0.16_75/0.12)] border border-primary/30 flex items-center justify-center mx-auto mb-4 group-hover:bg-[oklch(0.78_0.16_75/0.2)] transition-colors">
                <Phone className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display text-base font-semibold text-foreground mb-2">
                Phone
              </h3>
              <a
                href="tel:9790238440"
                className="font-body text-sm text-foreground/65 hover:text-primary transition-colors"
              >
                9790238440
              </a>
            </motion.div>

            {/* Hours */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="p-7 bg-card border border-border rounded-lg text-center group card-hover"
            >
              <div className="w-12 h-12 rounded-full bg-[oklch(0.78_0.16_75/0.12)] border border-primary/30 flex items-center justify-center mx-auto mb-4 group-hover:bg-[oklch(0.78_0.16_75/0.2)] transition-colors">
                <Clock className="w-5 h-5 text-primary" />
              </div>
              <h3 className="font-display text-base font-semibold text-foreground mb-2">
                Hours
              </h3>
              <p className="font-body text-sm text-foreground/65 leading-relaxed">
                Mon–Sat: 9:00 AM – 8:00 PM
                <br />
                Sunday: 10:00 AM – 6:00 PM
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="bg-[oklch(0.10_0.004_45)] border-t border-[oklch(0.78_0.16_75/0.15)] py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center">
          {/* Brand */}
          <div className="flex items-center gap-2">
            <Scissors className="w-4 h-4 text-primary/70" strokeWidth={1.5} />
            <span className="font-display text-sm font-semibold gold-gradient-text">
              PRAKASH STYLE SHOP
            </span>
          </div>

          {/* Copyright */}
          <p className="font-body text-xs text-foreground/40">
            © {new Date().getFullYear()} PRAKASH STYLE SHOP. All rights
            reserved.
          </p>

          {/* Attribution */}
          <a
            href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(
              typeof window !== "undefined" ? window.location.hostname : "",
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="font-body text-xs text-foreground/35 hover:text-foreground/55 transition-colors"
          >
            Built with ♥ using caffeine.ai
          </a>
        </div>
      </footer>
    </section>
  );
}

/* ─────────────────── APP ─────────────────── */

export default function App() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main>
        <HeroSection />
        <StylesSection />
        <HowToSection />
        <VideoSection />
        <TipsSection />
        <ContactSection />
      </main>
    </div>
  );
}
