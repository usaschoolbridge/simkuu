import type { BlogBlock } from "@/lib/blog-posts";

/**
 * Long-form, server-rendered content for each carrier page. Keep claims
 * general and verifiable: coverage depends on location, so we point readers to
 * the carrier's own coverage map instead of quoting percentages.
 */
export type CarrierContent = {
  carrierId: "TMOBILE" | "VERIZON" | "ATT" | "MVNO";
  name: string;
  path: string;
  coverageMapUrl: string;
  bestFor: string[];
  body: BlogBlock[];
  faqs: { question: string; answer: string }[];
};

const COMMON_FAQS = (name: string): { question: string; answer: string }[] => [
  {
    question: `How fast is a Simkuu ${name} eSIM activated?`,
    answer:
      "Most customers are online within a few minutes of checkout. You get an eSIM QR code by email and in your dashboard, scan it, and the line connects. If your eSIM is not live within 5 minutes, it's free.",
  },
  {
    question: `Do I get a real US phone number with the ${name} eSIM?`,
    answer:
      "Yes. Every Simkuu plan includes a real US mobile number with unlimited calls and texts inside the USA, so you can receive SMS verification codes, call US numbers and use WhatsApp or iMessage with it.",
  },
  {
    question: "Is there a contract?",
    answer:
      "No. Plans are month to month. You can stop renewing at any time from your dashboard. See our refund and cancellation policies for the details.",
  },
  {
    question: "Will it work on my phone?",
    answer:
      "Your phone must support eSIM and be carrier-unlocked. Most iPhones from the XS onward, Google Pixel 3 and later, and Samsung Galaxy S20 and later support eSIM. Check our device compatibility guide before you buy.",
  },
];

