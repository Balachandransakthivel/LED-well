import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  CirclePlus,
  Download,
  Grid2X2,
  Instagram,
  Linkedin,
  Loader2,
  Menu,
  Minus,
  MoveRight,
  PackageOpen,
  Printer,
  Search,
  ShoppingBag,
  X,
} from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent, type ReactNode } from "react";

const heroSlides = [
  { key: "spot", title: "SPOT ON", subtitle: "Premium Architectural Lights", image: "/assets/hero-spot-on.webp" },
  { key: "ibro", title: "IBRO", subtitle: "Small in Size, Grand in Illumination!", image: "/assets/hero-ibro.webp" },
  { key: "scape", title: "SCAPELIGHT", subtitle: "Premium Lights For Your Landscape", image: "/assets/hero-scape.webp" },
  { key: "orchid", title: "ORCHID", subtitle: "Most Versatile COB Wall Washer", image: "/assets/hero-orchid.webp" },
];

type ProductSpecs = {
  wattage: string;
  cct: string;
  ip: string;
  beam: string;
  finish: string;
  warranty: string;
};

type ViewerData = {
  code: string;
  place: string;
  category: string;
  image: string;
  desc: string;
  specs: ProductSpecs;
};

type SubCategory = {
  label: string;
  count: number;
  image: string;
  code: string;
  desc: string;
  specs: ProductSpecs;
};

type AccordionCategory = {
  key: string;
  name: string;
  count: number;
  collapsedImage: string;
  subs: SubCategory[];
};

const defaultSpecs: Record<string, ProductSpecs> = {
  cob: { wattage: "12W / 18W / 24W", cct: "2700K / 3000K / 4000K", ip: "IP20 / IP44", beam: "15° / 24° / 36°", finish: "Matte Black · White", warranty: "5 Years" },
  general: { wattage: "9W / 15W / 22W", cct: "3000K / 4000K / 6000K", ip: "IP20", beam: "110° Diffused", finish: "Architectural White", warranty: "3 Years" },
  hanging: { wattage: "12W / 18W", cct: "2700K / 3000K", ip: "IP20", beam: "36° Architectural", finish: "Anodised Black · Brass", warranty: "3 Years" },
  outdoor: { wattage: "7W / 12W / 24W", cct: "3000K Warm", ip: "IP65 / IP67", beam: "24° / Asymmetric", finish: "Die-Cast Grey · SS316", warranty: "5 Years" },
  mirror: { wattage: "10W / 16W", cct: "3000K / 4000K", ip: "IP44 Damp-Rated", beam: "120° Uniform", finish: "Brushed Gold · Chrome", warranty: "3 Years" },
  profiles: { wattage: "Custom Linear", cct: "2700K–6000K Tape", ip: "IP20 / IP65", beam: "Dot-Free Opal", finish: "Aluminium · Matte Black", warranty: "5 Years" },
  strip: { wattage: "9.6W–19.2W / m", cct: "2700K / 3000K / Tunable", ip: "IP20 / IP67", beam: "120° Continuous", finish: "CRI 92+ PCB", warranty: "3 Years" },
  surface: { wattage: "12W / 15W / 20W", cct: "2700K / 3000K / 4000K", ip: "IP20 / IP65", beam: "24° / 36° / Wide", finish: "Black · White", warranty: "5 Years" },
  track: { wattage: "15W / 25W / 35W", cct: "3000K / 4000K", ip: "IP20", beam: "15° / 24° / 36°", finish: "Matte Black", warranty: "5 Years" },
  nxt: { wattage: "12W–40W Modular", cct: "2700K–4000K CRI 95+", ip: "IP20 / IP65", beam: "Precision Optics", finish: "Obsidian · Champagne", warranty: "5 Years" },
};

// EXACT 10 official collapsed dark-grey tile icons + ALL 31 exact official white-background sub-category photos from ledwell.in
const accordionRowOne: AccordionCategory[] = [
  {
    key: "cob",
    name: "COB LIGHT",
    count: 61,
    collapsedImage: "/assets/category-recessed.webp",
    subs: [
      { label: "COB General Lights", count: 54, image: "/assets/official/cat_cobgeneral.webp", code: "LW-SL-618", desc: "Deep-recessed architectural COB downlight with low-glare gold reflector.", specs: defaultSpecs.cob },
      { label: "COB Wall Washer", count: 1, image: "/assets/official/cat_cobwallwasher.webp", code: "LW-WW-210", desc: "Dual-head asymmetric recessed COB wall washer for vertical surface luminance.", specs: defaultSpecs.cob },
      { label: "COB Water Resistant", count: 1, image: "/assets/official/cat_cobip65.webp", code: "LW-SL-622", desc: "IP65 sealed COB luminaire crafted for washrooms, spas, and damp soffits.", specs: { ...defaultSpecs.cob, ip: "IP65 Sealed" } },
      { label: "Laser Lights", count: 2, image: "/assets/official/cat_coblaser2.webp", code: "LW-LS-305", desc: "Ultra-narrow 3-aperture optical laser bar for dramatic architectural accents.", specs: { ...defaultSpecs.cob, beam: "15° Tight Cutoff" } },
      { label: "Spot Lights", count: 3, image: "/assets/official/cat_cobspotlight.webp", code: "LW-SP-112", desc: "Precision trimless adjustable spotlight with crisp beam control.", specs: defaultSpecs.cob },
    ],
  },
  {
    key: "general",
    name: "GENERAL LIGHTS",
    count: 51,
    collapsedImage: "/assets/category-general.webp",
    subs: [
      { label: "Back Lights", count: 2, image: "/assets/official/cat_gn_backlight.webp", code: "LW-BL-105-RD", desc: "Slim backlit ceiling luminaire engineered for even, shadow-free illumination.", specs: defaultSpecs.general },
      { label: "Down Lights", count: 2, image: "/assets/official/cat_gn_downlight.webp", code: "LW-GD-204", desc: "Clean black-rim architectural downlight for residential and commercial interiors.", specs: defaultSpecs.general },
      { label: "Panel Lights", count: 47, image: "/assets/official/cat_gn_panellight.webp", code: "LW-BL-105-SQ", desc: "Edge-clean square architectural LED panel for balanced ambient lighting.", specs: defaultSpecs.general },
    ],
  },
  {
    key: "hanging",
    name: "HANGING LIGHTS",
    count: 8,
    collapsedImage: "/assets/category-hanging.webp",
    subs: [
      { label: "Hanging Lights", count: 8, image: "/assets/official/cat_hanging.webp", code: "LW-HL-210", desc: "Sculptural suspended pendant luminaire for dining tables and double-height foyers.", specs: defaultSpecs.hanging },
    ],
  },
  {
    key: "outdoor",
    name: "OUTDOOR LIGHTS",
    count: 73,
    collapsedImage: "/assets/category-outdoor.webp",
    subs: [
      { label: "Base Light", count: 9, image: "/assets/official/cat_outdoor_basl.webp", code: "LW-BL-410", desc: "Recessed SS316 inground base light for pathways and architectural uplighting.", specs: { ...defaultSpecs.outdoor, ip: "IP67" } },
      { label: "Bollard Gate Light", count: 7, image: "/assets/official/cat_outdoor_gl.webp", code: "LW-GL-420", desc: "Weatherproof landscape bollard casting soft warm light across courts and lawns.", specs: defaultSpecs.outdoor },
      { label: "Ceiling Light", count: 5, image: "/assets/official/cat_outdoor_cl.webp", code: "LW-CL-408", desc: "Compact damp-rated outdoor ceiling light for covered verandas and porches.", specs: defaultSpecs.outdoor },
      { label: "Foot Lights", count: 12, image: "/assets/official/cat_outdoor_fl.webp", code: "LW-FL-402", desc: "Low-glare recessed step illumination guiding movement along outdoor stairs.", specs: defaultSpecs.outdoor },
      { label: "Wall Lights", count: 40, image: "/assets/official/cat_outdoor_wl.webp", code: "LW-WL-456", desc: "Bidirectional up-down facade wall lamp with crisp architectural beam geometry.", specs: defaultSpecs.outdoor },
    ],
  },
  {
    key: "mirror",
    name: "PREMIUM MIRROR LIGHTS",
    count: 18,
    collapsedImage: "/assets/category-wall.webp",
    subs: [
      { label: "LED Batten", count: 5, image: "/assets/official/cat_batn.webp", code: "LW-ML-312", desc: "Minimalist linear mirror batten delivering crisp shadow-free vanity illumination.", specs: defaultSpecs.mirror },
      { label: "Premium Wall Lights", count: 13, image: "/assets/official/cat_pmirl.webp", code: "LW-PM-318", desc: "Sculpted brushed-gold architectural wall luminaire for statement lobbies and suites.", specs: defaultSpecs.mirror },
    ],
  },
];

