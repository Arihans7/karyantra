import type { Locale } from "./i18n";
import { SERVICES_MR } from "./services.mr";

export interface Service {
  slug: string;
  name: string;
  /** One line for the carousel card. */
  card: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  signs: string[];
  includes: { title: string; text: string }[];
  faq: { q: string; a: string }[];
  project?: string;
  tone: "rani" | "marigold" | "steel" | "white" | "plum";
}

export const SERVICES: Service[] = [
  {
    slug: "website-development",
    name: "Business websites",
    card: "A fast site that explains what you do and brings in enquiries.",
    title: "Business website development in India",
    description:
      "Fast, search-friendly business websites designed and built in India. Clear pages, mobile-first layouts, enquiry forms and search setup included from the start.",
    h1: "Business websites that bring in enquiries",
    intro:
      "Most customers will see your website before they speak to you, and most of them will see it on a phone. We design and build sites that load quickly, say plainly what you do and make it easy to get in touch.",
    signs: [
      "People ask you questions your website should answer",
      "Your site is slow or hard to use on a phone",
      "You can't find your own business on Google",
      "You only have a social media page",
    ],
    includes: [
      { title: "Design made for your business", text: "We start from your customers and your work, not from a ready-made theme." },
      { title: "Pages built for search", text: "Clean page titles, descriptions, structured data and a sitemap, so Google can read every page." },
      { title: "Speed", text: "Images, fonts and code are kept light, because slow pages lose visitors on mobile data." },
      { title: "Enquiries that reach you", text: "Call, WhatsApp, email or a form, whichever your customers already use." },
    ],
    faq: [
      { q: "Will my website come first on Google?", a: "Nobody can honestly promise that. We build the site so Google can read and rank it, and we help you set up Search Console and a Google Business Profile. Ranking then grows with useful content, reviews and time." },
      { q: "Can I update the content myself?", a: "Yes, if you want to. Tell us which parts change often and we will make those editable." },
      { q: "Do you redesign existing sites?", a: "Yes. We keep the pages and addresses that already bring visitors, so you don't lose the ranking you have." },
    ],
    project: "nilaya-hospital",
    tone: "rani",
  },
  {
    slug: "web-app-development",
    name: "Web applications",
    card: "Software shaped around how your team works, in any browser.",
    title: "Custom web application development",
    description:
      "Custom web application development for businesses that have outgrown spreadsheets. Logins, roles, forms, records and reports in one system that runs in any browser.",
    h1: "Web applications built around your work",
    intro:
      "When a spreadsheet has six tabs and only one person understands it, you need an application. We build web apps that hold your records, guide your staff through each step and work on the computers and phones you already have.",
    signs: [
      "The same details are typed into two or three places",
      "Files are named final, final2 and final-new",
      "Only one person knows how the system works",
      "Ready-made software does half of what you need",
    ],
    includes: [
      { title: "Logins and roles", text: "Customers, staff and owners each see only what they should." },
      { title: "Forms and records", text: "Everything your team enters is checked, saved and easy to find again." },
      { title: "Secure by design", text: "Access rules are enforced on the server, not just hidden on the screen." },
      { title: "Room to grow", text: "We build in parts, so new features can be added without starting over." },
    ],
    faq: [
      { q: "Do we need to install anything?", a: "No. A web app opens in the browser. We can also make it installable on phones, so it has its own icon and opens like an app." },
      { q: "Can you move our existing data in?", a: "Usually, yes. If it is in Excel, Google Sheets or an older system that can export, we can plan the import as part of the project." },
      { q: "Can we start small?", a: "Yes, and we recommend it. We pick the one task that costs you the most time, build that first and add to it." },
    ],
    project: "seva-point",
    tone: "steel",
  },
  {
    slug: "business-process-automation",
    name: "Workflow automation",
    card: "Repeat steps that run themselves, checked and on time.",
    title: "Business process automation services in India",
    description:
      "Business process automation for Indian businesses. We find the repeat steps in your day and build software that does them: data entry, scheduling, reminders and reports.",
    h1: "Automation for the work you repeat every day",
    intro:
      "Look at any working day and you will find steps nobody needs to do by hand: copying entries, checking for clashes, sending the same reminder, making the same report. We build software that does those steps, and asks a person only when a decision is needed.",
    signs: [
      "Someone spends each morning copying data",
      "Reports are made by hand every week",
      "Work stops when one person is on leave",
      "Small mistakes keep coming back",
    ],
    includes: [
      { title: "A map of the process", text: "We sit with you, list each step and mark which ones a machine can take." },
      { title: "Rules you agree to", text: "You decide what happens automatically and what waits for approval." },
      { title: "Connections between tools", text: "Your website, sheets, email and database pass information along without retyping." },
      { title: "A record of what ran", text: "You can see what the automation did and when, and get told if something fails." },
    ],
    faq: [
      { q: "What can be automated?", a: "Good candidates are steps that repeat often and follow clear rules: data entry, reminders, scheduling, document checks, invoices and reports. If a step needs judgement, we leave it with a person." },
      { q: "Will it replace our staff?", a: "That isn't the aim. It takes the copying and checking off their desk so they can spend time on customers." },
      { q: "Do we have to change our tools?", a: "Often not. We first look at connecting what you already use." },
    ],
    project: "examflow",
    tone: "marigold",
  },
  {
    slug: "online-booking-systems",
    name: "Booking systems",
    card: "Customers pick a time themselves. Your desk stops chasing.",
    title: "Online appointment booking systems",
    description:
      "Online appointment booking systems for clinics, hospitals, salons and service businesses. Customers choose a service, person and time on their phone in a few steps.",
    h1: "Appointment booking that runs without phone calls",
    intro:
      "Every booking made by phone takes two people's time, and only works while the desk is open. An online booking system lets customers choose a service, a person and a time whenever it suits them, and gives your staff one clear list for the day.",
    signs: [
      "The phone rings all day for appointments",
      "Two people get the same slot",
      "Bookings are lost after closing time",
      "Staff write appointments in a diary",
    ],
    includes: [
      { title: "Short booking steps", text: "Three or four clear screens that work with one thumb." },
      { title: "Your own rules", text: "Working hours, holidays, slot lengths and who does what." },
      { title: "A daily list for staff", text: "Today's appointments in one place, with changes shown straight away." },
      { title: "Fits your website", text: "Booking sits inside your site and matches it, or runs on its own page." },
    ],
    faq: [
      { q: "Is this only for hospitals and clinics?", a: "No. It suits any business that works by appointment, such as salons, coaching classes, repair services and consultants." },
      { q: "Can customers still call us?", a: "Of course. Staff can add phone bookings to the same list, so everything stays in one place." },
      { q: "Can we take payment while booking?", a: "Yes, a payment gateway can be added. You will need an account with a provider, and we help connect it." },
    ],
    project: "nilaya-hospital",
    tone: "white",
  },
  {
    slug: "admin-dashboards",
    name: "Dashboards and portals",
    card: "One screen for your team, and a login for your customers.",
    title: "Admin dashboards and customer portals",
    description:
      "Admin dashboards and customer portals that put requests, documents and status in one place. Staff see what needs doing and customers check progress themselves.",
    h1: "Dashboards for your team, portals for your customers",
    intro:
      "A dashboard shows your staff what needs attention now. A portal lets customers see the same work from their side, so they stop calling to ask. We build both on one set of records, so the two never disagree.",
    signs: [
      "Customers call to ask about progress",
      "You ask staff for updates, one by one",
      "Requests get lost in chat groups",
      "Overdue work is noticed too late",
    ],
    includes: [
      { title: "Work queues", text: "New, in progress, waiting and overdue, with the right person on each." },
      { title: "Customer accounts", text: "Customers upload documents, answer questions and follow each request." },
      { title: "Staff permissions", text: "You choose who can view, edit, approve or remove." },
      { title: "History", text: "Every change is kept, so you can see who did what." },
    ],
    faq: [
      { q: "Can it connect to our current website?", a: "Yes. The portal can sit behind a login button on your existing site." },
      { q: "Is customer data safe?", a: "We limit access by role, enforce the rules on the server and collect only what the work needs. We will explain how your data is stored before you go live." },
      { q: "Will it work on phones?", a: "Yes. Staff and customers can both use it from a phone browser." },
    ],
    project: "seva-point",
    tone: "plum",
  },
  {
    slug: "whatsapp-automation",
    name: "WhatsApp and email",
    card: "Confirmations and reminders that go out on their own.",
    title: "WhatsApp and email automation for business",
    description:
      "WhatsApp and email automation for Indian businesses. Send confirmations, reminders and status updates automatically, and route new enquiries to the right person.",
    h1: "WhatsApp and email messages that send themselves",
    intro:
      "Your customers already use WhatsApp. We connect it, along with email, to your website or system, so the message goes out when something happens: a booking is made, a document is missing or a job is finished.",
    signs: [
      "Staff type the same message all day",
      "Customers forget their appointments",
      "New enquiries wait hours for a reply",
      "Nobody knows who answered whom",
    ],
    includes: [
      { title: "Automatic updates", text: "Confirmations, reminders and status messages tied to real events in your system." },
      { title: "First replies", text: "New enquiries get an answer straight away, then go to a person." },
      { title: "The official route", text: "We use WhatsApp's business platform, with approved message templates and customer consent." },
      { title: "Email too", text: "Longer messages, documents and receipts go by email from your own address." },
    ],
    faq: [
      { q: "Does WhatsApp charge for this?", a: "WhatsApp has its own charges for some business messages, separate from our work. We go through the likely monthly cost with you before you decide." },
      { q: "Can I use my current number?", a: "Often, yes, but there are conditions about how the number is already being used. We check this first." },
      { q: "Can a person take over the chat?", a: "Yes. Automation handles the routine part and your staff can step in." },
    ],
    tone: "rani",
  },
  {
    slug: "ai-assistants",
    name: "AI assistants",
    card: "Answers customers from your own information, day and night.",
    title: "AI assistants and chatbots for business",
    description:
      "AI assistants for business websites and teams. They answer common questions from your own information, sort requests and hand over to a person when they should.",
    h1: "AI assistants that know your business",
    intro:
      "An AI assistant is useful when it answers from your information and knows when to stop. We build assistants that reply to common questions, read and sort incoming requests, and pass anything unusual to your team.",
    signs: [
      "The same ten questions come in every day",
      "Customers write in at night and wait",
      "Staff read long messages to find one detail",
      "Your information is spread across many files",
    ],
    includes: [
      { title: "Your own knowledge", text: "The assistant answers from your services, prices and policies, not from guesswork." },
      { title: "Clear limits", text: "You decide what it may answer and what it must pass to a person." },
      { title: "A clean handover", text: "Your staff get the conversation so far, so the customer never starts again." },
      { title: "Checked before launch", text: "We test it with real questions from your customers and fix the weak answers." },
    ],
    faq: [
      { q: "Can AI give wrong answers?", a: "It can. We reduce the risk by limiting it to your information, testing it with real questions and handing over to a person when it isn't sure." },
      { q: "Which languages can it use?", a: "Current AI models handle English, Hindi and Marathi. We test the languages your customers use before launch." },
      { q: "Do I need one?", a: "Not always. If a clear page or a short form would solve the problem, we will tell you, because it costs less." },
    ],
    tone: "steel",
  },
];

export const getServices = (locale: Locale): Service[] =>
  locale === "en" ? SERVICES : SERVICES.map((s) => ({ ...s, ...SERVICES_MR[s.slug] }));

export const getService = (locale: Locale, slug: string) => getServices(locale).find((s) => s.slug === slug);
