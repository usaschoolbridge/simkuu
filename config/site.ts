export const siteConfig = {
  name: "Simkuu",
  tagline: "Premium USA Carrier eSIM Marketplace",
  description:
    "USA eSIM with a real US number on T-Mobile, Verizon, AT&T or MVNO. Live in 5 minutes or it's free. No contract. Trusted by 50,000+ customers.",
  url: "https://simkuu.com",
  ogImage: "/images/og.jpg",
  email: "support@simkuu.com",
  social: {
    twitter: "https://twitter.com/simkuu",
    instagram: "https://instagram.com/simkuu",
    linkedin: "https://linkedin.com/company/simkuu",
  },
  /**
   * Support contact details shown across the site. Leave whatsapp empty until
   * there is a real number (digits only, with country code, e.g. "13025550000").
   */
  support: {
    email: "support@simkuu.com",
    whatsapp: "18052360454",
    whatsappDisplay: "+1 (805) 236-0454",
    hours: "24/7",
  },
  carriers: [
    {
      id: "tmobile",
      name: "T-Mobile",
      description: "Nationwide 5G with strong speeds in most US cities",
      color: "#E20074",
      coverage: "Nationwide",
      network: "5G / LTE",
      slug: "t-mobile",
    },
    {
      id: "verizon",
      name: "Verizon",
      description: "Broad nationwide coverage, including many rural areas",
      color: "#CD040B",
      coverage: "Nationwide",
      network: "5G Ultra Wideband",
      slug: "verizon",
    },
    {
      id: "att",
      name: "AT&T",
      description: "Nationwide 5G network, plans up to unlimited data",
      color: "#00A8E0",
      coverage: "Nationwide",
      network: "5G / 5G+",
      slug: "att",
    },
    {
      id: "mvno",
      name: "T-Mobile MVNO",
      description: "Runs on T-Mobile towers at a lower monthly price",
      color: "#8B5CF6",
      coverage: "T-Mobile towers",
      network: "5G / LTE",
      slug: "t-mobile-mvno",
    },
  ],
  stats: [
    { label: "Customers", value: "50K+", suffix: "" },
    { label: "US Networks", value: "4", suffix: "" },
    { label: "Live in", value: "5", suffix: "min or free" },
    { label: "Human Support", value: "24/7", suffix: "" },
  ],
  features: [
    { icon: "Zap", label: "Instant QR Delivery", description: "Receive your eSIM QR code instantly after purchase" },
    { icon: "Shield", label: "No Contract", description: "Cancel anytime, no hidden fees or long-term commitments" },
    { icon: "Wifi", label: "Data Plans for Everyone", description: "From light starter plans to unlimited data, with prices shown upfront" },
    { icon: "Phone", label: "Unlimited Calls", description: "Unlimited calling across the entire USA" },
    { icon: "MessageSquare", label: "Unlimited SMS", description: "Text as much as you want, always included" },
    { icon: "Signal", label: "5G Ready", description: "5G on T-Mobile, Verizon and AT&T where available" },
    { icon: "Globe", label: "Real US Number", description: "Receive OTP codes and call US numbers with a genuine US number" },
    { icon: "Headphones", label: "Human Support", description: "Real people on WhatsApp and email, around the clock" },
    { icon: "Clock", label: "Fast Activation", description: "Live in 5 minutes, or your eSIM is free" },
  ],
  howItWorks: [
    { step: 1, title: "Choose Your Plan", description: "Select a carrier and data plan that fits your needs" },
    { step: 2, title: "Instant Purchase", description: "Checkout securely with Stripe, PayPal, or crypto" },
    { step: 3, title: "Receive QR Code", description: "Your eSIM QR code is delivered instantly to your email" },
    { step: 4, title: "Scan & Activate", description: "Scan the QR code in your phone settings and go live" },
  ],
  nav: {
    main: [
      { label: "Plans", href: "/plans" },
      { label: "Coverage", href: "/coverage" },
      {
        label: "Carriers",
        href: "#",
        children: [
          { label: "T-Mobile", href: "/t-mobile" },
          { label: "Verizon", href: "/verizon" },
          { label: "AT&T", href: "/att" },
          { label: "T-Mobile MVNO", href: "/t-mobile-mvno" },
        ],
      },
      { label: "Pricing", href: "/pricing" },
      { label: "Blog", href: "/blog" },
    ],
    auth: [
      { label: "Log In", href: "/login" },
      { label: "Get Started", href: "/plans" },
    ],
  },
  footer: {
    company: [
      { label: "About", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
    product: [
      { label: "Plans", href: "/plans" },
      { label: "Coverage", href: "/coverage" },
      { label: "Pricing", href: "/pricing" },
      { label: "FAQ", href: "/faq" },
    ],
    guides: [
      { label: "USA eSIM for Indians", href: "/usa-esim-for-indians" },
      { label: "US Number for OTP", href: "/us-phone-number-esim" },
      { label: "eSIM for Students", href: "/esim-for-international-students" },
      { label: "Before You Fly", href: "/usa-esim-before-you-fly" },
      { label: "Simkuu vs Airalo & Holafly", href: "/simkuu-vs-airalo-holafly" },
      { label: "Best eSIM for USA", href: "/best-esim-for-usa" },
      { label: "Cheapest USA eSIM", href: "/cheapest-esim-usa" },
      { label: "US Number for WhatsApp", href: "/us-number-for-whatsapp" },
      { label: "eSIM for H-1B", href: "/esim-for-h1b" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy" },
      { label: "Terms of Service", href: "/terms" },
      { label: "Refund Policy", href: "/refund" },
      { label: "Cancellation Policy", href: "/cancellation" },
      { label: "Shipping Policy", href: "/shipping" },
    ],
    support: [
      { label: "Help Center", href: "/support" },
      { label: "Knowledge Base", href: "/kb" },
      { label: "Status", href: "/status" },
    ],
  },
} as const;

export type SiteConfig = typeof siteConfig;