const accordionRowTwo: AccordionCategory[] = [
  {
    key: "profiles",
    name: "PROFILES",
    count: 64,
    collapsedImage: "/assets/category-profiles.webp",
    subs: [
      { label: "Accessories", count: 24, image: "/assets/official/Prof_CAT-1.webp", code: "LW-AP-ACC", desc: "Precision corner joiners, mounting brackets, and end-caps for clean linear runs.", specs: defaultSpecs.profiles },
      { label: "Aluminium Profile", count: 23, image: "/assets/official/Prof_CAT-3.webp", code: "LW-AP-359", desc: "Anodised architectural aluminium channel with opal diffuser for continuous light.", specs: defaultSpecs.profiles },
      { label: "Architectural Profile", count: 7, image: "/assets/official/Prof_CAT-4.webp", code: "LW-AP-362", desc: "Deep trimless plaster-in linear extrusion engineered for seamless ceilings.", specs: defaultSpecs.profiles },
      { label: "Black Profile", count: 10, image: "/assets/official/Prof_CAT-2.webp", code: "LW-SUR-AP-358", desc: "Matte black linear aluminium profile with crisp smoked optical diffuser.", specs: defaultSpecs.profiles },
    ],
  },
  {
    key: "strips",
    name: "STRIP LIGHTS & ACCESSORIES",
    count: 48,
    collapsedImage: "/assets/category-strips.webp",
    subs: [
      { label: "Controllers & Amplifiers", count: 5, image: "/assets/official/Strip_Cat-2.webp", code: "LW-ST-CTRL", desc: "RF dimming and CCT controller paired with precision PWM amplifier module.", specs: defaultSpecs.strip },
      { label: "Rope Lights", count: 2, image: "/assets/official/Strip_Cat-7.webp", code: "LW-ST-ROPE", desc: "Flexible IP67 linear neon rope for curved architectural coves and exteriors.", specs: { ...defaultSpecs.strip, ip: "IP67" } },
      { label: "Sensor", count: 7, image: "/assets/official/Strip_Cat-6.webp", code: "LW-ST-SENS", desc: "Discreet recessed PIR motion and daylight sensor for intelligent automation.", specs: defaultSpecs.strip },
      { label: "SMPS Drivers", count: 16, image: "/assets/official/Strip_Cat-4.webp", code: "LW-ST-DRV", desc: "Flicker-free constant-voltage architectural drivers rated for continuous runs.", specs: defaultSpecs.strip },
      { label: "Strip Lights", count: 18, image: "/assets/official/Strip_CAT.webp", code: "LW-ST-LED", desc: "High-CRI architectural LED tape for coves, shelves, and millwork illumination.", specs: defaultSpecs.strip },
    ],
  },
  {
    key: "surface",
    name: "SURFACE LIGHTS",
    count: 18,
    collapsedImage: "/assets/category-surface.webp",
    subs: [
      { label: "Surface Down Lights", count: 4, image: "/assets/official/surface_down_3-16.webp", code: "LW-SD-501", desc: "Ultra-slim round surface-mounted downlight crafted for clean concrete ceilings.", specs: defaultSpecs.surface },
      { label: "Surface Spot Lights", count: 9, image: "/assets/official/surface_cat-2.webp", code: "LW-SS-512", desc: "Compact spherical surface spot designed for accent lighting art and joinery.", specs: defaultSpecs.surface },
      { label: "Surface Wall Lights", count: 5, image: "/assets/official/surface_cat-1.webp", code: "LW-SW-518", desc: "Directional architectural cylinder wall sconce with smooth glare cutoff.", specs: defaultSpecs.surface },
    ],
  },
  {
    key: "track",
    name: "TRACK LIGHTS",
    count: 13,
    collapsedImage: "/assets/category-track.webp",
    subs: [
      { label: "Track Accessories", count: 7, image: "/assets/official/Track_Cat-2.webp", code: "LW-TR-ACC", desc: "Magnetic feed connectors, L-joins, and precision suspension hardware.", specs: defaultSpecs.track },
      { label: "Track Spot Lights", count: 6, image: "/assets/official/Track_Cat-1.webp", code: "LW-TR-SPOT", desc: "Directional low-profile track spotlight with crisp honeycomb glare control.", specs: defaultSpecs.track },
    ],
  },
  {
    key: "nxt",
    name: "NXT SERIES",
    count: 79,
    collapsedImage: "/assets/category-nxt.webp",
    subs: [
      { label: "NXT Architectural Series", count: 79, image: "/assets/official/nxtcat.jpg", code: "LW-NXT-01", desc: "Flagship next-generation optical lighting modules engineered for signature spaces.", specs: defaultSpecs.nxt },
    ],
  },
];

const allCategories = [...accordionRowOne, ...accordionRowTwo];

const featuredProducts: ViewerData[] = [
  {
    code: "LW-SL-622",
    place: "WASHROOMS",
    category: "COB Water Resistant",
    image: "/assets/featured-622.webp",
    desc: "A compact IP65 architectural surface light built for clean, even illumination in washrooms and sheltered spaces.",
    specs: { wattage: "12W", cct: "3000K / 4000K", ip: "IP65 Sealed", beam: "36° Anti-Glare", finish: "Matte Black", warranty: "5 Years" },
  },
  {
    code: "LW-SL-618",
    place: "BEDROOM, LIVING AREA, DINING",
    category: "COB General Lights",
    image: "/assets/featured-618.webp",
    desc: "A refined recessed downlight with warm gold inner reflector that integrates seamlessly into living interiors.",
    specs: { wattage: "15W", cct: "2700K / 3000K", ip: "IP20", beam: "24° Precision", finish: "Black · Gold Trim", warranty: "5 Years" },
  },
  {
    code: "LW-WL-456",
    place: "OUTDOOR COVERED",
    category: "Outdoor Wall Lights",
    image: "/assets/featured-456.webp",
    desc: "Bidirectional up-down architectural wall lamp engineered for porches, columns, and covered facades.",
    specs: { wattage: "2 × 6W", cct: "3000K Warm", ip: "IP65 Weatherproof", beam: "Dual Up-Down", finish: "Anthracite Grey", warranty: "5 Years" },
  },
  {
    code: "LW-BL-410",
    place: "OUTDOOR",
    category: "Outdoor Base Light",
    image: "/assets/featured-410.webp",
    desc: "Heavy-duty recessed inground luminaire with SS316 bezel for guiding steps, paths, and architectural thresholds.",
    specs: { wattage: "7W", cct: "3000K Warm", ip: "IP67 Submersible", beam: "30° Focused", finish: "SS316 · Black Body", warranty: "5 Years" },
  },
  {
    code: "LW-WW-475",
    place: "WALL WASHER",
    category: "Architectural Linear",
    image: "/assets/featured-475.webp",
    desc: "Controlled linear asymmetric grazing luminaire designed to elevate textured stone, plaster, and timber walls.",
    specs: { wattage: "24W", cct: "3000K Warm", ip: "IP65 Outdoor", beam: "15° × 45° Graze", finish: "Anodised Grey", warranty: "5 Years" },
  },
];

