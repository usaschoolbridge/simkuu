// Blog posts for /blog and /blog/[slug].
// Single source of truth: the blog index, the post pages and the sitemap all read from here.

export type BlogBlock =
  | { type: "p"; text: string }
  | { type: "h2"; text: string }
  | { type: "h3"; text: string }
  | { type: "ul"; items: string[] }
  | { type: "ol"; items: string[] };

export type BlogImage = {
  /** Unsplash photo id (the part after images.unsplash.com/photo-). Free to use commercially under the Unsplash License. */
  id?: string;
  /** Local image under /public, used instead of an Unsplash id (already sized 1600x900). */
  src?: string;
  alt: string;
  /** Unsplash photo page, for reference */
  source: string;
};

/** Cropped, CDN-served image URL for a blog photo. */
export function blogImageUrl(image: BlogImage, width: number, height: number, absolute = false): string {
  if (image.src) return absolute ? `https://simkuu.com${image.src}` : image.src;
  return `https://images.unsplash.com/photo-${image.id}?w=${width}&h=${height}&fit=crop&crop=entropy&auto=format&q=75`;
}

export type BlogPost = {
  slug: string;
  title: string;
  /** Meta description and card excerpt */
  excerpt: string;
  tag: "Guide" | "Comparison" | "Tutorial" | "Review" | "Education";
  readTime: number;
  /** Display date */
  date: string;
  /** ISO date for structured data and the sitemap */
  isoDate: string;
  featured: boolean;
  image: BlogImage;
  body: BlogBlock[];
};

