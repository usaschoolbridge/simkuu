import type { BlogBlock } from "@/lib/blog-posts";

/**
 * Audience landing pages. Each targets one search intent and gives a short
 * "quick answer" up top (easy for Google snippets and AI assistants to quote),
 * a full guide, the live plan table and an FAQ.
 */
export type LandingPage = {
  slug: string;
  metaTitle: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  quickAnswer: string[];
  body: BlogBlock[];
  faqs: { question: string; answer: string }[];
  /** Sources cited on the page (comparison claims). */
  sources?: { label: string; url: string }[];
  related: { label: string; href: string }[];
  updated: string;
};

const UPDATED = "2026-12-18";

export const LANDING_PAGES: Record<string, LandingPage> = {
  "usa-esim-for-indians": {
    slug: "usa-esim-for-indians",
    metaTitle: "USA SIM Card for Indians — eSIM with a Real US Number",
    metaDescription:
      "USA eSIM for Indians moving to or visiting America: a real US number on T-Mobile, Verizon or AT&T, unlimited US calls and texts, set up from India. Live in 5 minutes or it's free.",
    eyebrow: "For Indians in the USA",
    h1: "USA SIM card for Indians: an eSIM with a real US number",
    intro:
      "Most Simkuu customers are Indians living, studying or working in the USA. This guide explains how to get a real US phone number on your current phone, what it costs, and how to keep your Indian number for WhatsApp and bank OTPs at the same time.",
    quickAnswer: [
      "Buy a Simkuu USA eSIM online and scan the QR code. No store visit and no physical SIM.",
      "You get a real US mobile number on T-Mobile, Verizon, AT&T or an MVNO, with unlimited US calls and texts.",
      "Keep your Jio, Airtel or Vi SIM active in the second slot for Indian OTPs.",
      "Most phones sold in India are unlocked and support eSIM (iPhone XS and newer, Pixel 3 and newer, Galaxy S20 and newer).",
      "Live in 5 minutes or it's free, with human support on WhatsApp.",
    ],
    body: [
      { type: "h2", text: "Why Indians need a US number from day one" },
      { type: "p", text: "In the first week in the USA you will be asked for a US phone number again and again: by your university or employer, your landlord, your bank, ride-hailing and food delivery apps, and US payment apps. Many of these services send a one-time password (OTP) by SMS before you can sign up, and some do not accept virtual or internet-based numbers. A real carrier number on a US network avoids those problems." },
      { type: "p", text: "Without a US number, many new arrivals rely on airport Wi-Fi and their Indian number on roaming, which is expensive and often cannot receive OTPs from US services. An eSIM fixes this before you even board the plane." },
      { type: "h2", text: "How it works with your Indian SIM" },
      { type: "p", text: "Modern phones hold two lines at once. Your Simkuu eSIM becomes your US line for mobile data, calls and texts in America, while your Indian SIM stays in the phone. You can keep receiving SMS from Indian banks and keep WhatsApp registered to your Indian number if you prefer, or move WhatsApp to your new US number." },
      { type: "ul", items: [
        "Set the Simkuu eSIM as the line for mobile data in the USA.",
        "Keep your Indian SIM switched on for SMS. Turn off data roaming on it to avoid charges from your Indian carrier.",
        "Choose which number WhatsApp uses. You can change it later in WhatsApp settings.",
      ] },
      { type: "h2", text: "Check your phone before you buy" },
      { type: "p", text: "Phones bought in India are usually not locked to a carrier, which makes them easy to use with a US eSIM. Your phone must support eSIM. Most iPhones from the XS and XR onward, Google Pixel 3 and newer, and Samsung Galaxy S20 and newer models support it. Some budget Android phones do not. On iPhone, go to Settings, General, About and look for a Digital SIM or EID entry. Our device compatibility guide has the full steps." },
      { type: "h2", text: "Which network should Indians choose?" },
      { type: "p", text: "Pick the network with the best signal where you will live and study or work. T-Mobile is a popular choice in cities, Verizon is known for broad coverage including many smaller towns, and AT&T has a large nationwide 5G network. If you mostly use Wi-Fi at home and on campus, the lower-cost MVNO plan on T-Mobile's network keeps your US number active for less." },
      { type: "h2", text: "eSIM for USA from India: setting up before you fly" },
      { type: "ol", items: [
        "Check eSIM support and choose a plan.",
        "Pay online. Your QR code arrives by email and in your dashboard.",
        "Scan the QR code on Wi-Fi in your phone's mobile/cellular settings.",
        "Label the line 'USA'. It connects to the US network once you are in America.",
      ] },
      { type: "p", text: "If you are not sure when to buy, message us on WhatsApp with your travel date and we'll help you time it." },
      { type: "h2", text: "For H-1B, L-1 and other work visa holders" },
      { type: "p", text: "Your employer's HR team, payroll, bank and SSN appointment will all ask for a US number in week one. Set up your Simkuu eSIM before you fly so you can give them a working number on arrival. See our day-one checklist for H-1B arrivals." },
    ],
    faqs: [
      { question: "Which SIM is best for Indians in the USA?", answer: "If you are moving, studying or working in the USA, choose a SIM with a real US number and unlimited US calls and texts, not a data-only travel eSIM. A Simkuu eSIM gives you that on T-Mobile, Verizon, AT&T or an MVNO, and you can set it up from India." },
      { question: "Can I get a US phone number while I'm still in India?", answer: "Yes. You can buy a Simkuu eSIM online from India and install it on Wi-Fi. You receive a real US number on a US carrier network, and the line connects to the network in the USA." },
      { question: "Will I lose my Indian number?", answer: "No. Your Indian SIM stays in your phone. Dual SIM lets you use the US eSIM for data and US calls while still receiving SMS on your Indian number." },
      { question: "Can I receive OTPs from US banks and apps?", answer: "Yes. Simkuu numbers are real US mobile numbers on carrier networks, not VoIP numbers, so they can receive SMS verification codes from US services that accept mobile numbers." },
      { question: "Do I need an SSN or US address to buy?", answer: "No SSN is needed to buy a Simkuu eSIM. You buy online with an email address and a payment method." },
      { question: "What if the eSIM doesn't work?", answer: "Your eSIM is live within 5 minutes or it's free. If a technical issue on our side stops activation, we refund or replace it. Our human support team is on WhatsApp." },
    ],
    related: [
      { label: "USA eSIM for international students", href: "/esim-for-international-students" },
      { label: "Get a US number for OTP codes", href: "/us-phone-number-esim" },
      { label: "Set up your USA eSIM before you fly", href: "/usa-esim-before-you-fly" },
      { label: "Check device compatibility", href: "/kb/check-device-compatibility" },
      { label: "USA eSIM for H-1B workers", href: "/esim-for-h1b" },
      { label: "How to get a US number from India", href: "/blog/how-to-get-a-us-phone-number-from-india" },
    ],
    updated: UPDATED,
  },

  "us-phone-number-esim": {
    slug: "us-phone-number-esim",
    metaTitle: "Get a US Phone Number (Real, Non-VoIP) for OTP & WhatsApp",
    metaDescription:
      "Get a real US mobile number on an eSIM for SMS verification codes, banking and apps. Carrier numbers on T-Mobile, Verizon or AT&T, not VoIP. Live in 5 minutes or it's free.",
    eyebrow: "Real US number",
    h1: "Get a real US phone number on an eSIM",
    intro:
      "Need a US number that can receive verification codes, calls and texts? A Simkuu eSIM gives you a genuine mobile number on a US carrier network, installed on your phone by QR code in minutes.",
    quickAnswer: [
      "Simkuu numbers are real mobile numbers on T-Mobile, Verizon, AT&T or an MVNO on T-Mobile's network.",
      "They are not VoIP numbers, so they work with many services that reject apps like Google Voice or TextNow.",
      "Every plan includes unlimited calls and texts inside the USA, plus monthly data.",
      "You can ask for a specific area code and we'll try to match it.",
      "Live in 5 minutes or it's free.",
    ],
    body: [
      { type: "h2", text: "Non-VoIP vs virtual numbers: why a carrier number works where VoIP fails" },
      { type: "p", text: "Banks, payment apps, marketplaces and messaging apps often check what type of number you give them. Numbers from internet calling apps are labelled as VoIP and are frequently blocked from receiving sign-up or login codes. A number issued by a mobile carrier is labelled as a mobile number, which is what those services expect." },
      { type: "p", text: "Each service makes its own decisions, so no provider can promise that every website will accept a number. In practice, a real mobile number on a national US network is the most widely accepted type." },
      { type: "h2", text: "US number for OTP and SMS verification" },
      { type: "p", text: "SMS verification codes go to your phone like any text. Because the number is a real mobile line, it can receive codes from US services that reject virtual numbers. It is a SIM line on your own phone, not a website inbox where codes are shared." },
      { type: "h2", text: "Receive inbound calls and texts on your US number" },
      { type: "p", text: "Your number receives incoming calls and texts from anywhere, and you can call and text any US number with unlimited minutes and messages. Wi-Fi calling, where your plan supports it, lets you take calls over Wi-Fi when signal is weak." },
      { type: "h2", text: "What you can use your US number for" },
      { type: "ul", items: [
        "Receiving SMS verification codes from US banks, apps and websites",
        "Registering WhatsApp, Signal or Telegram with a US number",
        "Calling and texting US landlords, employers, schools and doctors",
        "Two-factor authentication for work and university accounts",
        "Mobile data for maps, ride-hailing and messaging while in the USA",
      ] },
      { type: "p", text: "Please use your number in line with each service's terms and US law. Simkuu numbers are for personal and business communication, not for bulk messaging or creating accounts in other people's names." },
      { type: "h2", text: "Can I choose my area code?" },
      { type: "p", text: "Yes, on request. Tell us the area code you would like, for example a New York, New Jersey, Texas or California code, and we'll try to match it based on availability. Mention it in your order notes or message support on WhatsApp." },
      { type: "h2", text: "How to get your US number" },
      { type: "ol", items: [
        "Check that your phone supports eSIM and is carrier-unlocked.",
        "Choose a plan. Lower-data plans are fine if you mainly need the number for calls, texts and OTPs.",
        "Scan the QR code you receive by email.",
        "Your number appears in your phone's settings and your Simkuu dashboard.",
      ] },
      { type: "h2", text: "Keeping the number active" },
      { type: "p", text: "Your number stays yours as long as your plan stays active. If the plan lapses, the carrier may recycle the number. If you rely on it for bank or account logins, keep renewing, or update those accounts before you cancel." },
    ],
    faqs: [
      { question: "Is a Simkuu number a real US mobile number?", answer: "Yes. It is issued on a US carrier network (T-Mobile, Verizon, AT&T, or an MVNO on T-Mobile) and shows as a mobile number, not VoIP." },
      { question: "Can I receive OTP codes from outside the USA?", answer: "SMS delivery depends on the network you are connected to. The line is designed for use in the USA. Many people keep the number for WhatsApp and app-based codes, which work over Wi-Fi anywhere." },
      { question: "Can I get a US number from India?", answer: "Yes. Buy a Simkuu eSIM online and install it on Wi-Fi in India. You get a real US mobile number; the line connects to the US network once you are in the USA, and WhatsApp can use the number over Wi-Fi from anywhere." },
      { question: "Is this a virtual phone number?", answer: "No. A virtual number lives in an app and is usually flagged as VoIP. A Simkuu number is a real SIM line on a US carrier, flagged as mobile." },
      { question: "Can I pick a specific area code?", answer: "Area codes are available on request and assigned based on availability. Tell us the code you prefer when you order." },
      { question: "Will the number expire?", answer: "The number stays active while your plan is active. If you stop renewing, the carrier may reassign it after some time." },
      { question: "Can I port my Simkuu number to another carrier later?", answer: "Contact support for porting options for your specific plan." },
    ],
    related: [
      { label: "USA eSIM for Indians", href: "/usa-esim-for-indians" },
      { label: "Compare all plans and prices", href: "/plans" },
      { label: "Simkuu vs Airalo and Holafly", href: "/simkuu-vs-airalo-holafly" },
      { label: "Activate your eSIM on iPhone", href: "/kb/activate-esim-iphone" },
      { label: "US number for WhatsApp", href: "/us-number-for-whatsapp" },
      { label: "Turn on Wi-Fi calling", href: "/kb/wifi-calling" },
    ],
    updated: UPDATED,
  },

  "esim-for-international-students": {
    slug: "esim-for-international-students",
    metaTitle: "Best SIM Card for International Students in USA (eSIM)",
    metaDescription:
      "USA eSIM for international students on F-1 or J-1 visas: a real US number for university logins, banking and housing, unlimited US calls and texts, no contract. Live in 5 minutes or it's free.",
    eyebrow: "For students",
    h1: "SIM card for international students in the USA",
    intro:
      "Starting university in the USA? You'll need a US phone number almost immediately: for your university's two-factor login, your bank, housing and campus apps. Here's how to have one working on your own phone before your first class.",
    quickAnswer: [
      "Buy online, scan a QR code, and get a real US number on a major network.",
      "No SSN, no credit check and no contract.",
      "Unlimited US calls and texts on every plan. Pick data to match how much you use Wi-Fi on campus.",
      "Keep your home SIM in the phone for family and bank OTPs back home.",
      "Live in 5 minutes or it's free.",
    ],
    body: [
      { type: "h2", text: "What you'll need a US number for in your first week" },
      { type: "ul", items: [
        "University accounts and two-factor authentication (for example Duo push or SMS codes)",
        "Opening a US bank account and receiving its security codes",
        "Signing a lease and talking to landlords or roommates",
        "Campus safety apps, ride-hailing and food delivery",
        "Job and internship applications, which almost always ask for a US number",
      ] },
      { type: "h2", text: "Why students choose an eSIM over a store SIM" },
      { type: "p", text: "Signing up at a carrier store usually means queues, identity checks and sometimes a credit check or deposit, which is hard without a US credit history. With an eSIM you choose a plan online, pay, and scan a QR code. You can do it at home before you fly or on airport Wi-Fi when you land." },
      { type: "h2", text: "How much data does a student need?" },
      { type: "p", text: "Most campuses and student housing have Wi-Fi, so many students do well on a 10 GB to 30 GB plan. If you commute, stream on the go or use your phone as a hotspot for your laptop, consider 50 GB, 100 GB or unlimited. The live plan table on this page shows current prices." },
      { type: "h2", text: "Best SIM for F-1 students" },
      { type: "p", text: "F-1 and J-1 students usually need three things: a real US number from day one, no SSN or credit check, and a low monthly price. A prepaid eSIM with unlimited US talk and text and a modest data plan covers most students, since campuses have Wi-Fi." },
      { type: "h2", text: "Choosing a network near your campus" },
      { type: "p", text: "Signal varies by location, so check your campus address on the official T-Mobile, Verizon and AT&T coverage maps. Big-city campuses are usually well covered by all three. For smaller college towns, Verizon or AT&T are often good choices. Our coverage page links to each official map." },
      { type: "h2", text: "Setting up step by step" },
      { type: "ol", items: [
        "Confirm your phone supports eSIM and is not locked to a carrier at home.",
        "Pick a plan and check out with your email.",
        "Scan the QR code from your email in your phone's cellular settings.",
        "Add your new US number to your university and bank profiles.",
      ] },
    ],
    faqs: [
      { question: "Can students get a US number without an SSN?", answer: "Yes. Simkuu doesn't ask for an SSN or credit check. You buy online with an email address and a payment method." },
      { question: "Do international students need an SSN to get a US phone number?", answer: "Not with Simkuu. You can buy an eSIM online without an SSN, credit check or US address." },
      { question: "Can I use the eSIM for my university's two-factor login?", answer: "Yes. Your Simkuu number is a real US mobile number, so it can receive SMS and calls for two-factor authentication. Many universities also support app-based push, which works over data or Wi-Fi." },
      { question: "Can I keep my number for the whole degree?", answer: "Yes. Plans are month to month, and your number stays yours as long as you keep renewing." },
      { question: "What if my phone isn't eSIM compatible?", answer: "You'll need an eSIM-capable, unlocked phone. Check our compatibility guides before you buy, or message us and we'll check your model." },
    ],
    related: [
      { label: "USA eSIM for Indians", href: "/usa-esim-for-indians" },
      { label: "Check coverage near your campus", href: "/coverage" },
      { label: "Set up before you fly", href: "/usa-esim-before-you-fly" },
      { label: "How to choose a plan", href: "/kb/choosing-your-plan" },
    ],
    updated: UPDATED,
  },

  "usa-esim-before-you-fly": {
    slug: "usa-esim-before-you-fly",
    metaTitle: "Set Up Your USA eSIM Before You Fly — Step-by-Step",
    metaDescription:
      "How to buy and install a USA eSIM before your flight so your US number works the moment you land. Checklist for iPhone and Android. Live in 5 minutes or it's free.",
    eyebrow: "Travel checklist",
    h1: "Set up your USA eSIM before you fly",
    intro:
      "The easiest time to set up a US eSIM is at home, on your own Wi-Fi, a day or two before your flight. Follow this checklist and your US number will be ready when you switch off airplane mode in America.",
    quickAnswer: [
      "Check your phone supports eSIM and is unlocked.",
      "Buy your Simkuu plan and install the QR code on Wi-Fi before you leave.",
      "Label the line 'USA' and set it for mobile data. Keep your home SIM for SMS.",
      "Turn off data roaming on your home SIM to avoid surprise charges.",
      "When you land, turn off airplane mode. The US line connects to the network.",
    ],
    body: [
      { type: "h2", text: "Why set it up at home" },
      { type: "p", text: "Installing an eSIM needs an internet connection to download the profile. At home you have reliable Wi-Fi and time to fix anything that goes wrong. At the arrival hall you may be tired, on slow airport Wi-Fi and needing to call a ride straight away." },
      { type: "h2", text: "The checklist" },
      { type: "h3", text: "One week before" },
      { type: "ul", items: [
        "Confirm your phone supports eSIM and is carrier-unlocked.",
        "Update your phone to the latest software version.",
        "Check coverage for the US addresses you'll be at most.",
      ] },
      { type: "h3", text: "One or two days before" },
      { type: "ul", items: [
        "Buy your plan. Message us your travel date if you want help timing it.",
        "Scan the QR code on Wi-Fi and label the line 'USA'.",
        "Write down your new US number and share it with whoever is picking you up.",
      ] },
      { type: "h3", text: "On landing" },
      { type: "ul", items: [
        "Turn off airplane mode.",
        "Make sure the USA line is selected for mobile data.",
        "Restart the phone if you don't see signal within a few minutes.",
      ] },
      { type: "h2", text: "What about my home number?" },
      { type: "p", text: "Keep it in the phone. You can still receive SMS from your bank at home. To avoid roaming charges, switch off data roaming for your home SIM and let the US eSIM handle all mobile data." },
      { type: "h2", text: "If something goes wrong" },
      { type: "p", text: "If the line doesn't connect, see our guides for no signal after activation and data not working. If it's still not live within 5 minutes of following the steps, contact us: under our guarantee your eSIM is free, and our human support team on WhatsApp will get you connected." },
    ],
    faqs: [
      { question: "Can I install a USA eSIM before I travel?", answer: "Yes. You can install the eSIM on Wi-Fi before your trip. The line connects to the US network once you arrive." },
      { question: "Will I be charged for roaming on my home SIM?", answer: "Only if your home SIM uses data or makes calls while roaming. Turn off data roaming for your home SIM and set the US eSIM as your mobile data line." },
      { question: "Can I use the US eSIM on the plane's Wi-Fi?", answer: "Inflight Wi-Fi is separate from your eSIM. You can use apps like WhatsApp over inflight Wi-Fi, and the US eSIM's mobile network connects after landing." },
      { question: "What if I change my travel date?", answer: "Message support. If your eSIM hasn't been activated yet, our 24-hour refund policy may apply; see the refund policy for details." },
    ],
    related: [
      { label: "USA eSIM for Indians", href: "/usa-esim-for-indians" },
      { label: "Activate eSIM on iPhone", href: "/kb/activate-esim-iphone" },
      { label: "Activate eSIM on Android", href: "/kb/activate-esim-android" },
      { label: "No signal after activation", href: "/kb/no-signal-after-activation" },
    ],
    updated: UPDATED,
  },

  "simkuu-vs-airalo-holafly": {
    slug: "simkuu-vs-airalo-holafly",
    metaTitle: "Airalo vs Holafly vs Simkuu for USA — Which Has a US Number?",
    metaDescription:
      "Compare Simkuu, Airalo and Holafly for the USA: phone number, calls and texts, data, plan length and who each is best for. Updated December 2026.",
    eyebrow: "Comparison",
    h1: "Airalo vs Holafly vs Simkuu for the USA",
    intro:
      "Airalo and Holafly are popular travel eSIMs for short trips in many countries. Simkuu is built for people who need a real US phone number in America for weeks, months or years. Here's how they differ so you can pick the right one.",
    quickAnswer: [
      "Short trip and you only need data? A travel eSIM like Airalo or Holafly can be a good fit.",
      "Need a US number for OTP codes, banking, rent or work? Simkuu gives a real US mobile number with unlimited US calls and texts.",
      "Many travel eSIMs are data-only or include limited calling; check each plan's details before you buy.",
      "Simkuu plans are monthly, on T-Mobile, Verizon, AT&T or an MVNO network.",
      "Information about other providers last checked December 2026.",
    ],
    body: [
      { type: "h2", text: "The key difference: a phone number" },
      { type: "p", text: "Travel eSIMs are mainly designed to give you mobile data while abroad. Holafly says its eSIMs are data plans and that calls are only included for some destinations. Airalo offers USA packages that you can filter by data, calls and texts, so some include calling and others are data only. Details change, so always read the specific package." },
      { type: "p", text: "Simkuu is different by design: every plan comes with a real US mobile number on a US carrier network and unlimited calls and texts inside the USA. That makes it suited to people who are settling in, studying or working in America and need a number that US banks, landlords and apps accept." },
      { type: "h2", text: "Side-by-side" },
      { type: "ul", items: [
        "US phone number: Simkuu, included on every plan. Airalo and Holafly vary by package; many USA packages are data-only.",
        "Calls and texts in the USA: Simkuu, unlimited. Others vary by package.",
        "Plan length: Simkuu, monthly and renewable. Travel eSIMs are usually fixed-day packages.",
        "Networks: Simkuu lets you choose T-Mobile, Verizon, AT&T or an MVNO. Travel eSIMs usually assign a partner network.",
        "Best for: Simkuu for living, studying or working in the USA. Travel eSIMs for short multi-country trips.",
      ] },
      { type: "h2", text: "When a travel eSIM is the better choice" },
      { type: "p", text: "If you're visiting for a week, only need maps and messaging, and don't need to receive SMS codes from US services, a travel eSIM can be simpler. Many also cover several countries in one package, which helps on multi-country trips." },
      { type: "h2", text: "Best Airalo alternative with a phone number" },
      { type: "p", text: "If you like the convenience of a travel eSIM but need a US phone number that can receive calls and SMS codes, Simkuu is an Airalo and Holafly alternative built for that. You still buy online and scan a QR code, but you get a carrier number and unlimited US talk and text." },
      { type: "h2", text: "When Simkuu is the better choice" },
      { type: "ul", items: [
        "You need a US number for bank, university, job or rental applications.",
        "You want to receive SMS verification codes from US services.",
        "You'll be in the USA for a month or longer.",
        "You want to choose the network that's strongest where you live.",
      ] },
      { type: "p", text: "Every Simkuu eSIM is live in 5 minutes or it's free, with human support on WhatsApp." },
    ],
    faqs: [
      { question: "Does Airalo give you a US phone number?", answer: "Some Airalo USA packages include calls and texts, while others are data-only. Check the specific package on Airalo's site before you buy." },
      { question: "Does Holafly include calls in the USA?", answer: "Holafly describes its eSIMs as data plans, with calls available only for some destinations. Check Holafly's site for the current USA offer." },
      { question: "Which is cheaper for a month in the USA?", answer: "It depends on how much data you need and whether you need a number. Compare the current Simkuu prices on this page with the providers' own sites for the same period and data." },
      { question: "Can I use both?", answer: "Yes. Phones with eSIM can store several profiles. Some people use a travel eSIM for other countries and Simkuu for the USA." },
    ],
    sources: [
      { label: "Holafly: Can I make calls with my eSIM?", url: "https://esim.holafly.com/faq/esim-calls/" },
      { label: "Airalo: United States eSIM", url: "https://www.airalo.com/united-states-esim" },
    ],
    related: [
      { label: "Get a real US phone number", href: "/us-phone-number-esim" },
      { label: "USA eSIM for Indians", href: "/usa-esim-for-indians" },
      { label: "Best eSIM for USA", href: "/best-esim-for-usa" },
      { label: "Compare Simkuu plans", href: "/plans" },
      { label: "What is an eSIM?", href: "/kb/what-is-esim" },
    ],
    updated: UPDATED,
  },
  "best-esim-for-usa": {
    slug: "best-esim-for-usa",
    metaTitle: "Best eSIM for USA (2026) — With a Real US Phone Number",
    metaDescription:
      "How to choose the best eSIM for the USA: real US number vs data-only, T-Mobile vs Verizon vs AT&T coverage, unlimited talk and text, and price. Live in 5 minutes or it's free.",
    eyebrow: "Buyer's guide",
    h1: "Best eSIM for the USA: how to choose",
    intro:
      "The best eSIM for the USA depends on one question first: do you need a US phone number, or only data? This guide explains the difference, compares the networks and shows current prices so you can pick in a few minutes.",
    quickAnswer: [
      "Staying a month or longer, or need OTP codes? Choose an eSIM with a real US number, not a data-only travel eSIM.",
      "Pick the network with the best signal where you'll live: T-Mobile in most cities, Verizon for broad and rural coverage, AT&T for nationwide 5G.",
      "Every Simkuu plan includes a real US number with unlimited US talk and text, no contract and no SSN.",
      "Mostly on Wi-Fi? A small data plan is the lowest-cost way to keep a US number.",
      "Live in 5 minutes or it's free, with 24/7 human support on WhatsApp.",
    ],
    body: [
      { type: "h2", text: "US number eSIM vs data-only travel eSIM" },
      { type: "p", text: "Travel eSIMs from global brands are often data-only. They work for maps and apps on a short trip, but you can't receive SMS codes from US banks, apps and employers, and you can't give anyone a US number to call. If you are moving to the USA, studying, working or staying more than a few weeks, an eSIM with a real carrier number is the better choice." },
      { type: "h2", text: "Best eSIM for USA by network" },
      { type: "ul", items: [
        "T-Mobile eSIM: strong 5G in cities and suburbs, a popular all-round choice.",
        "Verizon eSIM: known for wide coverage, including many smaller towns and rural areas.",
        "AT&T eSIM: large nationwide network with an unlimited data option.",
        "MVNO eSIM (Mint Mobile and similar, on T-Mobile's network): the same towers at a lower price, ideal if you're often on Wi-Fi.",
      ] },
      { type: "h2", text: "Prepaid eSIM USA: what to compare" },
      { type: "ul", items: [
        "A real, non-VoIP US number that can receive OTP codes.",
        "Unlimited talk and text inside the USA.",
        "Enough data: 10 to 30 GB suits most people; pick unlimited for streaming or hotspot.",
        "No contract, no credit check and no SSN.",
        "Fast activation and real human support if something goes wrong.",
      ] },
      { type: "h2", text: "Best eSIM for USA travel from India" },
      { type: "p", text: "Indians travelling to or moving to the USA usually want a US number for OTPs and WhatsApp while keeping the Indian SIM for bank messages. Buy and install the eSIM in India on Wi-Fi, and it connects when you land. Our guide for Indians covers the full setup." },
    ],
    faqs: [
      { question: "What is the best eSIM for the USA?", answer: "For stays longer than a short trip, the best eSIM for the USA is one with a real US number on a major network, unlimited US talk and text, and no contract. Pick T-Mobile, Verizon or AT&T based on coverage where you'll be." },
      { question: "Is a travel eSIM enough for the USA?", answer: "For a short holiday where you only need maps and apps, a data-only travel eSIM can be enough. If you need to receive SMS codes or give people a US number, choose an eSIM with a real US number." },
      { question: "Which US network has the best coverage?", answer: "Coverage varies by area. Verizon is known for broad rural coverage, T-Mobile for 5G in cities, and AT&T for nationwide 5G. Check our coverage page for the places you'll be." },
      { question: "Do I need an SSN to buy a USA eSIM?", answer: "No. Simkuu doesn't ask for an SSN or credit check. You buy online with an email address and a payment method." },
    ],
    related: [
      { label: "Cheapest USA eSIM", href: "/cheapest-esim-usa" },
      { label: "Simkuu vs Airalo & Holafly", href: "/simkuu-vs-airalo-holafly" },
      { label: "USA SIM card for Indians", href: "/usa-esim-for-indians" },
      { label: "Check network coverage", href: "/coverage" },
    ],
    updated: UPDATED,
  },
  "cheapest-esim-usa": {
    slug: "cheapest-esim-usa",
    metaTitle: "Cheapest eSIM for USA — Low-Cost Plans With a US Number",
    metaDescription:
      "Find the cheapest USA eSIM that still includes a real US number and unlimited talk and text. Live prices, no contract, no activation fee. Live in 5 minutes or it's free.",
    eyebrow: "Save money",
    h1: "Cheapest eSIM for the USA with a real US number",
    intro:
      "The cheapest eSIM for the USA is the one that covers what you actually use. If you're on Wi-Fi most of the day, a small plan keeps a real US number active for calls, texts and OTP codes at the lowest monthly price.",
    quickAnswer: [
      "The lowest-cost Simkuu plans are the smaller data plans, shown first in the price table below with their current stock.",
      "Every plan, even the cheapest, includes a real US number with unlimited US talk and text.",
      "No activation fee, no contract and no hidden charges.",
      "Mostly on Wi-Fi at home, campus or work? A small data plan is enough.",
    ],
    body: [
      { type: "h2", text: "Cheap prepaid eSIM USA: how to pay less" },
      { type: "ul", items: [
        "Compare networks at the same data size: prices differ by carrier.",
        "Buy only the data you need. Many people use 5 to 15 GB a month with Wi-Fi at home.",
        "Use Wi-Fi calling where your plan supports it, so weak indoor signal doesn't push you to a bigger plan.",
        "Avoid roaming on your home SIM in the USA: it usually costs far more than a local eSIM.",
      ] },
      { type: "h2", text: "Cheap eSIM vs free virtual numbers" },
      { type: "p", text: "Free and low-cost virtual (VoIP) numbers are often rejected by banks, payment apps and sign-up forms that send OTP codes. A cheap eSIM with a real carrier number costs a little more but works where virtual numbers fail." },
      { type: "h2", text: "When to pay more" },
      { type: "p", text: "Pick a bigger or unlimited data plan if you stream video, use your phone as a hotspot, or travel outside cities where you can't rely on Wi-Fi. Compare all plans on the pricing page." },
    ],
    faqs: [
      { question: "What is the cheapest eSIM for the USA?", answer: "On Simkuu, the cheapest plans are the smaller data plans. The table on this page lists every current plan with its monthly price and stock, lowest price first." },
      { question: "Does the cheapest plan include a US number?", answer: "Yes. Every Simkuu plan includes a real US mobile number with unlimited calls and texts inside the USA." },
      { question: "Are there activation fees?", answer: "No. There is no activation fee and no contract. You pay the monthly price shown at checkout." },
      { question: "Can I upgrade later?", answer: "Yes. Plans are month to month, so you can move to a bigger plan when you need more data." },
    ],
    related: [
      { label: "All USA eSIM prices", href: "/pricing" },
      { label: "Best eSIM for USA", href: "/best-esim-for-usa" },
      { label: "Mint Mobile and MVNO eSIM", href: "/t-mobile-mvno" },
      { label: "How to choose your plan", href: "/kb/choosing-your-plan" },
    ],
    updated: UPDATED,
  },
  "us-number-for-whatsapp": {
    slug: "us-number-for-whatsapp",
    metaTitle: "US Number for WhatsApp — Real, Non-VoIP Number via eSIM",
    metaDescription:
      "Get a real US mobile number for WhatsApp, Telegram and Signal with a USA eSIM. Receives the SMS verification code, keeps your home number. Live in 5 minutes or it's free.",
    eyebrow: "WhatsApp, Telegram, Signal",
    h1: "Get a US number for WhatsApp",
    intro:
      "WhatsApp verifies your number with an SMS or call, and many virtual numbers can't receive that code. A Simkuu USA eSIM gives you a real US carrier number that can, on your current phone.",
    quickAnswer: [
      "Buy a Simkuu eSIM and install it by scanning the QR code.",
      "In WhatsApp, register or change your number to the new +1 number and enter the code you receive by SMS.",
      "It's a real mobile number on a US network, not a VoIP number.",
      "Keep your home SIM in the phone for bank SMS, or keep WhatsApp on your home number and use the US number for other apps.",
    ],
    body: [
      { type: "h2", text: "How to register WhatsApp with a US number" },
      { type: "ol", items: [
        "Install and activate your Simkuu eSIM.",
        "New WhatsApp account: open WhatsApp, enter your +1 US number and wait for the SMS code.",
        "Existing account: open WhatsApp → Settings → Account → Change number, then follow the steps. Your chats move with you.",
        "If the SMS doesn't arrive, choose Call me to get the code by phone.",
      ] },
      { type: "h2", text: "Why virtual numbers often fail" },
      { type: "p", text: "WhatsApp and many other apps block or limit internet-based (VoIP) numbers. A carrier number on T-Mobile, Verizon, AT&T or an MVNO is treated like any normal US phone, so the verification code reaches you." },
      { type: "h2", text: "Using WhatsApp with your US number outside the USA" },
      { type: "p", text: "Once WhatsApp is registered, it runs over Wi-Fi or any data connection, so you can keep using your US WhatsApp number while travelling. Receiving SMS codes later depends on the network you are connected to, and the line is designed for use in the USA." },
      { type: "h2", text: "Also works for Telegram, Signal and other apps" },
      { type: "p", text: "The same number can verify Telegram, Signal, Google Voice alternatives, banking and delivery apps, and other services that send SMS codes in the USA." },
    ],
    faqs: [
      { question: "Can I use a US number for WhatsApp from India?", answer: "Yes. Install the eSIM on Wi-Fi, then register WhatsApp with your +1 number. Make sure you can receive the SMS code: the line connects to the US network once you are in the USA. Many customers set it up on arrival." },
      { question: "Is it a virtual number?", answer: "No. It's a real US mobile number from a US carrier, the same kind of number you'd get in a US phone store." },
      { question: "Will I lose my WhatsApp chats if I change number?", answer: "No. WhatsApp's Change number feature moves your account, chats and groups to the new number." },
      { question: "Can I use WhatsApp Business with it?", answer: "Yes. WhatsApp Business verifies a number the same way, so a Simkuu US number can be used." },
    ],
    related: [
      { label: "Get a real US phone number", href: "/us-phone-number-esim" },
      { label: "How to get a US number from India", href: "/blog/how-to-get-a-us-phone-number-from-india" },
      { label: "USA SIM card for Indians", href: "/usa-esim-for-indians" },
      { label: "Using RCS chat", href: "/kb/rcs-messaging" },
    ],
    updated: UPDATED,
  },
  "esim-for-h1b": {
    slug: "esim-for-h1b",
    metaTitle: "USA eSIM for H-1B Visa Holders — US Number Before You Land",
    metaDescription:
      "H-1B and L-1 workers: get a real US phone number on an eSIM before you fly. Unlimited US talk and text, no SSN or credit check, live in 5 minutes or it's free.",
    eyebrow: "For H-1B and L-1 workers",
    h1: "USA eSIM for H-1B visa holders",
    intro:
      "Your employer, payroll, bank, landlord and SSN appointment will all ask for a US phone number in your first week. Set up a Simkuu eSIM before you fly and give them a working number on day one.",
    quickAnswer: [
      "Buy online before you travel. No SSN, credit check or US address needed.",
      "Install the eSIM at home on Wi-Fi. It connects to the US network when you land.",
      "Get a real US number with unlimited US talk and text, and choose an area code near your new office on request.",
      "Keep your home SIM in the phone for bank OTPs.",
    ],
    body: [
      { type: "h2", text: "Day-one checklist for H-1B arrivals" },
      { type: "ol", items: [
        "US phone number: set up your eSIM before you fly.",
        "Share the number with your employer's HR and immigration contact.",
        "Use it for your US bank account, which usually sends SMS codes.",
        "Book your SSN appointment and give the number on the form.",
        "Sign up for ride-hailing, food delivery and payment apps that need a US number.",
      ] },
      { type: "h2", text: "Choosing a plan for work" },
      { type: "p", text: "If you commute or travel for client work, pick a network with strong coverage in your city and a 15 GB or larger plan. If you have Wi-Fi at home and the office, a smaller plan is enough. Our network pages compare T-Mobile, Verizon and AT&T." },
      { type: "h2", text: "Family members on H-4" },
      { type: "p", text: "Each family member can have their own Simkuu eSIM and US number on their own phone, so a spouse on an H-4 visa can receive calls and OTP codes too." },
    ],
    faqs: [
      { question: "Can I get a US number before my H-1B travel?", answer: "Yes. Buy and install the eSIM before you fly. Your US number is assigned at activation, and the line connects to the US network when you arrive." },
      { question: "Do I need an SSN?", answer: "No. Simkuu doesn't ask for an SSN or credit check. You buy online with an email address and a payment method." },
      { question: "Can I choose an area code near my office?", answer: "On request. Tell us the area code you'd like in your order notes or on WhatsApp and we'll try to match it based on availability." },
      { question: "Can I keep the same number long term?", answer: "Your number stays active while you keep renewing your plan each month. Ask our support team on WhatsApp if you plan to keep it for a long time." },
    ],
    related: [
      { label: "USA SIM card for Indians", href: "/usa-esim-for-indians" },
      { label: "Set up before you fly", href: "/usa-esim-before-you-fly" },
      { label: "Get a real US phone number", href: "/us-phone-number-esim" },
      { label: "Best eSIM for USA", href: "/best-esim-for-usa" },
    ],
    updated: UPDATED,
  },
};

export const LANDING_SLUGS = Object.keys(LANDING_PAGES);