// Exact 5 hotspot markers matching brand-exterior.webp in Screen Recording 2026-12-21 153148.mp4
const hotspots = [
  {
    id: "bedroom-soffit",
    x: "38.2%",
    y: "24.3%",
    ...featuredProducts[0],
    place: "WASHROOMS & SOFFIT",
  },
  {
    id: "porch-column",
    x: "31.3%",
    y: "52.8%",
    ...featuredProducts[2],
  },
  {
    id: "porch-steps",
    x: "33.1%",
    y: "75.8%",
    ...featuredProducts[3],
    place: "OUTDOOR STEPS",
  },
  {
    id: "pool-terrace",
    x: "67.4%",
    y: "72.0%",
    ...featuredProducts[4],
  },
  {
    id: "patio-ceiling",
    x: "87.7%",
    y: "58.3%",
    ...featuredProducts[1],
  },
];

const cctOptions = ["2700K Warm", "3000K Neutral", "4000K Cool"];
const finishOptions = ["Matte Black", "Architectural White", "Anodised Grey"];

type CartLine = {
  code: string;
  image: string;
  place: string;
  cct: string;
  finish: string;
  qty: number;
};

function useReveal() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const elements = Array.from(node.querySelectorAll<HTMLElement>("[data-reveal]"));
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
    );
    elements.forEach((element, index) => {
      element.style.setProperty("--reveal-delay", `${Math.min(index % 5, 4) * 75}ms`);
      observer.observe(element);
    });
    return () => observer.disconnect();
  }, []);
  return ref;
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={`eyebrow ${light ? "eyebrow-light" : ""}`}>
      <span />
      {children}
    </div>
  );
}