export const CARRIER_CONTENT: Record<string, CarrierContent> = {
  tmobile: {
    carrierId: "TMOBILE",
    name: "T-Mobile",
    path: "/t-mobile",
    coverageMapUrl: "https://www.t-mobile.com/coverage/coverage-map",
    bestFor: [
      "Travellers and new arrivals spending most of their time in cities, suburbs and along major highways",
      "People who want 5G speeds on a budget-friendly monthly plan",
      "Anyone who needs a US number for banking, OTP codes and apps from day one",
    ],
    body: [
      { type: "h2", text: "About the T-Mobile network" },
      { type: "p", text: "T-Mobile is one of the three national mobile networks in the United States. After merging with Sprint in 2020 it combined low-band 600 MHz spectrum, which travels far and reaches inside buildings, with a large amount of 2.5 GHz mid-band spectrum that T-Mobile markets as Ultra Capacity 5G. In practice that means wide 5G availability and fast speeds in most metro areas." },
      { type: "p", text: "Coverage is strongest in cities, suburbs and along interstates. In very remote areas, such as national parks or parts of the Mountain West, signal can be weaker than on Verizon or AT&T. Before you buy, enter the addresses you care about into T-Mobile's official coverage map." },
      { type: "h2", text: "What you get with a Simkuu T-Mobile eSIM" },
      { type: "ul", items: [
        "A real US phone number on the T-Mobile network",
        "Unlimited calls and texts within the USA on every plan",
        "Monthly data allowances, from small starter plans to larger bundles (see the plan table for current amounts)",
        "eSIM delivered by QR code, so there is no store visit and no physical SIM to wait for",
        "Our activation guarantee: live in 5 minutes or your eSIM is free",
      ] },
      { type: "h2", text: "How to activate a T-Mobile eSIM" },
      { type: "ol", items: [
        "Check that your phone supports eSIM and is carrier-unlocked.",
        "Choose a T-Mobile plan below and complete checkout.",
        "Open the QR code from your email or dashboard and scan it in your phone's mobile/cellular settings.",
        "Set the new line for mobile data while you are in the USA. Keep your home SIM for calls and texts if you like.",
      ] },
    ],
    faqs: [
      { question: "Is the T-Mobile eSIM good for rural areas?", answer: "T-Mobile's low-band 5G reaches many rural areas, but coverage varies by location. If you will spend a lot of time far from towns, compare the official T-Mobile, Verizon and AT&T coverage maps for those places, or contact us for a recommendation." },
      { question: "Does T-Mobile support eSIM on iPhone?", answer: "Yes. T-Mobile supports eSIM on iPhone XS, XR and newer, and on iPhone 14 and later models sold in the USA, which are eSIM-only. Your iPhone must be carrier-unlocked to use a Simkuu T-Mobile eSIM." },
      ...COMMON_FAQS("T-Mobile"),
    ],
  },
  verizon: {
    carrierId: "VERIZON",
    name: "Verizon",
    path: "/verizon",
    coverageMapUrl: "https://www.verizon.com/coverage-map/",
    bestFor: [
      "People who travel outside big cities or between states often",
      "Heavier data users who want larger monthly allowances",
      "Anyone who has had weak signal on other networks where they live or work",
    ],
    body: [
      { type: "h2", text: "About the Verizon network" },
      { type: "p", text: "Verizon is one of the three national mobile networks in the United States and is known for broad 4G LTE coverage, including in many rural areas and along highways. Its faster 5G layer, called 5G Ultra Wideband, uses C-band mid-band spectrum and is available in many cities, with the wider 4G LTE network filling in elsewhere." },
      { type: "p", text: "Independent network studies have often rated Verizon well for reliability, but results change from year to year and by region. The most reliable test is the place you will actually be, so check Verizon's official coverage map for your addresses." },
      { type: "h2", text: "What you get with a Simkuu Verizon eSIM" },
      { type: "ul", items: [
        "A real US phone number on the Verizon network",
        "Unlimited calls and texts within the USA on every plan",
        "Large monthly data options (see the plan table for current allowances and prices)",
        "Instant eSIM delivery by QR code with no store visit",
        "Our activation guarantee: live in 5 minutes or your eSIM is free",
      ] },
      { type: "h2", text: "Verizon eSIM activation" },
      { type: "ol", items: [
        "Confirm your phone supports eSIM and is carrier-unlocked.",
        "Pick a Verizon plan below and check out.",
        "Scan the QR code from your email or dashboard in your phone's cellular settings.",
        "Choose the Verizon line for mobile data. Restart once if 5G does not appear straight away.",
      ] },
    ],
    faqs: [
      { question: "Is Verizon better than T-Mobile for an eSIM?", answer: "It depends on where you will be. Verizon is often a strong choice for rural and highway coverage, while T-Mobile often offers more 5G capacity in cities. Compare the official coverage maps for your addresses, or message us and we'll suggest one." },
      { question: "Is a Verizon eSIM good for rural areas?", answer: "Verizon is known for broad 4G LTE coverage, including many rural areas and highways. Coverage still varies by location, so check Verizon's official map for the places you'll be." },
      ...COMMON_FAQS("Verizon"),
    ],
  },
  att: {
    carrierId: "ATT",
    name: "AT&T",
    path: "/att",
    coverageMapUrl: "https://www.att.com/maps/wireless-coverage.html",
    bestFor: [
      "City dwellers and commuters who want solid indoor coverage",
      "People who want a low-cost entry plan or a true unlimited option",
      "Students and professionals who need a dependable US number for daily use",
    ],
    body: [
      { type: "h2", text: "About the AT&T network" },
      { type: "p", text: "AT&T is one of the three national mobile networks in the United States. It runs a nationwide 5G network and a faster 5G+ layer using C-band and mmWave spectrum in many cities. AT&T also built and operates FirstNet, the dedicated public-safety network used by US first responders." },
      { type: "p", text: "AT&T coverage is broad across the country, and many users find it strong in cities and inside buildings. As with any carrier, signal depends on the exact location, so check AT&T's official coverage map for the places you will be." },
      { type: "h2", text: "What you get with a Simkuu AT&T eSIM" },
      { type: "ul", items: [
        "A real US phone number on the AT&T network",
        "Unlimited calls and texts within the USA on every plan",
        "A range of data options, including an unlimited plan (see the plan table for current details)",
        "Instant eSIM delivery by QR code",
        "Our activation guarantee: live in 5 minutes or your eSIM is free",
      ] },
      { type: "h2", text: "AT&T eSIM activation" },
      { type: "ol", items: [
        "Check your phone supports eSIM and is carrier-unlocked.",
        "Choose an AT&T plan below and check out.",
        "Scan the QR code from your email or dashboard in cellular settings.",
        "Select the AT&T line for mobile data. If data does not start, see our APN settings guide.",
      ] },
    ],
    faqs: [
      { question: "Does the AT&T eSIM include FirstNet priority?", answer: "No. FirstNet priority is only for verified public-safety users. Your Simkuu AT&T eSIM uses AT&T's regular consumer network." },
      { question: "Does AT&T have an unlimited prepaid eSIM?", answer: "Yes. Simkuu offers an AT&T Unlimited prepaid eSIM alongside smaller data plans. See the plan table on this page for current prices and stock." },
      ...COMMON_FAQS("AT&T"),
    ],
  },
  mvno: {
    carrierId: "MVNO",
    name: "MVNO",
    path: "/t-mobile-mvno",
    coverageMapUrl: "https://www.t-mobile.com/coverage/coverage-map",
    bestFor: [
      "Budget-minded users who want a US number and a modest monthly data allowance",
      "Students and visitors who mostly use Wi-Fi and need mobile data as a backup",
      "Anyone who wants the lowest monthly price over premium network priority",
    ],
    body: [
      { type: "h2", text: "What is an MVNO eSIM?" },
      { type: "p", text: "An MVNO (mobile virtual network operator) is a mobile brand that rents capacity on one of the big national networks instead of building its own towers. Our MVNO plans, such as Mint Mobile, run on the T-Mobile network, so where T-Mobile has signal, the MVNO line generally has signal too." },
      { type: "p", text: "The trade-off is priority. When a tower is very busy, the host network may give its own direct customers priority, so MVNO speeds can be slower at peak times in crowded places. For most everyday use, such as maps, messaging, email and social apps, this rarely matters, and the lower monthly price is the main reason people choose an MVNO." },
      { type: "h2", text: "What you get with a Simkuu MVNO eSIM" },
      { type: "ul", items: [
        "A real US phone number running on T-Mobile's network",
        "Unlimited calls and texts within the USA",
        "Low-cost monthly data plans (see the plan table for current allowances)",
        "Instant eSIM delivery by QR code",
        "Our activation guarantee: live in 5 minutes or your eSIM is free",
      ] },
      { type: "h2", text: "Mint Mobile eSIM setup" },
      { type: "ol", items: [
        "Check your phone supports eSIM and is carrier-unlocked.",
        "Choose an MVNO plan below and check out.",
        "Scan the QR code from your email or dashboard in cellular settings.",
        "Set the new line for mobile data. If data does not connect, check the APN settings guide.",
      ] },
    ],
    faqs: [
      { question: "Is an MVNO eSIM slower than T-Mobile?", answer: "It uses the same T-Mobile towers, so coverage is similar. During heavy congestion MVNO traffic can be deprioritized, which may mean slower speeds at busy times. Outside busy periods most users notice no difference." },
      { question: "Is Mint Mobile the same as T-Mobile?", answer: "Mint Mobile is a separate brand owned by T-Mobile that runs on T-Mobile's network. Coverage is similar, but Mint lines can be deprioritized on very busy towers." },
      ...COMMON_FAQS("MVNO"),
    ],
  },
};
