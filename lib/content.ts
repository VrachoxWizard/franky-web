export const siteConfig = {
  name: "Franka Miličić",
  tagline: "Pijanistica · Pedagoškinja · Zagreb",
  email: "franka.milicic@example.com",
  location: "Zagreb, Hrvatska",
  instagram: "@franka_milicic",
};

export const FORM_ENDPOINT = process.env.NEXT_PUBLIC_FORMSPREE_ID
  ? `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID}`
  : null;

export const navItems = [
  { href: "/", label: "Početna", shortLabel: "I" },
  { href: "/o-meni", label: "O meni", shortLabel: "II" },
  { href: "/usluge", label: "Usluge", shortLabel: "III" },
  { href: "/kontakt", label: "Kontakt", shortLabel: "IV" },
] as const;

export const heroContent = {
  headline: "Glazba nije samo zvuk",
  headlineAccent: "— to je jezik koji učim s ljubavlju.",
  subheadline: siteConfig.tagline,
  ctaPrimary: { label: "Upoznaj me", href: "/o-meni" },
  ctaSecondary: { label: "Rezerviraj sat", href: "/kontakt" },
};

export const heroImage = {
  src: "/images/hero-3.jpg",
  alt: "Notna partitura na stolu",
};

export const aboutContent = {
  title: "O meni",
  subtitle: "Put do klavira",
  portrait: { src: "/images/franka-about.jpg", alt: "Franka Miličić za klavirom" },
  intro:
    "Ja sam Franka Miličić, pijanistica i pedagoškinja iz Zagreba. Od djetinjstva me prati strast prema klaviru — kroz godine vježbe, nastupa i učenja otkrila sam da je glazba najljepši način povezivanja s ljudima.",
  bio: [
    "Rođena sam 2004. godine u Zagrebu, gdje sam završila osnovnu i srednju glazbenu školu s klavirom kao glavnim instrumentom. Tijekom školovanja sudjelovala sam na brojnim natjecanjima, solo nastupima i komornim koncertima.",
    "Paralelno s glazbenim obrazovanjem studiram pedagogiju, što mi omogućuje da svakom učeniku pristupim strpljivo i individualno. Vjerujem da svatko može naučiti svirati klavir — potrebna su samo ljubav prema glazbi i pravi voditelj.",
    "Radim s djecom, tinejdžerima i odraslima — od potpunih početnika do učenika koji se pripremaju za natjecanja i audicije.",
  ],
  quote:
    "Svaki učenik ima svoj ritam učenja. Moj zadatak je pronaći ga i pomoći mu da zazvuči.",
  quoteAuthor: "— Franka Miličić",
  timeline: [
    {
      year: "2012",
      title: "Prvi koraci",
      description: "Upis u Osnovnu glazbenu školu Vatroslava Lisinskog, Zagreb.",
    },
    {
      year: "2018",
      title: "Srednja glazbena škola",
      description: "Nastavak klasičnog klavirskog obrazovanja s naglaskom na solo repertoar.",
    },
    {
      year: "2022",
      title: "Nastupi i natjecanja",
      description: "Sudjelovanje na regionalnim natjecanjima i prateći klavir u komornim sastavima.",
    },
    {
      year: "2024",
      title: "Pedagogija i podučavanje",
      description: "Studij pedagogije i početak rada s učenicima svih dobnih skupina.",
    },
  ],
};

export const servicesContent = {
  title: "Usluge",
  subtitle: "Satovi klavira prilagođeni vašim ciljevima",
  note: "Cijene su orientacijske — kontaktirajte me za detalje i dogovor termina.",
  services: [
    {
      id: "children",
      title: "Individualni sat — djeca",
      duration: "45 min",
      price: "25 €",
      description:
        "Satovi prilagođeni dječjoj dobi s igrom, kreativnošću i postupnim uvođenjem u svijet glazbe.",
      icon: "♪",
    },
    {
      id: "adults",
      title: "Individualni sat — odrasli",
      duration: "60 min",
      price: "30 €",
      description:
        "Za početnike i napredne — fokus na tehniku, interpretaciju i uživanje u sviranju.",
      icon: "♫",
    },
    {
      id: "competition",
      title: "Priprema za natjecanja",
      duration: "60 min",
      price: "35 €",
      description:
        "Intenzivna priprema repertoara, scene i mentalne snage za natjecanja i audicije.",
      icon: "★",
    },
    {
      id: "trial",
      title: "Probni sat",
      duration: "30 min",
      price: "Besplatno",
      description:
        "Upoznavanje, procjena razine i dogovor oko daljnjeg rada — bez obveze.",
      icon: "✦",
      featured: true,
    },
  ],
  faq: [
    {
      question: "Gdje se održavaju sati?",
      answer:
        "Sati se održavaju u Zagrebu — točno mjesto dogovaramo individualno ovisno o vašoj lokaciji i dostupnosti.",
    },
    {
      question: "Trebam li vlastiti klavir?",
      answer:
        "Za početak nije nužno — preporučujem barem elektronski klavir s weighted tipkama za vježbu kod kuće.",
    },
    {
      question: "Kako rezervirati termin?",
      answer:
        "Pošaljite poruku putem kontakt forme ili e-maila. Javit ću vam se u roku od 24 sata s prijedlogom termina.",
    },
  ],
};

export const contactContent = {
  title: "Kontakt",
  subtitle: "Javite mi se — rado ću odgovoriti na sva pitanja",
  info: {
    email: siteConfig.email,
    location: siteConfig.location,
    instagram: siteConfig.instagram,
    responseTime: "Odgovaram u roku od 24 sata",
  },
  serviceOptions: [
    { value: "", label: "Odaberite vrstu usluge" },
    { value: "children", label: "Individualni sat — djeca" },
    { value: "adults", label: "Individualni sat — odrasli" },
    { value: "competition", label: "Priprema za natjecanja" },
    { value: "trial", label: "Probni sat" },
    { value: "other", label: "Ostalo / pitanje" },
  ],
};
