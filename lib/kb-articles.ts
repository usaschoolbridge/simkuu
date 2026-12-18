import type { BlogBlock } from "@/lib/blog-posts";

export type KbArticle = {
  slug: string;
  title: string;
  category: "Getting Started" | "Activation" | "Troubleshooting" | "Billing" | "Device Compatibility";
  readTime: string;
  description: string;
  updated: string; // ISO date
  /** Numbered steps also emitted as HowTo schema when present. */
  steps?: string[];
  body: BlogBlock[];
  related?: string[];
};

const UPDATED = "2026-12-18";

export const KB_ARTICLES: KbArticle[] = [
  // ── Getting Started ────────────────────────────────────────────────────────
  {
    slug: "what-is-esim",
    title: "What is an eSIM and how does it work?",
    category: "Getting Started",
    readTime: "3 min",
    description: "An eSIM is a SIM card built into your phone. Learn how it works, how it differs from a physical SIM, and how a Simkuu USA eSIM gets you a real US number.",
    updated: UPDATED,
    body: [
      { type: "p", text: "An eSIM (embedded SIM) is a small chip soldered inside your phone that does the job of a plastic SIM card. Instead of inserting a card, you download a mobile plan onto the chip by scanning a QR code. Once it is installed, the eSIM gives your phone a phone number, calls, texts and mobile data, exactly like a physical SIM." },
      { type: "h2", text: "How an eSIM works" },
      { type: "ol", items: [
        "You buy a plan and receive an eSIM QR code by email.",
        "Your phone scans the QR code and downloads the plan profile from the carrier.",
        "The profile is stored on the eSIM chip and your phone connects to the network.",
      ] },
      { type: "h2", text: "eSIM vs physical SIM" },
      { type: "ul", items: [
        "No shipping or store visit: the plan arrives digitally.",
        "You can keep your home SIM and add a US eSIM, so you have two numbers on one phone.",
        "Most phones can store several eSIM profiles and switch between them in Settings.",
        "An eSIM cannot be lost or swapped out of a stolen phone.",
      ] },
      { type: "h2", text: "What you get with a Simkuu eSIM" },
      { type: "p", text: "Every Simkuu eSIM comes with a real US phone number on T-Mobile, Verizon, AT&T or an MVNO network, unlimited talk and text in the USA, and a data allowance that depends on the plan you choose. Your eSIM is live within 5 minutes of purchase, or it's free." },
    ],
    related: ["check-device-compatibility", "choosing-your-plan", "activate-esim-iphone"],
  },
  {
    slug: "check-device-compatibility",
    title: "How to check if your device supports eSIM",
    category: "Getting Started",
    readTime: "2 min",
    description: "Three quick ways to check whether your iPhone or Android phone supports eSIM and is carrier-unlocked before you buy a USA eSIM.",
    updated: UPDATED,
    steps: [
      "Dial *#06# on your phone. If you see an EID number, your phone has an eSIM chip.",
      "On iPhone, open Settings → Cellular (or Mobile Data) and look for Add eSIM or Add Cellular Plan.",
      "On Android, open Settings → Network & internet (or Connections) → SIMs and look for an option to add an eSIM.",
      "Check that your phone is carrier-unlocked: insert another carrier's SIM or ask your current carrier.",
    ],
    body: [
      { type: "p", text: "Before you buy, make sure your phone has an eSIM chip and is not locked to another carrier. Both checks take under a minute." },
      { type: "h2", text: "Check for an eSIM chip" },
      { type: "ol", items: [
        "Dial *#06# on your phone. If you see an EID number, your phone has an eSIM chip.",
        "On iPhone, open Settings → Cellular (or Mobile Data) and look for Add eSIM or Add Cellular Plan.",
        "On Android, open Settings → Network & internet (or Connections) → SIMs and look for an option to add an eSIM.",
      ] },
      { type: "h2", text: "Check that your phone is unlocked" },
      { type: "p", text: "A phone bought from a carrier on an installment plan is often locked to that carrier and will reject other eSIMs. On iPhone, go to Settings → General → About and look for Carrier Lock: it should say No SIM restrictions. On Android, try a SIM from another carrier, or ask your current carrier to unlock the phone." },
      { type: "h2", text: "Phones that usually support eSIM" },
      { type: "ul", items: [
        "iPhone XS, XS Max, XR and every newer iPhone, including iPhone SE (2nd generation and later).",
        "Google Pixel 3 and newer (some Pixel 3 models sold by certain carriers are excluded).",
        "Samsung Galaxy S20 and newer, Note20, Z Fold and Z Flip series.",
        "Many recent Motorola, OnePlus, Xiaomi and Oppo models. Some phones sold in mainland China, Hong Kong and Macau do not support eSIM.",
      ] },
    ],
    related: ["iphone-compatibility", "android-compatibility", "unlock-device-esim"],
  },
  {
    slug: "choosing-your-plan",
    title: "Choosing the right Simkuu plan for you",
    category: "Getting Started",
    readTime: "4 min",
    description: "How to pick between T-Mobile, Verizon, AT&T and MVNO eSIM plans, and how much data you actually need.",
    updated: UPDATED,
    body: [
      { type: "p", text: "Every Simkuu plan includes a real US number and unlimited talk and text in the USA. The two choices that matter are the network and the amount of data." },
      { type: "h2", text: "1. Pick a network" },
      { type: "ul", items: [
        "T-Mobile: strong 5G in most cities and suburbs. A good default for most people.",
        "Verizon: a long-standing reputation for reliable coverage, including in many rural areas.",
        "AT&T: solid nationwide coverage and good performance in dense urban areas.",
        "MVNO (for example Mint): runs on a major carrier's towers at a lower price. Data may be deprioritized when the network is busy.",
      ] },
      { type: "p", text: "Coverage varies by street, so check the coverage page for the places you will spend the most time." },
      { type: "h2", text: "2. Pick a data amount" },
      { type: "ul", items: [
        "1–5 GB: you mostly use Wi-Fi and need the number for calls, texts, WhatsApp and verification codes.",
        "10–30 GB: everyday maps, social media and music away from Wi-Fi.",
        "50 GB to unlimited: video streaming, hotspot for a laptop, or you have no home Wi-Fi.",
      ] },
      { type: "h2", text: "3. Check hotspot and 5G" },
      { type: "p", text: "Hotspot and 5G are listed on each plan card. If you plan to share your connection with a laptop, choose a plan that includes hotspot." },
    ],
    related: ["what-is-esim", "check-device-compatibility"],
  },
  {
    slug: "create-account",
    title: "Creating your Simkuu account",
    category: "Getting Started",
    readTime: "2 min",
    description: "How to create a Simkuu account, where your eSIM QR code is stored, and how to sign in again later.",
    updated: UPDATED,
    steps: [
      "Go to simkuu.com and choose a plan, or select Log In → Sign up.",
      "Enter your email address and create a password, or continue with a supported sign-in option.",
      "Confirm your email address from the message we send you.",
      "Complete checkout. Your eSIM QR code is emailed to you and saved in your dashboard.",
    ],
    body: [
      { type: "p", text: "Your Simkuu account stores your orders, your eSIM QR codes and your plan renewals in one place." },
      { type: "h2", text: "Create an account" },
      { type: "ol", items: [
        "Go to simkuu.com and choose a plan, or select Log In → Sign up.",
        "Enter your email address and create a password, or continue with a supported sign-in option.",
        "Confirm your email address from the message we send you.",
        "Complete checkout. Your eSIM QR code is emailed to you and saved in your dashboard.",
      ] },
      { type: "h2", text: "Tips" },
      { type: "ul", items: [
        "Use an email address you can open on a second device. You need to display the QR code on one screen and scan it with your phone.",
        "Your QR code can usually be installed only once. Do not delete the eSIM from your phone unless support asks you to.",
      ] },
    ],
    related: ["activate-esim-iphone", "activate-esim-android"],
  },

  // ── Activation ─────────────────────────────────────────────────────────────
  {
    slug: "activate-esim-iphone",
    title: "How to activate your eSIM on iPhone",
    category: "Activation",
    readTime: "3 min",
    description: "Step-by-step: install your Simkuu USA eSIM on an iPhone by scanning the QR code, label the line and set it for calls and data.",
    updated: UPDATED,
    steps: [
      "Connect your iPhone to Wi-Fi.",
      "Open Settings → Cellular (or Mobile Data) → Add eSIM (or Add Cellular Plan).",
      "Choose Use QR Code and scan the QR code from your Simkuu email on another screen.",
      "Tap Continue, then label the new line, for example US.",
      "Choose which line to use for calls, iMessage/FaceTime and Cellular Data.",
      "Wait for the line to show the carrier name and signal bars.",
    ],
    body: [
      { type: "p", text: "Installing a Simkuu eSIM on iPhone takes a few minutes. Have your QR code open on a laptop, tablet or second phone." },
      { type: "h2", text: "Steps" },
      { type: "ol", items: [
        "Connect your iPhone to Wi-Fi.",
        "Open Settings → Cellular (or Mobile Data) → Add eSIM (or Add Cellular Plan).",
        "Choose Use QR Code and scan the QR code from your Simkuu email on another screen.",
        "Tap Continue, then label the new line, for example US.",
        "Choose which line to use for calls, iMessage/FaceTime and Cellular Data.",
        "Wait for the line to show the carrier name and signal bars.",
      ] },
      { type: "h2", text: "If you only have one device" },
      { type: "p", text: "Choose Enter Details Manually instead of Use QR Code and type the SM-DP+ address and activation code shown in your Simkuu email or dashboard." },
      { type: "h2", text: "After installing" },
      { type: "ul", items: [
        "Turn on Data Roaming for the US line if you are outside the USA when you install.",
        "Restart the iPhone if the line shows No Service after 5 minutes.",
        "If you are still not connected within 5 minutes of purchase, contact support. Under our guarantee, your eSIM is free.",
      ] },
    ],
    related: ["dual-sim-setup", "qr-code-not-scanning", "no-signal-after-activation"],
  },
  {
    slug: "activate-esim-android",
    title: "How to activate your eSIM on Android",
    category: "Activation",
    readTime: "3 min",
    description: "Install your Simkuu USA eSIM on Google Pixel, Samsung Galaxy and other Android phones by scanning the QR code.",
    updated: UPDATED,
    steps: [
      "Connect your phone to Wi-Fi.",
      "Pixel: open Settings → Network & internet → SIMs → Add SIM → Download a SIM instead. Samsung: open Settings → Connections → SIM manager → Add eSIM.",
      "Choose to scan a QR code and scan the code from your Simkuu email.",
      "Confirm the download and wait for the eSIM to install.",
      "Turn the new SIM on and choose it for calls, SMS and mobile data as you prefer.",
    ],
    body: [
      { type: "p", text: "Menu names vary slightly between Android brands, but the steps are the same." },
      { type: "h2", text: "Steps" },
      { type: "ol", items: [
        "Connect your phone to Wi-Fi.",
        "Pixel: open Settings → Network & internet → SIMs → Add SIM → Download a SIM instead. Samsung: open Settings → Connections → SIM manager → Add eSIM.",
        "Choose to scan a QR code and scan the code from your Simkuu email.",
        "Confirm the download and wait for the eSIM to install.",
        "Turn the new SIM on and choose it for calls, SMS and mobile data as you prefer.",
      ] },
      { type: "h2", text: "No QR scanner option?" },
      { type: "p", text: "Look for Enter code manually or Need help? on the scan screen, then type the activation code from your Simkuu email." },
      { type: "h2", text: "After installing" },
      { type: "p", text: "If mobile data does not work, check the APN settings guide. Restart your phone if you see No service after 5 minutes." },
    ],
    related: ["apn-settings", "samsung-galaxy-esim", "data-not-working"],
  },
  {
    slug: "dual-sim-setup",
    title: "Setting up Dual SIM on your device",
    category: "Activation",
    readTime: "4 min",
    description: "Keep your home number and add a US eSIM: how to use two lines on one phone and choose which line handles calls, texts and data.",
    updated: UPDATED,
    body: [
      { type: "p", text: "Most eSIM phones support Dual SIM: your existing SIM (physical or eSIM) and your Simkuu US eSIM can both be active at the same time. This is how most customers keep their Indian or other home number for banking and family while using a US number in America." },
      { type: "h2", text: "On iPhone" },
      { type: "ol", items: [
        "Go to Settings → Cellular and label both lines, for example Home and US.",
        "Set Default Voice Line to the line you want for outgoing calls.",
        "Set Cellular Data to the US line while you are in the USA to avoid roaming charges on your home line.",
        "Leave Allow Cellular Data Switching off unless you want the phone to switch automatically.",
      ] },
      { type: "h2", text: "On Android" },
      { type: "ol", items: [
        "Go to Settings → SIM manager (Samsung) or Network & internet → SIMs (Pixel).",
        "Choose the preferred SIM for calls, messages and mobile data.",
      ] },
      { type: "h2", text: "Good to know" },
      { type: "ul", items: [
        "You can receive calls and texts on both numbers while data is on the US line.",
        "WhatsApp is tied to one number at a time per app install. Keep it on the number your contacts already know.",
        "Turn off data roaming on your home line to avoid charges from your home carrier.",
      ] },
    ],
    related: ["activate-esim-iphone", "activate-esim-android"],
  },
  {
    slug: "apn-settings",
    title: "Configuring APN settings manually",
    category: "Activation",
    readTime: "5 min",
    description: "If calls work but mobile data doesn't, set the APN for T-Mobile, Verizon, AT&T or Mint on iPhone and Android.",
    updated: UPDATED,
    body: [
      { type: "p", text: "The APN (Access Point Name) tells your phone how to connect to the carrier's data network. It is usually set automatically. If calls and texts work but mobile data does not, set it manually." },
      { type: "h2", text: "Common APN values" },
      { type: "ul", items: [
        "T-Mobile: fast.t-mobile.com",
        "Verizon: vzwinternet",
        "AT&T: nxtgenphone (older devices may use phone)",
        "Mint Mobile: Wholesale",
      ] },
      { type: "p", text: "If your Simkuu email lists a different APN, use the one in the email." },
      { type: "h2", text: "On iPhone" },
      { type: "p", text: "Go to Settings → Cellular → select the US line → Cellular Data Network, and type the APN in the Cellular Data APN field. Leave username and password blank." },
      { type: "h2", text: "On Android" },
      { type: "p", text: "Go to Settings → Network & internet (or Connections) → Mobile networks → Access Point Names, tap + (Add), enter a name and the APN, save it and select it." },
      { type: "p", text: "Restart your phone after changing the APN." },
    ],
    related: ["data-not-working", "no-signal-after-activation"],
  },

  // ── Troubleshooting ────────────────────────────────────────────────────────
  {
    slug: "qr-code-not-scanning",
    title: "eSIM QR code not scanning — what to do",
    category: "Troubleshooting",
    readTime: "3 min",
    description: "Fixes for an eSIM QR code that won't scan or shows an error: brightness, Wi-Fi, carrier lock and manual activation codes.",
    updated: UPDATED,
    body: [
      { type: "p", text: "Most QR scanning problems come from the screen showing the code, the network connection or a carrier lock." },
      { type: "h2", text: "Try these in order" },
      { type: "ol", items: [
        "Show the QR code on a second screen at full brightness. Don't scan a screenshot of the code on the same phone.",
        "Connect the phone to a stable Wi-Fi network.",
        "Scan from the Settings eSIM screen, not from the regular camera app.",
        "Restart the phone and try again.",
        "Enter the activation code manually using the details in your Simkuu email.",
      ] },
      { type: "h2", text: "Error messages" },
      { type: "ul", items: [
        "This code is no longer valid: the QR code was already used. Contact support and do not try again.",
        "Unable to complete cellular plan change / SIM not supported: the phone is probably carrier-locked. See How to unlock your device for eSIM.",
      ] },
      { type: "p", text: "Still stuck? Contact support with your order ID. If your eSIM isn't live within 5 minutes of purchase, it's free." },
    ],
    related: ["unlock-device-esim", "activate-esim-iphone", "activate-esim-android"],
  },
  {
    slug: "no-signal-after-activation",
    title: "No signal after eSIM activation",
    category: "Troubleshooting",
    readTime: "4 min",
    description: "Your Simkuu eSIM is installed but shows No Service or SOS only. Here's how to get it connected.",
    updated: UPDATED,
    body: [
      { type: "p", text: "If your new line shows No Service, SOS or no bars, work through these steps." },
      { type: "ol", items: [
        "Make sure the US line is turned on in your SIM settings.",
        "Toggle Airplane Mode on for 10 seconds, then off.",
        "Restart your phone.",
        "If you are outside the USA, turn on Data Roaming for the US line.",
        "Set network selection to Automatic.",
        "Check coverage on our coverage page. Indoors and in basements, signal can be weak.",
        "Update your phone's software (iOS or Android), which also updates carrier settings.",
      ] },
      { type: "p", text: "If none of these work, contact support with your order ID and phone model. We can check the line's status with the carrier." },
    ],
    related: ["esim-inactive", "apn-settings", "data-not-working"],
  },
  {
    slug: "esim-inactive",
    title: "eSIM showing as inactive or disabled",
    category: "Troubleshooting",
    readTime: "3 min",
    description: "What it means when your eSIM line shows as inactive, off or 'No longer active', and how to fix it.",
    updated: UPDATED,
    body: [
      { type: "p", text: "An eSIM can appear inactive because it is turned off on the phone, the plan has expired, or the carrier has not finished provisioning the line." },
      { type: "h2", text: "Check the phone" },
      { type: "ul", items: [
        "iPhone: Settings → Cellular → tap the US line → turn on Turn On This Line.",
        "Android: Settings → SIM manager → switch the eSIM on.",
      ] },
      { type: "h2", text: "Check your plan" },
      { type: "p", text: "Open your Simkuu dashboard and confirm the plan is active and not expired. If it expired, renew it. Service resumes on the same number." },
      { type: "h2", text: "Don't delete the eSIM" },
      { type: "p", text: "Deleting the eSIM profile usually means the QR code cannot be reused. Contact support before deleting anything." },
    ],
    related: ["no-signal-after-activation", "cancel-subscription"],
  },
  {
    slug: "data-not-working",
    title: "Data not working — troubleshooting guide",
    category: "Troubleshooting",
    readTime: "5 min",
    description: "Calls work but mobile data doesn't on your US eSIM? Check the data line, roaming, APN and data balance.",
    updated: UPDATED,
    body: [
      { type: "p", text: "If you can call and text but cannot browse, the cause is almost always a setting." },
      { type: "ol", items: [
        "Make sure Cellular Data / Mobile Data is set to the US line.",
        "Turn on Data Roaming for the US line if you are outside the USA.",
        "Check the APN: see Configuring APN settings manually.",
        "Turn off any VPN and try again.",
        "Check your data balance in your dashboard. Once a capped plan's data is used up, speeds stop or slow until renewal.",
        "Restart the phone.",
      ] },
      { type: "h2", text: "Slow data" },
      { type: "p", text: "MVNO plans can be deprioritized when a tower is busy, so speeds may drop at peak times. Moving to a full carrier plan (T-Mobile, Verizon or AT&T) avoids this." },
    ],
    related: ["apn-settings", "no-signal-after-activation"],
  },

  // ── Billing ────────────────────────────────────────────────────────────────
  {
    slug: "understanding-invoice",
    title: "Understanding your Simkuu invoice",
    category: "Billing",
    readTime: "2 min",
    description: "What each line on your Simkuu invoice or receipt means and where to download it.",
    updated: UPDATED,
    body: [
      { type: "p", text: "After every purchase or renewal you receive a receipt by email. You can also find every invoice in your dashboard under Orders." },
      { type: "h2", text: "What's on the invoice" },
      { type: "ul", items: [
        "Order ID: quote this when you contact support.",
        "Plan: the carrier, data amount and billing interval (monthly, quarterly or yearly).",
        "Amount: the price you paid. Simkuu does not charge activation fees.",
        "Payment method: card, PayPal, wallet or crypto.",
      ] },
      { type: "p", text: "Prices are shown in US dollars. If you pay in another currency, your bank or payment provider may apply its own exchange rate." },
    ],
    related: ["update-payment-method", "requesting-refund"],
  },
  {
    slug: "update-payment-method",
    title: "How to update your payment method",
    category: "Billing",
    readTime: "2 min",
    description: "Change the card or payment method used for your Simkuu plan renewals.",
    updated: UPDATED,
    steps: [
      "Sign in to simkuu.com and open your dashboard.",
      "Go to Billing (or Subscription).",
      "Choose Update payment method and enter the new details in the secure payment form.",
      "Save. Your next renewal uses the new method.",
    ],
    body: [
      { type: "ol", items: [
        "Sign in to simkuu.com and open your dashboard.",
        "Go to Billing (or Subscription).",
        "Choose Update payment method and enter the new details in the secure payment form.",
        "Save. Your next renewal uses the new method.",
      ] },
      { type: "p", text: "Card details are handled by our payment provider and are never stored on Simkuu's servers. Crypto payments are made per order and are not renewed automatically." },
    ],
    related: ["understanding-invoice", "cancel-subscription"],
  },
  {
    slug: "requesting-refund",
    title: "Requesting a refund",
    category: "Billing",
    readTime: "3 min",
    description: "When you can get a refund on a Simkuu eSIM and how to request one.",
    updated: UPDATED,
    body: [
      { type: "p", text: "This is a summary. The Refund Policy page is the full and binding version." },
      { type: "h2", text: "When you're eligible" },
      { type: "ul", items: [
        "Not yet activated: full refund within 24 hours of purchase.",
        "A technical error on our side stops your eSIM from activating: full refund or a free replacement, your choice.",
        "Your eSIM isn't live within 5 minutes of purchase: it's free under our activation guarantee.",
      ] },
      { type: "p", text: "Once an eSIM has been scanned and activated, the plan is considered used and is not refundable, except as above." },
      { type: "h2", text: "How to request" },
      { type: "p", text: "Email support@simkuu.com with the subject \"Refund Request — [Order ID]\" and say whether the eSIM was activated." },
    ],
    related: ["cancel-subscription", "understanding-invoice"],
  },
  {
    slug: "cancel-subscription",
    title: "Cancelling your subscription",
    category: "Billing",
    readTime: "2 min",
    description: "How to cancel a Simkuu plan, when cancellation takes effect and what happens to your US number.",
    updated: UPDATED,
    steps: [
      "Sign in and open your dashboard.",
      "Go to Subscription and choose Cancel plan.",
      "Confirm. You keep service until the end of the period you've paid for.",
    ],
    body: [
      { type: "p", text: "There are no contracts or cancellation fees. You can cancel at any time." },
      { type: "ol", items: [
        "Sign in and open your dashboard.",
        "Go to Subscription and choose Cancel plan.",
        "Confirm. You keep service until the end of the period you've paid for.",
      ] },
      { type: "h2", text: "What happens to your number" },
      { type: "p", text: "When the paid period ends, the line stops working. If you renew soon after, you can usually keep the same number. See the Cancellation Policy page for full details." },
    ],
    related: ["requesting-refund"],
  },

  // ── Device Compatibility ───────────────────────────────────────────────────
  {
    slug: "iphone-compatibility",
    title: "Compatible iPhone models for eSIM",
    category: "Device Compatibility",
    readTime: "3 min",
    description: "Every iPhone from the XS and XR onward supports eSIM. Here's the full list and the exceptions to watch for.",
    updated: UPDATED,
    body: [
      { type: "h2", text: "iPhones that support eSIM" },
      { type: "ul", items: [
        "iPhone XS, XS Max and XR",
        "iPhone 11, 11 Pro and 11 Pro Max",
        "iPhone SE (2nd and 3rd generation)",
        "iPhone 12, 13, 14, 15, 16 and 17 series, including mini, Plus, Pro, Pro Max and Air models",
      ] },
      { type: "p", text: "iPhone 14 and later models sold in the USA are eSIM-only. They have no physical SIM tray." },
      { type: "h2", text: "Exceptions" },
      { type: "ul", items: [
        "iPhones bought in mainland China generally use two physical SIMs instead of eSIM (except iPhone 13 mini, 12 mini, SE 2020 and XS).",
        "Carrier-locked iPhones only accept eSIMs from that carrier. Check Settings → General → About → Carrier Lock.",
      ] },
      { type: "p", text: "Keep iOS up to date. Newer versions fix eSIM bugs and update carrier settings." },
    ],
    related: ["activate-esim-iphone", "unlock-device-esim"],
  },
  {
    slug: "android-compatibility",
    title: "Compatible Android devices for eSIM",
    category: "Device Compatibility",
    readTime: "4 min",
    description: "Which Google Pixel, Samsung Galaxy, Motorola, OnePlus and other Android phones support eSIM.",
    updated: UPDATED,
    body: [
      { type: "p", text: "Android eSIM support depends on the model and sometimes on the region it was sold in. Dial *#06#: if you see an EID, your phone has an eSIM chip." },
      { type: "h2", text: "Common eSIM-capable Android phones" },
      { type: "ul", items: [
        "Google Pixel 3 and newer, including the a-series and Fold models.",
        "Samsung Galaxy S20 and newer, Note20, Z Fold and Z Flip series, and many recent A-series models.",
        "Motorola Razr models and several recent Edge and G models.",
        "OnePlus 11 and newer (varies by region).",
        "Selected Xiaomi, Oppo, Sony Xperia and Nothing models.",
      ] },
      { type: "h2", text: "Watch out for" },
      { type: "ul", items: [
        "Some models sold in India, China or other regions ship without eSIM even when the same model elsewhere has it.",
        "Carrier-locked phones will refuse other carriers' eSIMs.",
      ] },
    ],
    related: ["activate-esim-android", "samsung-galaxy-esim", "check-device-compatibility"],
  },
  {
    slug: "unlock-device-esim",
    title: "How to unlock your device for eSIM",
    category: "Device Compatibility",
    readTime: "5 min",
    description: "A carrier-locked phone won't accept a new eSIM. How to check whether your phone is locked and ask your carrier to unlock it.",
    updated: UPDATED,
    body: [
      { type: "p", text: "Carriers can lock phones sold on contract or installment plans so they only work with that carrier. A locked phone will reject a Simkuu eSIM from a different network." },
      { type: "h2", text: "Check if your phone is locked" },
      { type: "ul", items: [
        "iPhone: Settings → General → About → Carrier Lock. \"No SIM restrictions\" means it is unlocked.",
        "Android: insert a SIM from a different carrier. If it shows \"SIM not supported\" or asks for an unlock code, the phone is locked.",
      ] },
      { type: "h2", text: "Get it unlocked" },
      { type: "ol", items: [
        "Pay off any remaining device balance.",
        "Request an unlock from the carrier that sold the phone (online, in its app or by phone).",
        "Wait for confirmation, then restart the phone.",
      ] },
      { type: "p", text: "US carriers usually unlock eligible devices once they are paid off and have been active for a minimum period. Carriers in other countries have their own rules." },
    ],
    related: ["check-device-compatibility", "qr-code-not-scanning"],
  },
  {
    slug: "samsung-galaxy-esim",
    title: "eSIM support on Samsung Galaxy devices",
    category: "Device Compatibility",
    readTime: "3 min",
    description: "Which Samsung Galaxy phones support eSIM and how to add a Simkuu USA eSIM in SIM manager.",
    updated: UPDATED,
    steps: [
      "Open Settings → Connections → SIM manager.",
      "Tap Add eSIM, then Scan QR code from service provider.",
      "Scan the QR code from your Simkuu email and confirm.",
      "Turn on the new eSIM and set it as preferred for mobile data while in the USA.",
    ],
    body: [
      { type: "h2", text: "Supported Galaxy models" },
      { type: "ul", items: [
        "Galaxy S20 series and every newer S series (S21, S22, S23, S24, S25 and later).",
        "Galaxy Note20 and Note20 Ultra.",
        "Galaxy Z Fold and Z Flip series.",
        "Many newer A-series models. Check *#06# for an EID.",
      ] },
      { type: "p", text: "Some Galaxy models sold in certain regions have eSIM disabled. US, UK and EU models usually support it." },
      { type: "h2", text: "Add your Simkuu eSIM" },
      { type: "ol", items: [
        "Open Settings → Connections → SIM manager.",
        "Tap Add eSIM, then Scan QR code from service provider.",
        "Scan the QR code from your Simkuu email and confirm.",
        "Turn on the new eSIM and set it as preferred for mobile data while in the USA.",
      ] },
    ],
    related: ["activate-esim-android", "android-compatibility"],
  },
];

export const KB_CATEGORIES = [
  "Getting Started",
  "Activation",
  "Troubleshooting",
  "Billing",
  "Device Compatibility",
] as const;

export function getKbArticle(slug: string) {
  return KB_ARTICLES.find((a) => a.slug === slug);
}