export const BLOG_POSTS: BlogPost[] = [
  {
    slug: "how-to-get-a-us-phone-number-from-india",
    title: "How to Get a US Phone Number From India (Real, Not Virtual)",
    excerpt:
      "Step by step: get a real US mobile number from India with an eSIM, use it for WhatsApp and OTP codes, and keep your Indian SIM for bank messages.",
    tag: "Guide",
    readTime: 6,
    date: "December 18, 2026",
    isoDate: "2026-12-18",
    featured: false,
    image: {
      src: "/images/blog/us-number-from-india.jpg",
      alt: "Hand holding a phone with a glowing eSIM hologram and the text +91 to +1, US number from India",
      // Original artwork: Simkuu hologram overlay on an Unsplash photo (free for commercial use)
      source: "https://unsplash.com/photos/person-holding-white-iphone-5-c-roJv_dmHKVA",
    },
    body: [
      { type: "p", text: "Whether you're about to fly for a job, a degree or a family visit, a US phone number is one of the first things American services ask for. The good news: you can get a real US mobile number while you're still in India, on the phone you already own." },
      { type: "h2", text: "Real US number vs virtual number" },
      { type: "p", text: "Apps that offer free or cheap US numbers usually give you a virtual (VoIP) number. Many US banks, payment apps and sign-up forms refuse those numbers or never deliver the OTP. A US eSIM gives you a real carrier number on T-Mobile, Verizon, AT&T or an MVNO, which works like any number bought in a US store." },
      { type: "h2", text: "How to get a US phone number from India in 5 steps" },
      { type: "ol", items: [
        "Check that your phone supports eSIM: dial *#06# and look for an EID.",
        "Choose a Simkuu plan and network on our website and pay online. No SSN or US address needed.",
        "Receive your QR code by email and scan it on Wi-Fi: Settings → Cellular → Add eSIM on iPhone, or Settings → SIMs on Android.",
        "Label the new line US and keep your Indian SIM switched on for bank SMS.",
        "Your eSIM is live in 5 minutes or it's free. The US line connects to the US network once you land.",
      ] },
      { type: "h2", text: "Using your US number for WhatsApp and OTPs" },
      { type: "p", text: "You can keep WhatsApp on your Indian number or move it to your new +1 number with WhatsApp's Change number feature. Most US services send OTP codes by SMS, and those arrive on the US line once it's connected in the USA." },
      { type: "h2", text: "Do you need to be in the USA?" },
      { type: "p", text: "You can buy and install the eSIM from India, so you land with your number ready. Calls, texts and data on the US network start once you're in the USA, and apps like WhatsApp work over Wi-Fi from anywhere." },
      { type: "h2", text: "Which plan should you choose?" },
      { type: "ul", items: [
        "Students on campus Wi-Fi: a small data plan keeps costs low.",
        "H-1B and working professionals: 15 GB or more on the network strongest near your office.",
        "Short family visits: the lowest-cost plan for one month is usually enough.",
      ] },
      { type: "p", text: "See our full guides on getting a real US phone number and the USA SIM card for Indians, or message our human support team on WhatsApp 24/7." },
    ],
  },
  {
    slug: "usa-esim-activation-5-minutes",
    title: "Get a Real USA Number in 5 Minutes — or Your eSIM Is Free",
    excerpt:
      "How Simkuu gets your USA eSIM live in about 5 minutes, what happens if it takes longer, and how to make sure your phone is ready before you order.",
    tag: "Guide",
    readTime: 6,
    date: "December 17, 2026",
    isoDate: "2026-12-17",
    featured: true,
    image: {
      src: "/images/blog/esim-5-minute-activation.jpg",
      alt: "Glowing eSIM chip hologram above an open hand, labelled 5:00 minutes and live USA number",
      // Original artwork: Simkuu hologram overlay on an Unsplash photo (free for commercial use)
      source: "https://unsplash.com/photos/persons-palm-72Wesju1Hbw",
    },
    body: [
      { type: "p", text: "Getting a US phone number used to mean a store visit, paperwork and sometimes days of waiting for a SIM card in the mail. With an eSIM, none of that is needed. At Simkuu we go one step further: your real USA number is live in about 5 minutes, and if it isn't, your eSIM is free." },
      { type: "h2", text: "Our 5-minute promise" },
      { type: "p", text: "Speed is the reason most of our customers choose us, so we put a guarantee behind it. If your Simkuu eSIM isn't live within 5 minutes, your SIM is free. No forms to fill in and no argument — just message our team." },
      { type: "p", text: "Other providers often take hours or even days to deliver a working number. We keep it to minutes because everything happens on your phone: there's nothing to ship and no store to visit." },
      { type: "h2", text: "4 steps from order to live number" },
      { type: "ol", items: [
        "Message us: say hi on WhatsApp and we'll confirm your phone supports eSIM.",
        "Pick your plan and area code: choose the plan that suits you and, if you like, a New York, Los Angeles, Texas or other area code (subject to availability).",
        "Scan the QR code: connect to Wi-Fi and scan the QR code we send you.",
        "You're live: turn on Wi-Fi Calling and your USA number is ready to use.",
      ] },
      { type: "p", text: "Total time: about 5 minutes. For detailed screens on iPhone, Pixel and Samsung, see our eSIM activation guide." },
      { type: "h2", text: "Check your phone in 10 seconds" },
      { type: "p", text: "The only thing that can slow you down is a phone that doesn't support eSIM. To check, open your phone's dialer and type *#06#. If you see an EID number, your phone supports eSIM. Your phone also needs to be carrier-unlocked." },
      { type: "h2", text: "What you get with a Simkuu number" },
      { type: "ul", items: [
        "A real US carrier number, not an app or virtual number.",
        "WhatsApp: register WhatsApp with your US number.",
        "Verification codes: receive SMS codes from apps and services.",
        "Wi-Fi Calling: call and text from anywhere you have Wi-Fi, where your device and plan support it.",
        "Your choice of area code, on request.",
      ] },
      { type: "h2", text: "And if something goes wrong later?" },
      { type: "p", text: "If your number stops working, we replace it free within 24 hours. And because our support is run by real people on WhatsApp, 24/7, you're never stuck waiting on an email ticket." },
      { type: "h2", text: "Who it's for" },
      { type: "ul", items: [
        "Freelancers who want to look local to US clients.",
        "Students and families who need one US number at home and abroad.",
        "Travelers who want to land with a working number.",
        "Online sellers who need a US number for their store.",
      ] },
      { type: "h2", text: "Quick answers" },
      { type: "h3", text: "Is it a real USA number?" },
      { type: "p", text: "Yes. It's a real US carrier number, not an app number." },
      { type: "h3", text: "Can I use it outside the USA?" },
      { type: "p", text: "Yes. With Wi-Fi Calling you can use your number from other countries, where your device and plan support it." },
      { type: "h3", text: "Do I need to visit a store or send documents?" },
      { type: "p", text: "No. Everything happens online and on your phone." },
      { type: "h2", text: "Ready in 5 minutes" },
      { type: "p", text: "Browse our USA eSIM plans or message us on WhatsApp, and a real person will help you pick the right plan today. Service note: Wi-Fi Calling, SMS, verification code delivery, international use and allowances depend on carrier, device and plan. Area codes are subject to availability." },
    ],
  },
  {
    slug: "what-is-esim",
    title: "What is an eSIM? Complete Beginner's Guide",
    excerpt:
      "Everything you need to know about embedded SIM technology — how it works, which phones support it, and why it's replacing physical SIM cards.",
    tag: "Guide",
    readTime: 7,
    date: "June 15, 2026",
    isoDate: "2026-06-15",
    featured: true,
    image: {
      src: "/images/blog/what-is-esim.jpg",
      alt: "Plastic SIM card dissolving into glowing pixels that form a digital eSIM chip on a phone screen",
      // Original artwork: Simkuu hologram overlay on an Unsplash photo (free for commercial use)
      source: "https://unsplash.com/photos/person-holding-white-iphone-5-c-roJv_dmHKVA",
    },
    body: [
      { type: "p", text: "An eSIM (embedded SIM) is a SIM card that is built into your phone instead of being a small plastic card you push into a tray. It does the same job as a physical SIM: it identifies you to a mobile network so you can make calls, send texts and use data. The difference is that your carrier profile is downloaded to the phone over the internet, usually by scanning a QR code." },
      { type: "h2", text: "How an eSIM works" },
      { type: "p", text: "Every eSIM-capable phone has a small chip soldered to its board, called an eUICC. That chip can store one or more carrier profiles. When you buy a USA eSIM plan, the provider sends you an activation QR code (or a manual activation code). Scanning it tells your phone where to download the profile from, and within a minute or two the new line appears in your settings, ready to use." },
      { type: "p", text: "Because nothing has to be shipped, an eSIM can be bought and activated anywhere in the world. That is why eSIMs are popular with travelers, remote workers and anyone who needs a US number quickly." },
      { type: "h2", text: "eSIM vs physical SIM" },
      { type: "ul", items: [
        "Instant delivery: no waiting for a card in the mail or visiting a store.",
        "Multiple lines: most phones can store several eSIM profiles and keep two lines active at once.",
        "Harder to lose or steal: there is no card to remove if your phone is lost.",
        "Easy switching: you can add a new plan without removing your existing SIM.",
      ] },
      { type: "h2", text: "Which phones support eSIM?" },
      { type: "p", text: "Most smartphones released since 2018 support eSIM. Common examples include:" },
      { type: "ul", items: [
        "Apple iPhone XS, XS Max, XR and every newer iPhone. iPhone 14 and later models sold in the US are eSIM-only.",
        "Google Pixel 3 and later (including the 'a' models from the Pixel 3a onward).",
        "Samsung Galaxy S20 and later, Galaxy Z Fold and Z Flip series, and many recent Galaxy A models.",
        "Many recent Motorola, OnePlus and other Android phones — check your model's specs.",
      ] },
      { type: "p", text: "To check quickly: on iPhone go to Settings → Cellular and look for 'Add eSIM' or 'Add Cellular Plan'. On Android, look under Settings → Network & internet (or Connections) → SIMs / SIM manager for an option to add an eSIM. Your phone must also be carrier-unlocked to use an eSIM from a different provider." },
      { type: "h2", text: "Can I keep my current SIM?" },
      { type: "p", text: "Yes. Phones with eSIM support Dual SIM, so you can keep your home number on your physical SIM (or another eSIM) and add a USA eSIM alongside it. You choose which line to use for calls, texts and mobile data." },
      { type: "h2", text: "Getting a USA eSIM" },
      { type: "p", text: "With Simkuu you pick a plan on T-Mobile, Verizon, AT&T or an MVNO network, pay online, and receive your activation QR code by email. Scan it, and you are connected — no store visit and no contract. Browse the available options on our plans page, or read our step-by-step activation guide if you already have your QR code." },
    ],
  },
  {
    slug: "t-mobile-vs-verizon",
    title: "T-Mobile vs Verizon: Which Network is Right for You?",
    excerpt:
      "We compare coverage, speeds, pricing, and reliability head-to-head so you can make the best choice for your lifestyle.",
    tag: "Comparison",
    readTime: 9,
    date: "June 10, 2026",
    isoDate: "2026-06-10",
    featured: false,
    image: {
      src: "/images/blog/t-mobile-vs-verizon.jpg",
      alt: "Two people holding up phones at night, with glowing T-Mobile and Verizon signal rings facing off above them",
      // Original artwork: Simkuu hologram overlay on an Unsplash photo (free for commercial use)
      source: "https://unsplash.com/photos/people-recording-car-drift-at-night-17_EIxl-NxU",
    },
    body: [
      { type: "p", text: "T-Mobile and Verizon are the two largest mobile networks in the United States, and both offer excellent eSIM plans. Which one is better depends on where you spend your time and what you use your phone for. Here is how they compare." },
      { type: "h2", text: "Coverage" },
      { type: "p", text: "Both networks cover the vast majority of people in the US. Verizon has long had a reputation for dependable coverage in rural areas and along highways, built on a dense LTE network. T-Mobile has expanded quickly with low-band 600 MHz spectrum that travels long distances and penetrates buildings well, and today its 5G footprint is the widest of any US carrier." },
      { type: "p", text: "The best way to decide is to check the specific places that matter to you: your home, your workplace and the routes you travel. Our coverage page lets you compare carriers state by state." },
      { type: "h2", text: "5G speeds" },
      { type: "p", text: "T-Mobile was first to deploy large amounts of mid-band 5G (2.5 GHz), which it markets as 5G Ultra Capacity. Mid-band offers a strong balance of speed and range, and independent speed tests have regularly ranked T-Mobile at or near the top for average 5G speeds." },
      { type: "p", text: "Verizon's fastest network is 5G Ultra Wideband, which combines C-band mid-band spectrum with mmWave in dense city areas. Where you have Ultra Wideband signal, speeds are excellent; outside those areas Verizon falls back to its nationwide 5G and LTE." },
      { type: "h2", text: "Reliability and congestion" },
      { type: "p", text: "Both carriers are reliable in day-to-day use. In very busy places such as stadiums or concerts, performance depends on local capacity and on your plan's data priority. Premium plans get higher priority than discounted or MVNO plans on the same towers." },
      { type: "h2", text: "Price" },
      { type: "p", text: "T-Mobile network access is usually the less expensive of the two, especially through MVNOs that run on T-Mobile's towers. Verizon plans tend to cost more, reflecting its premium positioning. On Simkuu, both are available month to month with no contract, so you can switch if one doesn't suit you." },
      { type: "h2", text: "Quick recommendation" },
      { type: "ul", items: [
        "Choose T-Mobile if you want fast 5G in cities and suburbs and the best value.",
        "Choose Verizon if you spend a lot of time in rural areas or want a long-established network with strong coverage.",
        "Choose a T-Mobile MVNO if price matters most and you don't need top data priority.",
        "Choose AT&T if you want a strong alternative with good urban and highway coverage.",
      ] },
      { type: "p", text: "Still unsure? Compare all carriers side by side on our plans page. Every Simkuu eSIM is delivered instantly, so you can be online with your chosen network within minutes." },
    ],
  },
  {
    slug: "esim-activation-guide",
    title: "How to Activate Your USA eSIM in Minutes (iPhone & Android)",
    excerpt:
      "Step-by-step activation guide for iPhone, Android, and Samsung Galaxy devices. QR code method and manual entry covered.",
    tag: "Tutorial",
    readTime: 5,
    date: "June 5, 2026",
    isoDate: "2026-06-05",
    featured: false,
    image: {
      src: "/images/blog/esim-activation-guide.jpg",
      alt: "Phone scanning a holographic eSIM QR code with steps: scan, install, go live",
      // Original artwork: Simkuu hologram overlay on an Unsplash photo (free for commercial use)
      source: "https://unsplash.com/photos/person-holding-smartphone-at-night-lTUyP3RaLpw",
    },
    body: [
      { type: "p", text: "Once you have bought your Simkuu eSIM, you'll receive an email with your activation QR code. Most people are online within a few minutes, and if your Simkuu eSIM is not live within 5 minutes, it's free. Before you start, make sure that:" },
      { type: "ul", items: [
        "Your phone supports eSIM and is carrier-unlocked.",
        "You are connected to Wi-Fi (the eSIM profile downloads over the internet).",
        "You can show the QR code on another screen, or have the manual activation code ready.",
      ] },
      { type: "h2", text: "Activate an eSIM on iPhone" },
      { type: "ol", items: [
        "Open Settings → Cellular (or Mobile Data).",
        "Tap Add eSIM (on older iOS versions, Add Cellular Plan).",
        "Choose Use QR Code and scan the code from your email.",
        "Follow the prompts to label the line (for example, 'USA') and choose your default line for calls and data.",
        "Wait for the new line to show signal. This usually takes under a minute.",
      ] },
      { type: "h2", text: "Activate an eSIM on Google Pixel and other Android phones" },
      { type: "ol", items: [
        "Open Settings → Network & internet → SIMs.",
        "Tap Add SIM (or the + icon), then Download a SIM instead.",
        "Scan the QR code from your email and confirm the download.",
        "Turn the new SIM on and set it as your preferred SIM for mobile data if you want to use it for data.",
      ] },
      { type: "h2", text: "Activate an eSIM on Samsung Galaxy" },
      { type: "ol", items: [
        "Open Settings → Connections → SIM manager.",
        "Tap Add eSIM.",
        "Choose Scan QR code from service provider and scan the code from your email.",
        "Confirm, then choose which SIM to use for calls, messages and mobile data.",
      ] },
      { type: "h2", text: "Can't scan the QR code? Use manual entry" },
      { type: "p", text: "If you're reading the email on the same phone, you can't scan the code. Instead, look for the option to enter details manually (iPhone: 'Enter Details Manually'; Android: 'Need help?' or 'Enter code instead') and type the SM-DP+ address and activation code from your email." },
      { type: "h2", text: "After activation" },
      { type: "ul", items: [
        "Turn on Data Roaming for the eSIM line only if your plan instructions tell you to.",
        "If you don't get data, restart your phone and check that the eSIM is selected for mobile data.",
        "Don't delete the eSIM from your phone unless you're sure — most eSIM profiles can only be installed once.",
      ] },
      { type: "p", text: "Need help? Our support team is available around the clock. Visit the support center or contact us and we'll get you connected." },
    ],
  },
  {
    slug: "best-esim-plans-2026",
    title: "USA eSIM Plans Compared: Data, Network and Price (2026)",
    excerpt:
      "How to choose the best value USA eSIM plan by network, data, price, and how you'll actually use it.",
    tag: "Review",
    readTime: 11,
    date: "June 1, 2026",
    isoDate: "2026-06-01",
    featured: false,
    image: {
      src: "/images/blog/best-esim-plans-2026.jpg",
      alt: "Man on a city rooftop at night looking at his phone, with holographic starter, unlimited and travel eSIM plan cards floating above",
      // Original artwork: Simkuu hologram overlay on an Unsplash photo (free for commercial use)
      source: "https://unsplash.com/photos/man-sitting-on-top-of-building-during-nighttime-hCqXi7ENGPo",
    },
    body: [
      { type: "p", text: "There is no single best USA eSIM plan for everyone. The right plan depends on where you'll be, how much data you use and whether you need a US phone number for calls and verification texts. This guide walks through what to look for and which type of plan suits each situation." },
      { type: "h2", text: "What to compare" },
      { type: "ul", items: [
        "Network: T-Mobile, Verizon, AT&T or an MVNO running on one of them. Coverage where you live and travel matters more than national averages.",
        "Data: unlimited, or a fixed allowance. Check whether hotspot use is included and whether speeds slow after a threshold.",
        "Priority: premium plans keep full speed when towers are busy; budget and MVNO plans may be slowed first in congested areas.",
        "US number: some data-only eSIMs don't include a phone number. If you need calls, SMS or one-time verification codes, choose a plan with a number.",
        "Contract and fees: look for month-to-month plans with no activation or cancellation fees.",
      ] },
      { type: "h2", text: "Best for value: T-Mobile MVNO" },
      { type: "p", text: "MVNO plans run on T-Mobile's towers at a lower price. You get the same coverage map and 5G network, with lower data priority during congestion. For most everyday users, this is the best balance of price and performance." },
      { type: "h2", text: "Best for 5G speed in cities: T-Mobile" },
      { type: "p", text: "T-Mobile's large mid-band 5G network delivers fast speeds across most metro and suburban areas. A direct T-Mobile eSIM adds higher priority than an MVNO, which helps in busy locations." },
      { type: "h2", text: "Best for rural coverage: Verizon" },
      { type: "p", text: "If you spend time outside big cities, Verizon's long-established network is a safe choice, with 5G Ultra Wideband where available." },
      { type: "h2", text: "A strong all-rounder: AT&T" },
      { type: "p", text: "AT&T offers wide coverage, a growing 5G+ network and a strong presence along highways and in urban areas." },
      { type: "h2", text: "Best for travelers and visitors" },
      { type: "p", text: "Short-term visitors usually want instant delivery, no contract and a US number for ride-share apps, banking codes and restaurant bookings. Any Simkuu plan can be bought before your trip and activated on arrival, so you land connected." },
      { type: "h2", text: "Our advice" },
      { type: "p", text: "Start with the network that has the best coverage where you'll be, then pick the data level you need. Simkuu plans start from $10 a month with no contract, so you can change carrier or plan whenever your needs change. Compare every option on the plans page." },
    ],
  },
  {
    slug: "mvno-explained",
    title: "MVNOs Explained: How to Get T-Mobile at Half the Price",
    excerpt:
      "Mobile Virtual Network Operators run on the same towers as the big carriers. Here's how they work and why you should care.",
    tag: "Education",
    readTime: 6,
    date: "May 28, 2026",
    isoDate: "2026-05-28",
    featured: false,
    image: {
      src: "/images/blog/mvno-explained.jpg",
      alt: "Busy city street at night where glowing lines link each person's phone to MVNO tags and one shared network hub",
      // Original artwork: Simkuu hologram overlay on an Unsplash photo (free for commercial use)
      source: "https://unsplash.com/photos/young-woman-walking-on-a-busy-city-street-at-night-y8MvYfgcklY",
    },
    body: [
      { type: "p", text: "An MVNO (Mobile Virtual Network Operator) is a mobile service provider that doesn't own its own towers. Instead, it buys network capacity wholesale from a major carrier such as T-Mobile, Verizon or AT&T and resells it under its own plans. Many well-known US prepaid brands are MVNOs." },
      { type: "h2", text: "Same towers, lower price" },
      { type: "p", text: "Because an MVNO uses the host carrier's towers, your coverage map is essentially the same as the host carrier's. MVNOs have lower costs — fewer stores, less advertising, no network to build — and pass those savings on, which is why MVNO plans are often far cheaper than buying directly from the big carrier." },
      { type: "h2", text: "What's the catch? Data priority" },
      { type: "p", text: "Carriers manage busy towers by giving some customers priority. Direct, premium customers are usually served first; MVNO customers may be slowed down (deprioritized) when a tower is congested. Most of the time you won't notice. In crowded places such as stadiums, concerts or busy downtown areas at peak times, an MVNO line can be slower than a premium line on the same tower." },
      { type: "h2", text: "Other differences to know" },
      { type: "ul", items: [
        "Some MVNO plans cap video streaming quality or hotspot data.",
        "International roaming options may be more limited.",
        "Customer support is handled by the MVNO, not the host carrier.",
      ] },
      { type: "h2", text: "Who should choose an MVNO?" },
      { type: "ul", items: [
        "Anyone who wants T-Mobile coverage for less.",
        "Light to moderate data users and people who mainly use Wi-Fi at home and work.",
        "Travelers and second-line users who need a reliable US number without paying premium prices.",
      ] },
      { type: "p", text: "If you regularly need full speed in crowded places, a direct carrier plan may be worth the extra cost. Otherwise, an MVNO is one of the easiest ways to save. Simkuu's T-Mobile MVNO eSIM gives you the same 5G network with no contract and instant delivery." },
    ],
  },
  {
    slug: "5g-esim-guide",
    title: "5G eSIM: What You Need to Know in 2026",
    excerpt:
      "Not all 5G is created equal. We break down the difference between low-band, mid-band (including C-band), and mmWave 5G and which eSIM gives you access.",
    tag: "Guide",
    readTime: 8,
    date: "May 22, 2026",
    isoDate: "2026-05-22",
    featured: false,
    image: {
      src: "/images/blog/5g-esim-guide.jpg",
      alt: "Cell tower at night sending 5G signal waves, with a glowing 5G sign and a speed gauge",
      // Original artwork: Simkuu hologram overlay on an Unsplash photo (free for commercial use)
      source: "https://unsplash.com/photos/white-and-red-metal-satellite-tower-during-nighttime-q1bPJfULENA",
    },
    body: [
      { type: "p", text: "Seeing '5G' on your phone doesn't always mean the same thing. US carriers use three kinds of spectrum for 5G, and which one you're connected to makes a big difference to speed." },
      { type: "h2", text: "The three types of 5G" },
      { type: "h3", text: "Low-band 5G" },
      { type: "p", text: "Low-band (below 1 GHz) travels long distances and gets through walls well, so it provides broad coverage, including in rural areas. Speeds are often similar to good 4G LTE. T-Mobile's 600 MHz 5G is the best-known example." },
      { type: "h3", text: "Mid-band 5G (including C-band)" },
      { type: "p", text: "Mid-band (roughly 1–6 GHz) is the sweet spot: much faster than low-band, with good range. T-Mobile uses 2.5 GHz spectrum for its 5G Ultra Capacity network. Verizon and AT&T use C-band spectrum (around 3.7 GHz) for 5G Ultra Wideband and 5G+ respectively. This is the 5G most people will notice as a real speed upgrade." },
      { type: "h3", text: "mmWave 5G" },
      { type: "p", text: "Millimeter wave (24 GHz and above) offers extremely high speeds but very short range and poor penetration through walls. You'll find it in dense downtown areas, stadiums and airports." },
      { type: "h2", text: "What the icons on your phone mean" },
      { type: "ul", items: [
        "T-Mobile: '5G' is usually low-band; '5G UC' means Ultra Capacity (mid-band or mmWave).",
        "Verizon: '5G' is nationwide 5G; '5G UW' means Ultra Wideband (C-band or mmWave).",
        "AT&T: '5G' is its broad 5G network; '5G+' means C-band or mmWave.",
      ] },
      { type: "h2", text: "Does my phone support 5G with an eSIM?" },
      { type: "p", text: "Most phones from 2020 onward support 5G, and 5G works on eSIM just as it does on a physical SIM. Some older phones only support 5G on one SIM at a time when using Dual SIM, so set your USA eSIM as the line for mobile data to get 5G speeds." },
      { type: "h2", text: "Getting 5G with Simkuu" },
      { type: "p", text: "Simkuu offers eSIMs on T-Mobile, Verizon, AT&T and MVNO networks. Check the coverage page for your area and the plan details for 5G access, then choose a plan and you can be connected within minutes." },
    ],
  },
];

export function getBlogPost(slug: string): BlogPost | undefined {
  return BLOG_POSTS.find((p) => p.slug === slug);
}