function Home() {
  const revealRef = useReveal();
  // Infinite bidirectional carousel track: [cloneLast, slide0, slide1, slide2, slide3, cloneFirst]
  const loopSlides = useMemo(
    () => [heroSlides[heroSlides.length - 1], ...heroSlides, heroSlides[0]],
    [],
  );
  const [heroPos, setHeroPos] = useState(1);
  const [heroInstant, setHeroInstant] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDraggingHero, setIsDraggingHero] = useState(false);
  const [heroPaused, setHeroPaused] = useState(false);
  const [activeRowOne, setActiveRowOne] = useState<string | null>(null);
  const [activeRowTwo, setActiveRowTwo] = useState<string | null>(null);
  const [productsOpen, setProductsOpen] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartStep, setCartStep] = useState<1 | 2 | 3>(1);
  const [orderRef, setOrderRef] = useState("");
  const [customerForm, setCustomerForm] = useState({ name: "", email: "", phone: "", company: "", city: "", notes: "" });
  const [openGroup, setOpenGroup] = useState<string | null>(allCategories[0].name);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [hotspot, setHotspot] = useState<string | null>(null);
  const [hoverHotspot, setHoverHotspot] = useState<string | null>(null);
  const [viewerProduct, setViewerProduct] = useState<ViewerData | null>(null);
  const [viewerQty, setViewerQty] = useState(1);
  const [viewerCct, setViewerCct] = useState(cctOptions[1]);
  const [viewerFinish, setViewerFinish] = useState(finishOptions[0]);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const [scrollingDown, setScrollingDown] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [featureIndex, setFeatureIndex] = useState(0);

  const lastScrollY = useRef(0);
  const dragStartX = useRef<number | null>(null);
  const toastTimer = useRef<number | null>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const productsButtonRef = useRef<HTMLButtonElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const cartButtonRef = useRef<HTMLButtonElement>(null);
  const lastViewerTriggerRef = useRef<HTMLElement | null>(null);

  const activeFeature = featuredProducts[featureIndex];
  const activeHotspotId = hotspot ?? hoverHotspot;
  const activeHotspotObj = useMemo(
    () => hotspots.find((h) => h.id === activeHotspotId) ?? null,
    [activeHotspotId],
  );
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.qty, 0), [cart]);

  const searchableItems = useMemo(() => {
    const items: ViewerData[] = [...featuredProducts];
    allCategories.forEach((cat) => {
      cat.subs.forEach((sub) => {
        if (!items.some((i) => i.code === sub.code && i.place === sub.label.toUpperCase())) {
          items.push({ code: sub.code, place: sub.label.toUpperCase(), category: cat.name, image: sub.image, desc: sub.desc, specs: sub.specs });
        }
      });
    });
    return items;
  }, []);

  const searchResults = useMemo(() => {
    const q = searchTerm.trim().toLowerCase();
    if (!q) return featuredProducts.slice(0, 5);
    return searchableItems
      .filter((item) => `${item.code} ${item.place} ${item.category} ${item.desc}`.toLowerCase().includes(q))
      .slice(0, 8);
  }, [searchTerm, searchableItems]);

  const showToast = useCallback((msg: string, ms = 1800) => {
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    setToastMsg(msg);
    toastTimer.current = window.setTimeout(() => setToastMsg(null), ms);
  }, []);

  const closeViewer = useCallback(() => {
    setViewerProduct(null);
    window.setTimeout(() => lastViewerTriggerRef.current?.focus(), 0);
  }, []);

  const openViewer = useCallback((product: ViewerData, trigger?: HTMLElement | null) => {
    if (trigger) lastViewerTriggerRef.current = trigger;
    setViewerQty(1);
    setViewerCct(cctOptions[1]);
    setViewerFinish(finishOptions[0]);
    setViewerProduct(product);
  }, []);

  const closeOverlays = useCallback((restore?: HTMLButtonElement | null) => {
    setProductsOpen(false);
    setMenuOpen(false);
    setSearchOpen(false);
    setCartOpen(false);
    setHotspot(null);
    setHoverHotspot(null);
    restore?.focus();
  }, []);

  useEffect(() => {
    let rafId = 0;
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(() => {
        const current = window.scrollY;
        const delta = current - lastScrollY.current;
        setScrolled(current > 24);
        if (Math.abs(delta) > 10) {
          setScrollingDown(delta > 0 && current > 120);
          lastScrollY.current = current;
        }
        if (!prefersReduced) {
          document.documentElement.style.setProperty("--hero-parallax", `${Math.min(current * 0.08, 72)}px`);
          document.documentElement.style.setProperty("--scroll-progress", `${Math.min(current / Math.max(1, document.body.scrollHeight - window.innerHeight), 1)}`);
        }
        rafId = 0;
      });
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (viewerProduct) closeViewer();
        else if (productsOpen) closeOverlays(productsButtonRef.current);
        else if (menuOpen) closeOverlays(menuButtonRef.current);
        else if (searchOpen) closeOverlays(searchButtonRef.current);
        else if (cartOpen) closeOverlays(cartButtonRef.current);
        else if (hotspot || hoverHotspot) {
          setHotspot(null);
          setHoverHotspot(null);
        }
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
    };
  }, [cartOpen, closeOverlays, closeViewer, hotspot, hoverHotspot, menuOpen, productsOpen, searchOpen, viewerProduct]);

  useEffect(() => {
    const anyOverlay = menuOpen || searchOpen || cartOpen || Boolean(viewerProduct);
    document.body.classList.toggle("overlay-locked", anyOverlay);
    if (searchOpen) window.setTimeout(() => searchInputRef.current?.focus(), 50);
    return () => document.body.classList.remove("overlay-locked");
  }, [cartOpen, menuOpen, searchOpen, viewerProduct]);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced || heroPaused || isDraggingHero) return;
    const timer = window.setInterval(() => {
      setHeroInstant(false);
      setHeroPos((current) => (current >= loopSlides.length - 1 ? 1 : current + 1));
    }, 5500);
    return () => window.clearInterval(timer);
  }, [heroPaused, isDraggingHero, loopSlides.length]);

  useEffect(() => {
    if (!heroInstant) return;
    const raf = window.requestAnimationFrame(() => setHeroInstant(false));
    return () => window.cancelAnimationFrame(raf);
  }, [heroInstant]);

  useEffect(() => {
    const onPointer = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (!target.closest("[data-products-area]")) setProductsOpen(false);
      if (!target.closest("[data-hotspot-area]")) setHotspot(null);
    };
    document.addEventListener("click", onPointer);
    return () => document.removeEventListener("click", onPointer);
  }, []);

  const addToQuote = useCallback(
    (
      item: { code: string; image: string; place?: string },
      options?: { qty?: number; cct?: string; finish?: string; openDrawer?: boolean },
    ) => {
      const qty = options?.qty ?? 1;
      const cct = options?.cct ?? cctOptions[1];
      const finish = options?.finish ?? finishOptions[0];
      showToast(`Adding ${item.code} to quote`, 1200);
      setCart((current) => {
        const idx = current.findIndex((entry) => entry.code === item.code && entry.cct === cct && entry.finish === finish);
        if (idx >= 0) {
          return current.map((entry, i) => (i === idx ? { ...entry, qty: entry.qty + qty } : entry));
        }
        return [...current, { code: item.code, image: item.image, place: item.place ?? "ARCHITECTURAL LIGHTING", cct, finish, qty }];
      });
      setProductsOpen(false);
      if (options?.openDrawer) {
        setCartStep(1);
        setCartOpen(true);
      }
    },
    [showToast],
  );

  const updateCartQty = (idx: number, delta: number) => {
    setCart((current) =>
      current
        .map((entry, i) => (i === idx ? { ...entry, qty: entry.qty + delta } : entry))
        .filter((entry) => entry.qty > 0),
    );
  };

  const submitQuoteOrder = (event: FormEvent) => {
    event.preventDefault();
    const id = `LW-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    setOrderRef(id);
    setCartStep(3);
    showToast(`Quote request ${id} confirmed`, 2400);
  };

  const selectHero = (direction: number) => {
    setHeroInstant(false);
    setHeroPos((current) => {
      const next = current + direction;
      if (next < 0) return loopSlides.length - 2;
      if (next > loopSlides.length - 1) return 1;
      return next;
    });
  };
  const onHeroTransitionEnd = () => {
    if (heroPos === 0) {
      setHeroInstant(true);
      setHeroPos(heroSlides.length);
    } else if (heroPos === loopSlides.length - 1) {
      setHeroInstant(true);
      setHeroPos(1);
    }
  };
  const selectFeature = (direction: number) => setFeatureIndex((current) => (current + direction + featuredProducts.length) % featuredProducts.length);

  const onHeroPointerDown = (event: ReactPointerEvent<HTMLElement>) => {
    if ((event.target as HTMLElement).closest("button, a")) return;
    dragStartX.current = event.clientX;
    setHeroInstant(false);
    setIsDraggingHero(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };
  const onHeroPointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (dragStartX.current === null) return;
    setDragOffset(event.clientX - dragStartX.current);
  };
  const onHeroPointerUp = (event: ReactPointerEvent<HTMLElement>) => {
    if (dragStartX.current === null) return;
    const dx = event.clientX - dragStartX.current;
    const threshold = Math.min(window.innerWidth * 0.09, 68);
    if (dx < -threshold) selectHero(1);
    else if (dx > threshold) selectHero(-1);
    dragStartX.current = null;
    setDragOffset(0);
    setIsDraggingHero(false);
    if (event.currentTarget.hasPointerCapture(event.pointerId)) event.currentTarget.releasePointerCapture(event.pointerId);
  };

  const renderAccordionRow = (
    items: AccordionCategory[],
    activeKey: string | null,
    setActiveKey: (key: string | null) => void,
  ) => (
    <div className="accordion-row" onMouseLeave={() => setActiveKey(null)}>
      {items.map((cat) => {
        const isActive = activeKey === cat.key;
        const hasActive = activeKey !== null;
        return (
          <div
            key={cat.key}
            className={`accordion-panel ${isActive ? "is-expanded" : ""} ${hasActive && !isActive ? "is-compressed" : ""}`}
            onMouseEnter={() => setActiveKey(cat.key)}
            onClick={() => setActiveKey(isActive ? null : cat.key)}
          >
            {/* EXACT official dark-grey category tile image from ledwell.in */}
            <div className="accordion-collapsed" aria-hidden={isActive}>
              <img src={cat.collapsedImage} alt={cat.name} className="accordion-tile-img" loading="eager" />
              <span className="accordion-collapsed-label">{cat.name}</span>
            </div>

            {/* EXACT white expanded card with official white-background sub-category product images */}
            <div className="accordion-expanded" aria-hidden={!isActive}>
              <div className="accordion-head">
                <h3>{cat.name}</h3>
                <span className="accordion-rule" />
              </div>
              <div className="accordion-subs" data-count={cat.subs.length}>
                {cat.subs.map((sub) => (
                  <button
                    key={sub.label}
                    type="button"
                    className="accordion-sub-card"
                    onClick={(event) => {
                      event.stopPropagation();
                      openViewer(
                        { code: sub.code, place: sub.label.toUpperCase(), category: cat.name, image: sub.image, desc: sub.desc, specs: sub.specs },
                        event.currentTarget,
                      );
                    }}
                  >
                    <div className="accordion-sub-media">
                      <img src={sub.image} alt={sub.label} loading="lazy" />
                    </div>
                    <span className="accordion-sub-label">
                      {sub.label}
                    </span>
                    <small className="accordion-sub-count">{sub.count} {sub.count === 1 ? "model" : "models"}</small>
                  </button>
                ))}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );

  return (
    <div className="site-shell" ref={revealRef}>
      <div className="scroll-progress-bar" aria-hidden="true" />
      <a className="skip-link" href="#main-content">Skip to content</a>

      <header className={`site-header ${scrolled ? "is-scrolled" : ""} ${scrollingDown && !productsOpen ? "is-hidden" : ""}`}>
        <div className="header-inner">
          <button
            ref={menuButtonRef}
            className="icon-button menu-trigger"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            onClick={() => {
              setMenuOpen((open) => !open);
              setProductsOpen(false);
            }}
          >
            <Menu size={20} strokeWidth={1.5} />
          </button>
          <a className="brand-mark" href="#top" aria-label="LEDwell home">
            <img src="/assets/logo-white.png" alt="LEDwell" />
          </a>
          <nav className="desktop-nav" aria-label="Primary navigation">
            <div className="products-nav-wrap" data-products-area>
              <button
                ref={productsButtonRef}
                className={`nav-link products-trigger ${productsOpen ? "is-active" : ""}`}
                aria-expanded={productsOpen}
                aria-controls="products-menu"
                onClick={() => {
                  setMenuOpen(false);
                  setProductsOpen((open) => !open);
                }}
              >
                Products <ChevronDown size={14} className={productsOpen ? "rotate-180" : ""} />
              </button>
              {productsOpen && (
                <div id="products-menu" className="products-popover reveal-popover" role="dialog" aria-label="Product categories">
                  <div className="popover-heading">
                    <Eyebrow>Explore the collection</Eyebrow>
                    <button className="close-inline" aria-label="Close products" onClick={() => closeOverlays(productsButtonRef.current)}>
                      <X size={16} />
                    </button>
                  </div>
                  <div className="product-menu-grid">
                    {allCategories.map((group) => (
                      <div className="product-menu-group" key={group.name}>
                        <button
                          className="group-heading"
                          aria-expanded={openGroup === group.name}
                          onClick={() => setOpenGroup(openGroup === group.name ? null : group.name)}
                        >
                          <span>
                            {group.name}
                            <small>{String(group.count).padStart(2, "0")}</small>
                          </span>
                          {openGroup === group.name ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                        </button>
                        {openGroup === group.name && (
                          <div className="group-items">
                            {group.subs.map((sub) => (
                              <a
                                href="#categories"
                                key={sub.label}
                                onClick={() => {
                                  const matchRow1 = accordionRowOne.find((c) => c.name === group.name);
                                  const matchRow2 = accordionRowTwo.find((c) => c.name === group.name);
                                  if (matchRow1) setActiveRowOne(matchRow1.key);
                                  if (matchRow2) setActiveRowTwo(matchRow2.key);
                                  setProductsOpen(false);
                                }}
                              >
                                {sub.label}
                                <ChevronRight size={12} />
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                  <div className="popover-footer">
                    <span>Looking for a specific light?</span>
                    <a href="#featured" onClick={() => setProductsOpen(false)}>
                      Browse featured <ArrowUpRight size={14} />
                    </a>
                  </div>
                </div>
              )}
            </div>
            <a className="nav-link" href="#categories">Categories</a>
            <a className="nav-link" href="#nxt">NXT Series</a>
          </nav>
          <div className="header-actions">
            <button ref={searchButtonRef} className="search-pill" onClick={() => setSearchOpen(true)}>
              <Search size={15} />
              <span>Search for products...</span>
            </button>
            <button
              ref={cartButtonRef}
              className="cart-trigger"
              aria-label={`Open quote cart, ${cartCount} items`}
              onClick={() => {
                setCartStep(1);
                setCartOpen(true);
              }}
            >
              <ShoppingBag size={17} />
              <span className={`cart-count ${cartCount > 0 ? "has-items" : ""}`}>{cartCount}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* HERO: Infinite free-flow drag-to-slide carousel (no numbered order) */}
        <section
          id="top"
          className={`hero ${isDraggingHero ? "is-dragging" : ""}`}
          aria-label="LED WALL featured lighting"
          onPointerDown={onHeroPointerDown}
          onPointerMove={onHeroPointerMove}
          onPointerUp={onHeroPointerUp}
          onPointerCancel={onHeroPointerUp}
          onMouseEnter={() => setHeroPaused(true)}
          onMouseLeave={() => setHeroPaused(false)}
        >
          <div
            className="hero-track"
            onTransitionEnd={onHeroTransitionEnd}
            style={{
              transform: `translate3d(calc(${-heroPos * 100}% + ${dragOffset}px), 0, 0)`,
              transition: isDraggingHero || heroInstant ? "none" : "transform 680ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {loopSlides.map((slide, index) => (
              <div
                key={`${slide.key}-${index}`}
                className={`hero-slide ${index === heroPos ? "is-active" : ""}`}
                aria-hidden={index !== heroPos}
              >
                <div className="hero-slide-media">
                  <img src={slide.image} alt={slide.title} draggable={false} />
                </div>
                <div className="hero-veil" />
                <div className="hero-content shell-width">
                  <div className="hero-copy">
                    <Eyebrow light>LED WALL architectural lighting</Eyebrow>
                    <h1>{slide.title}</h1>
                    <p>{slide.subtitle}</p>
                    <a className="line-cta" href="#categories">
                      Discover the collection <ArrowUpRight size={16} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <button className="hero-edge-arrow hero-prev" aria-label="Previous slide" onClick={() => selectHero(-1)}>
            <ArrowLeft size={20} />
          </button>
          <button className="hero-edge-arrow hero-next" aria-label="Next slide" onClick={() => selectHero(1)}>
            <ArrowRight size={20} />
          </button>

          <div className="hero-scroll">
            <span>Drag left or right</span>
            <ArrowDown size={15} />
          </div>
        </section>

        {/* SECTION 01: Exact Magnetic Track Light Intro Band (official section2bg1.jpg) */}
        <section className="intro-track-band">
          <img className="intro-track-bg" src="/assets/official/section2bg1.jpg" alt="Architectural magnetic track lighting bar" />
          <div className="shell-width intro-track-inner">
            <div className="intro-track-copy" data-reveal>
              <p>
                At LEDwell, we strive to illuminate social, urban, work, and living spaces with perfect precision. Our
                mission is to seamlessly integrate lighting systems into the architectural context, enriching the
                natural elegance of each environment and revolutionizing our experience and engagement within these
                spaces.
              </p>
              <a className="intro-blue-link" href="#categories">
                Know more about the company <MoveRight size={17} />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 02: EXACT 2-Row Expanding Accordion (official category-*.webp + official 31 sub-category photos) */}
        <section id="categories" className="accordion-section" aria-label="Product categories">
          {renderAccordionRow(accordionRowOne, activeRowOne, setActiveRowOne)}
          {renderAccordionRow(accordionRowTwo, activeRowTwo, setActiveRowTwo)}
        </section>

        {/* SECTION 03: Smart LED Lighting — official home-background.webp */}
        <section className="smart-banner">
          <img className="smart-banner-bg" src="/assets/home-background.webp" alt="Hand holding mini architectural downlight" />
          <div className="smart-banner-veil" />
          <div className="shell-width smart-banner-inner">
            <div className="smart-banner-copy" data-reveal>
              <Eyebrow>03 / Intelligence in the atmosphere</Eyebrow>
              <h2>
                EMBRACE THE FUTURE
                <br />
                WITH SMART LED LIGHTING
              </h2>
              <p>
                Technology that is constantly evolving, LEDwell brings you Premium Architectural Lighting systems. Driven
                by the idea of creative uniqueness and cutting-edge technological innovation, LEDwell products are the
                epitome of trendiness—offering a wide range of lighting solutions for individual and large-scale
                architectural projects.
              </p>
              <a className="smart-cta" href="#nxt">
                Experience The Brighter Side of Life <MoveRight size={18} />
              </a>
            </div>
          </div>
        </section>

        {/* SECTION 04: Interactive Dusk Home Visualizer — official brand-exterior.webp + 5 frosted hotspots */}
        <section className="visualizer" data-hotspot-area aria-label="Interactive architectural home visualizer">
          <div className="visualizer-scene">
            <img src="/assets/brand-exterior.webp" alt="Architectural home at dusk with layered LEDwell lighting" />
            {hotspots.map((point) => {
              const isOpen = activeHotspotId === point.id;
              return (
                <div
                  key={point.id}
                  className={`hotspot-wrap ${isOpen ? "is-open" : ""}`}
                  style={{ left: point.x, top: point.y }}
                  onMouseEnter={() => setHoverHotspot(point.id)}
                  onMouseLeave={() => setHoverHotspot((curr) => (curr === point.id ? null : curr))}
                >
                  <button
                    type="button"
                    className={`hotspot-plus ${isOpen ? "is-active" : ""}`}
                    aria-label={`View ${point.code} ${point.place}`}
                    aria-expanded={isOpen}
                    onClick={(event) => {
                      event.stopPropagation();
                      setHotspot((curr) => (curr === point.id ? null : point.id));
                    }}
                  >
                    <CirclePlus size={28} strokeWidth={1.6} />
                  </button>

                  {isOpen && (
                    <div
                      className="hotspot-glass-card hotspot-desktop-only"
                      role="region"
                      aria-label={`${point.code} preview`}
                      onClick={(event) => event.stopPropagation()}
                    >
                      <button
                        type="button"
                        className="hotspot-glass-hit"
                        onClick={(event) => openViewer(point, event.currentTarget)}
                      >
                        <div className="hotspot-glass-frame">
                          <img src={point.image} alt={`${point.code} ${point.place}`} />
                        </div>
                        <div className="hotspot-glass-caption">
                          <strong>{point.code}</strong> <span>{point.place}</span>
                        </div>
                      </button>
                      <div className="hotspot-glass-actions">
                        <button type="button" onClick={() => addToQuote(point, { openDrawer: false })}>
                          Add to quote <ArrowUpRight size={12} />
                        </button>
                        <button
                          type="button"
                          aria-label="Close hotspot preview"
                          onClick={() => {
                            setHotspot(null);
                            setHoverHotspot(null);
                          }}
                        >
                          <X size={13} />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
            <div className="scene-caption">
              <span>Residential / Dusk Elevation</span>
              <span>Hover or click a + marker to inspect</span>
            </div>
          </div>

          {/* Mobile/tablet safe sheet — rendered outside transform/overflow clipping */}
          {activeHotspotObj && (
            <div
              className="hotspot-mobile-sheet"
              role="region"
              aria-label={`${activeHotspotObj.code} preview`}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="hotspot-sheet-media"
                onClick={(event) => openViewer(activeHotspotObj, event.currentTarget)}
              >
                <img src={activeHotspotObj.image} alt={activeHotspotObj.code} />
              </button>
              <div className="hotspot-sheet-body">
                <small>{activeHotspotObj.place}</small>
                <strong>{activeHotspotObj.code}</strong>
                <div className="hotspot-sheet-actions">
                  <button
                    type="button"
                    className="hotspot-sheet-add"
                    onClick={() => addToQuote(activeHotspotObj, { openDrawer: false })}
                  >
                    Add to quote
                  </button>
                  <button
                    type="button"
                    className="hotspot-sheet-view"
                    onClick={(event) => openViewer(activeHotspotObj, event.currentTarget)}
                  >
                    Details
                  </button>
                </div>
              </div>
              <button
                type="button"
                className="hotspot-sheet-close"
                aria-label="Close hotspot preview"
                onClick={() => {
                  setHotspot(null);
                  setHoverHotspot(null);
                }}
              >
                <X size={16} />
              </button>
            </div>
          )}
        </section>

        {/* SECTION 05: Animated Gradient NXT Banner */}
        <section id="nxt" className="nxt-gradient-band">
          <div className="shell-width nxt-gradient-inner" data-reveal>
            <Eyebrow light>05 / LEDwell presents</Eyebrow>
            <h2>NXT Premium Architectural Lights</h2>
            <a className="line-cta" href="#categories" onClick={() => setActiveRowTwo("nxt")}>
              Enter the NXT series <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        {/* SECTION 06: Feature Crossfade Slider */}
        <section className="feature section-paper">
          <div className="shell-width feature-grid">
            <div className="feature-media" data-reveal>
              <button
                type="button"
                className="feature-image-hit"
                aria-label={`Open ${activeFeature.code} image viewer`}
                onClick={(event) => openViewer(activeFeature, event.currentTarget)}
              >
                <div className="feature-image-stack">
                  {featuredProducts.map((product, index) => (
                    <img
                      key={product.code}
                      className={index === featureIndex ? "is-active" : ""}
                      src={product.image}
                      alt={`${product.code} ${product.place}`}
                    />
                  ))}
                </div>
              </button>
              <div className="feature-nav">
                <button type="button" aria-label="Previous featured product" onClick={() => selectFeature(-1)}>
                  <ArrowLeft size={17} />
                </button>
                <span>
                  {String(featureIndex + 1).padStart(2, "0")} / {String(featuredProducts.length).padStart(2, "0")}
                </span>
                <button type="button" aria-label="Next featured product" onClick={() => selectFeature(1)}>
                  <ArrowRight size={17} />
                </button>
              </div>
            </div>
            <div className="feature-copy" data-reveal>
              <Eyebrow>06 / A considered detail</Eyebrow>
              <h2>
                Precision
                <br />
                <em>Architectural Light</em>
              </h2>
              <p>{activeFeature.desc}</p>
              <div className="feature-spec-grid">
                <div><span>Wattage</span><strong>{activeFeature.specs.wattage}</strong></div>
                <div><span>IP Rating</span><strong>{activeFeature.specs.ip}</strong></div>
                <div><span>Beam</span><strong>{activeFeature.specs.beam}</strong></div>
                <div><span>Finish</span><strong>{activeFeature.specs.finish}</strong></div>
              </div>
              <div className="feature-actions-row">
                <button
                  type="button"
                  className="solid-cta"
                  onClick={(event) => openViewer(activeFeature, event.currentTarget)}
                >
                  View specs &amp; order <ArrowUpRight size={15} />
                </button>
                <button
                  type="button"
                  className="text-link inline-btn"
                  onClick={() => addToQuote(activeFeature, { openDrawer: true })}
                >
                  Add to quote <MoveRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 07: Featured Product Cards with Sharp Hover Outline & Slide-Up ADD TO QUOTE */}
        <section id="featured" className="featured section-paper">
          <div className="shell-width">
            <div className="section-heading" data-reveal>
              <div>
                <Eyebrow>07 / Made for spaces</Eyebrow>
                <h2>Light for every atmosphere</h2>
              </div>
              <a className="text-link" href="#categories">
                View all categories <MoveRight size={17} />
              </a>
            </div>
            <div className="featured-grid">
              {featuredProducts.map((product, index) => (
                <article className="featured-card" data-reveal key={product.code}>
                  <div className="featured-card-frame">
                    <div className="featured-image">
                      <button
                        type="button"
                        className="featured-image-hit"
                        onClick={(event) => openViewer(product, event.currentTarget)}
                        aria-label={`Open ${product.code} image viewer`}
                      >
                        <img src={product.image} alt={`${product.code} ${product.place}`} />
                      </button>
                      <button
                        type="button"
                        className="card-quote-bar"
                        onClick={() => addToQuote(product, { openDrawer: false })}
                      >
                        Add to quote
                      </button>
                      <span className="card-number">{String(index + 1).padStart(2, "0")}</span>
                    </div>
                    <div className="featured-card-copy">
                      <strong>{product.code}</strong>
                      <span>{product.place}</span>
                      <small>{product.specs.wattage} · {product.specs.ip}</small>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* SECTION 08: Newsletter */}
        <section id="quote" className="newsletter section-dark">
          <div className="shell-width newsletter-grid">
            <div data-reveal>
              <Eyebrow light>08 / Stay connected</Eyebrow>
              <h2>Stay in touch.</h2>
              <p>Subscribe for new and upcoming products, lighting ideas, and events.</p>
            </div>
            <form
              className="newsletter-form"
              data-reveal
              onSubmit={(event) => {
                event.preventDefault();
                (event.currentTarget.querySelector("input") as HTMLInputElement).value = "";
                showToast("Subscribed to LEDwell updates", 2200);
              }}
            >
              <label htmlFor="newsletter-email">Your email address</label>
              <div>
                <input id="newsletter-email" type="email" placeholder="name@company.com" required />
                <button type="submit" aria-label="Subscribe">
                  <ArrowUpRight size={18} />
                </button>
              </div>
              <small>By subscribing, you agree to receive LEDwell updates.</small>
            </form>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="shell-width footer-top">
          <div>
            <img className="footer-logo" src="/assets/logo-white.png" alt="LEDwell" />
            <p>Architectural light for spaces with a point of view.</p>
          </div>
          <div className="footer-links">
            <div>
              <span className="footer-label">Explore</span>
              <a href="#categories">Categories</a>
              <a href="#nxt">NXT Series</a>
              <a href="#featured">Featured</a>
              <a href="#quote">Contact</a>
            </div>
            <div>
              <span className="footer-label">Resources</span>
              <a href="#quote"><Download size={14} /> LEDwell brochure</a>
              <a href="#quote"><Download size={14} /> NXT brochure</a>
              <button
                type="button"
                className="footer-text-btn"
                onClick={() => {
                  setCartStep(1);
                  setCartOpen(true);
                }}
              >
                Open quote cart
              </button>
            </div>
            <div>
              <span className="footer-label">Connect</span>
              <a href="mailto:info@ledwell.in">info@ledwell.in</a>
              <a href="tel:+918041124313">+91 80 4112 4313</a>
              <div className="socials">
                <a href="#footer" aria-label="Instagram"><Instagram size={16} /></a>
                <a href="#footer" aria-label="LinkedIn"><Linkedin size={16} /></a>
                <a href="#footer" aria-label="Pinterest"><Grid2X2 size={16} /></a>
              </div>
            </div>
          </div>
        </div>
        <div className="shell-width footer-bottom">
          <span>124, Rangaswamy Temple St, Balepete, Chickpet, Bengaluru 560053</span>
          <span>© LEDwell 2024 / Designed for the brighter side of life</span>
        </div>
      </footer>

      <button
        className={`back-to-top ${scrolled ? "is-visible" : ""}`}
        aria-label="Back to top"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      >
        <ArrowUpRight size={18} />
      </button>

      {toastMsg && (
        <div className="quote-toast" role="status" aria-live="polite">
          <span>{toastMsg}</span>
          <Loader2 size={15} className="toast-spin" />
        </div>
      )}

      {/* Full Navigation Drawer */}
      {menuOpen && (
        <div className="overlay-layer menu-layer" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button className="overlay-scrim" aria-label="Close navigation menu" onClick={() => closeOverlays(menuButtonRef.current)} />
          <aside className="full-menu">
            <div className="full-menu-head">
              <span>Menu / 01</span>
              <button className="icon-button" aria-label="Close navigation menu" onClick={() => closeOverlays(menuButtonRef.current)}>
                <X size={20} />
              </button>
            </div>
            <div className="full-menu-main">
              <div className="menu-hero">
                <Eyebrow light>LEDwell / Architectural lighting</Eyebrow>
                <h2>
                  Light shapes
                  <br />
                  <em>experience.</em>
                </h2>
                <p>Explore a collection made for the way spaces feel.</p>
              </div>
              <div className="menu-links">
                <button className="menu-product-toggle" aria-expanded={productsOpen} onClick={() => setProductsOpen((open) => !open)}>
                  <span>Products</span>
                  {productsOpen ? <Minus size={18} /> : <CirclePlus size={18} />}
                </button>
                {productsOpen && (
                  <div className="menu-accordion">
                    {allCategories.map((group) => (
                      <a
                        href="#categories"
                        key={group.name}
                        onClick={() => {
                          const matchRow1 = accordionRowOne.find((c) => c.name === group.name);
                          const matchRow2 = accordionRowTwo.find((c) => c.name === group.name);
                          if (matchRow1) setActiveRowOne(matchRow1.key);
                          if (matchRow2) setActiveRowTwo(matchRow2.key);
                          closeOverlays(menuButtonRef.current);
                        }}
                      >
                        {group.name}
                        <small>{group.count}</small>
                      </a>
                    ))}
                  </div>
                )}
                <a href="#nxt" onClick={() => closeOverlays(menuButtonRef.current)}>NXT Series <ArrowUpRight size={17} /></a>
                <a href="#categories" onClick={() => closeOverlays(menuButtonRef.current)}>Categories <ArrowUpRight size={17} /></a>
                <a href="#featured" onClick={() => closeOverlays(menuButtonRef.current)}>Featured Products <ArrowUpRight size={17} /></a>
                <a href="#quote" onClick={() => closeOverlays(menuButtonRef.current)}>Contact <ArrowUpRight size={17} /></a>
              </div>
            </div>
            <div className="full-menu-foot">
              <span>Our presence / Bengaluru</span>
              <a href="mailto:info@ledwell.in">info@ledwell.in</a>
              <a href="tel:+918041124313">+91 80 4112 4313</a>
            </div>
          </aside>
        </div>
      )}

      {/* Search Overlay with live product thumbnails */}
      {searchOpen && (
        <div className="overlay-layer centered-layer" role="dialog" aria-modal="true" aria-label="Search products">
          <button className="overlay-scrim" aria-label="Close search" onClick={() => closeOverlays(searchButtonRef.current)} />
          <div className="search-dialog">
            <div className="dialog-head">
              <Eyebrow>Search / Product collection</Eyebrow>
              <button className="icon-button" aria-label="Close search" onClick={() => closeOverlays(searchButtonRef.current)}>
                <X size={20} />
              </button>
            </div>
            <div className="search-field">
              <Search size={22} />
              <input
                ref={searchInputRef}
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search LW-SL-622, profile, COB, outdoor..."
              />
            </div>
            <div className="search-results">
              {searchResults.length === 0 ? (
                <p>No matching products found. Try a code like LW-BL-410 or a category like COB.</p>
              ) : (
                searchResults.map((item) => (
                  <button
                    key={`${item.code}-${item.place}`}
                    type="button"
                    className="search-result-row"
                    onClick={(event) => {
                      setSearchOpen(false);
                      openViewer(item, event.currentTarget);
                    }}
                  >
                    <img src={item.image} alt={item.code} />
                    <div>
                      <strong>{item.code}</strong>
                      <span>{item.place} · {item.category}</span>
                    </div>
                    <ArrowUpRight size={15} />
                  </button>
                ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Complete 3-Step Quote Cart & Enquiry/Order Drawer */}
      {cartOpen && (
        <div className="overlay-layer cart-layer" role="dialog" aria-modal="true" aria-label="Quote cart">
          <button className="overlay-scrim" aria-label="Close quote cart" onClick={() => closeOverlays(cartButtonRef.current)} />
          <aside className="cart-drawer">
            <div className="drawer-head">
              <div>
                <Eyebrow>Quote &amp; Order Workflow</Eyebrow>
                <h2>
                  {cartStep === 1 && <>Your selection <span>{cartCount}</span></>}
                  {cartStep === 2 && "Project & Delivery Details"}
                  {cartStep === 3 && "Request Confirmed"}
                </h2>
              </div>
              <button className="icon-button" aria-label="Close quote cart" onClick={() => closeOverlays(cartButtonRef.current)}>
                <X size={20} />
              </button>
            </div>

            <div className="cart-stepper" aria-label="Checkout steps">
              <span className={cartStep >= 1 ? "is-active" : ""}><b>1</b> Cart</span>
              <span className={cartStep >= 2 ? "is-active" : ""}><b>2</b> Details</span>
              <span className={cartStep >= 3 ? "is-active" : ""}><b>3</b> Confirmed</span>
            </div>

            {cartStep === 1 && (
              cart.length === 0 ? (
                <div className="empty-cart">
                  <PackageOpen size={34} strokeWidth={1} />
                  <p>No products in the cart.</p>
                  <span>Add a product from the categories, visualizer, or featured gallery to begin an enquiry.</span>
                  <button
                    className="solid-cta"
                    onClick={() => {
                      closeOverlays(cartButtonRef.current);
                      document.querySelector("#categories")?.scrollIntoView({ behavior: "smooth" });
                    }}
                  >
                    Explore products <ArrowUpRight size={15} />
                  </button>
                </div>
              ) : (
                <>
                  <div className="quote-items">
                    {cart.map((item, idx) => (
                      <div className="quote-item" key={`${item.code}-${item.cct}-${item.finish}`}>
                        <div className="quote-thumb">
                          <img src={item.image} alt={item.code} />
                        </div>
                        <div className="quote-meta">
                          <strong>{item.code}</strong>
                          <span>{item.place}</span>
                          <small className="quote-variants">{item.cct} · {item.finish}</small>
                          <div className="qty-stepper">
                            <button type="button" aria-label={`Decrease quantity for ${item.code}`} onClick={() => updateCartQty(idx, -1)}>
                              <Minus size={12} />
                            </button>
                            <span>{item.qty}</span>
                            <button type="button" aria-label={`Increase quantity for ${item.code}`} onClick={() => updateCartQty(idx, 1)}>
                              <CirclePlus size={12} />
                            </button>
                          </div>
                        </div>
                        <button
                          type="button"
                          className="icon-remove"
                          aria-label={`Remove ${item.code}`}
                          onClick={() => updateCartQty(idx, -item.qty)}
                        >
                          <X size={15} />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="drawer-footer">
                    <div className="drawer-summary-line">
                      <span>Total fixtures requested</span>
                      <strong>{cartCount} {cartCount === 1 ? "unit" : "units"}</strong>
                    </div>
                    <div className="drawer-btn-pair">
                      <button type="button" className="outline-cta" onClick={() => closeOverlays(cartButtonRef.current)}>
                        Continue shopping
                      </button>
                      <button type="button" className="solid-cta" onClick={() => setCartStep(2)}>
                        Proceed to details <ArrowRight size={14} />
                      </button>
                    </div>
                  </div>
                </>
              )
            )}

            {cartStep === 2 && (
              <form className="cart-details-form" onSubmit={submitQuoteOrder}>
                <div className="cart-details-scroll">
                  <label>
                    Full name *
                    <input required value={customerForm.name} onChange={(e) => setCustomerForm({ ...customerForm, name: e.target.value })} placeholder="Arjun Rao" />
                  </label>
                  <label>
                    Work email *
                    <input type="email" required value={customerForm.email} onChange={(e) => setCustomerForm({ ...customerForm, email: e.target.value })} placeholder="arjun@studio.in" />
                  </label>
                  <label>
                    Phone number *
                    <input type="tel" required value={customerForm.phone} onChange={(e) => setCustomerForm({ ...customerForm, phone: e.target.value })} placeholder="+91 98XXX XXXXX" />
                  </label>
                  <label>
                    Company / Architecture firm
                    <input value={customerForm.company} onChange={(e) => setCustomerForm({ ...customerForm, company: e.target.value })} placeholder="Studio / Residence name" />
                  </label>
                  <label>
                    Delivery city &amp; address *
                    <input required value={customerForm.city} onChange={(e) => setCustomerForm({ ...customerForm, city: e.target.value })} placeholder="Bengaluru, Karnataka" />
                  </label>
                  <label>
                    Project notes (optional)
                    <textarea rows={3} value={customerForm.notes} onChange={(e) => setCustomerForm({ ...customerForm, notes: e.target.value })} placeholder="Preferred timeline, dimming control (DALI / 0-10V), ceiling height..." />
                  </label>
                </div>
                <div className="drawer-footer">
                  <div className="drawer-btn-pair">
                    <button type="button" className="outline-cta" onClick={() => setCartStep(1)}>
                      &larr; Back to cart
                    </button>
                    <button type="submit" className="solid-cta">
                      Submit quote request <Check size={14} />
                    </button>
                  </div>
                </div>
              </form>
            )}

            {cartStep === 3 && (
              <div className="cart-confirmed">
                <CheckCircle2 size={44} strokeWidth={1.3} className="confirmed-icon" />
                <span className="confirmed-ref">Reference: {orderRef}</span>
                <h3>Your lighting quote request is ready.</h3>
                <p>
                  Thank you, <strong>{customerForm.name}</strong>. Our Bengaluru specification desk will send a formal
                  quotation and IES/CAD datasheets to <strong>{customerForm.email}</strong>.
                </p>
                <div className="confirmed-list">
                  {cart.map((item) => (
                    <div key={`${item.code}-${item.cct}-${item.finish}`}>
                      <span>{item.qty}× <strong>{item.code}</strong> ({item.cct})</span>
                      <small>{item.finish}</small>
                    </div>
                  ))}
                </div>
                <div className="drawer-btn-pair">
                  <button type="button" className="outline-cta" onClick={() => window.print()}>
                    <Printer size={14} /> Print summary
                  </button>
                  <button
                    type="button"
                    className="solid-cta"
                    onClick={() => {
                      setCart([]);
                      setCartStep(1);
                      setCartOpen(false);
                    }}
                  >
                    Done
                  </button>
                </div>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Rich Product Details & Spec / Order Modal */}
      {viewerProduct && (
        <div className="overlay-layer centered-layer viewer-layer" role="dialog" aria-modal="true" aria-label={`${viewerProduct.code} product details`}>
          <button className="overlay-scrim" aria-label="Close product details" onClick={closeViewer} />
          <div className="product-viewer">
            <div className="viewer-media">
              <img src={viewerProduct.image} alt={`${viewerProduct.code} ${viewerProduct.place}`} />
            </div>
            <div className="viewer-copy">
              <div className="dialog-head">
                <Eyebrow>{viewerProduct.category}</Eyebrow>
                <button className="icon-button" aria-label="Close product details" onClick={closeViewer}>
                  <X size={20} />
                </button>
              </div>
              <strong>{viewerProduct.code}</strong>
              <h2>{viewerProduct.place}</h2>
              <p>{viewerProduct.desc}</p>

              <div className="viewer-specs-table">
                <div><span>Power</span><b>{viewerProduct.specs.wattage}</b></div>
                <div><span>IP Rating</span><b>{viewerProduct.specs.ip}</b></div>
                <div><span>Beam</span><b>{viewerProduct.specs.beam}</b></div>
                <div><span>Warranty</span><b>{viewerProduct.specs.warranty}</b></div>
              </div>

              <div className="viewer-option-group">
                <span>Color Temperature</span>
                <div>
                  {cctOptions.map((opt) => (
                    <button key={opt} type="button" className={viewerCct === opt ? "is-selected" : ""} onClick={() => setViewerCct(opt)}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="viewer-option-group">
                <span>Finish</span>
                <div>
                  {finishOptions.map((opt) => (
                    <button key={opt} type="button" className={viewerFinish === opt ? "is-selected" : ""} onClick={() => setViewerFinish(opt)}>
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div className="viewer-buy-row">
                <div className="qty-stepper qty-lg">
                  <button type="button" aria-label="Decrease quantity" onClick={() => setViewerQty((q) => Math.max(1, q - 1))}>
                    <Minus size={14} />
                  </button>
                  <span>{viewerQty}</span>
                  <button type="button" aria-label="Increase quantity" onClick={() => setViewerQty((q) => q + 1)}>
                    <CirclePlus size={14} />
                  </button>
                </div>
                <button
                  type="button"
                  className="outline-cta"
                  onClick={() => addToQuote(viewerProduct, { qty: viewerQty, cct: viewerCct, finish: viewerFinish, openDrawer: false })}
                >
                  Add to quote
                </button>
                <button
                  type="button"
                  className="solid-cta"
                  onClick={() => {
                    addToQuote(viewerProduct, { qty: viewerQty, cct: viewerCct, finish: viewerFinish, openDrawer: true });
                    setViewerProduct(null);
                  }}
                >
                  Request quote / buy <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Home;
