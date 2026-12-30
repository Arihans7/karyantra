import type { Locale } from "./i18n";
import { PROJECTS_MR } from "./work.mr";

export interface Project {
  slug: string;
  name: string;
  kind: string;
  title: string;
  description: string;
  summary: string;
  live: string;
  plate: string;
  hero: string;
  heroH: number;
  heroAlt: string;
  phone: string;
  phoneAlt: string;
  note?: string;
  problem: string[];
  built: { title: string; text: string }[];
  shots: { src: string; alt: string; caption: string }[];
  stack: string[];
  services: string[];
}

export const PROJECTS: Project[] = [
  {
    slug: "seva-point",
    name: "SevaPoint",
    kind: "Service centre platform",
    title: "SevaPoint: a service centre platform for online forms",
    description:
      "How we built SevaPoint, a website, customer portal and staff dashboard for a digital service centre in Amravati, with online applications and status tracking.",
    summary:
      "A website, customer portal and staff dashboard for a digital service centre in Amravati. People apply online, upload their documents once and follow every request to the end.",
    live: "https://seva-point.vercel.app",
    plate: "#1d5b8c",
    hero: "/work/sevapoint.webp",
    heroH: 4200,
    heroAlt: "SevaPoint home page with a search box for certificates and government services",
    phone: "/work/sevapoint-phone.webp",
    phoneAlt: "SevaPoint home page on a phone",
    problem: [
      "Customers of a neighbourhood service centre kept calling or visiting to ask the same things: which documents a form needs, what it costs, and where their application stands.",
      "Records lived in paper files and chat threads. Aadhaar and PAN copies were hard to keep organised, and harder to keep safe.",
    ],
    built: [
      { title: "A searchable service catalogue", text: "More than 150 services sorted by category, so customers can find what they need before they travel." },
      { title: "Online applications", text: "Staff build the form for each service. Customers fill it in, save drafts and get a reference number." },
      { title: "Status tracking", text: "Every request moves through five clear steps, with a notification at each one, so nobody has to call and ask." },
      { title: "Saved documents", text: "A customer uploads a document once and reuses it on later applications. Files are checked by their real type." },
      { title: "A staff desk", text: "Applications, walk-in customers, enquiries and overdue work in one dashboard, with a log of every admin view." },
      { title: "Works like an app", text: "Customers can install it on their phone, and it shows a proper page when the network drops." },
    ],
    shots: [
      { src: "/work/sevapoint-services.webp", alt: "SevaPoint services page with category filters", caption: "The service catalogue, with search and category filters" },
    ],
    stack: ["React", "Vite", "Firebase", "Three.js", "Vercel"],
    services: ["web-app-development", "admin-dashboards"],
  },
  {
    slug: "nilaya-hospital",
    name: "Nilaya Hospitals",
    kind: "Hospital website and booking",
    title: "Nilaya: a hospital website with appointment booking",
    description:
      "A complete hospital website demo by Karyantra, with a doctor directory, department pages and a three-step appointment booking flow that works on any phone.",
    summary:
      "A full website for a multispeciality hospital. Patients search doctors by name, speciality or condition, then book an appointment in three short steps.",
    live: "https://hospital-demo-beta-beige.vercel.app",
    plate: "#16464a",
    hero: "/work/nilaya.webp",
    heroH: 4600,
    heroAlt: "Nilaya Hospitals home page with emergency status and appointment booking",
    phone: "/work/nilaya-phone.webp",
    phoneAlt: "Nilaya Hospitals home page on a phone",
    note: "Nilaya is a demonstration project. The hospital, its doctors and its figures are fictional.",
    problem: [
      "Many hospital websites hide the two things patients come for: the right doctor and a way to book. People give up and call the front desk instead.",
      "We built Nilaya to show how a hospital site should work when it is planned around the patient, including someone on a phone in a hurry.",
    ],
    built: [
      { title: "Doctor directory", text: "Search by name, speciality or condition. Profiles show clinic days, languages and fees." },
      { title: "Three-step booking", text: "Department, doctor and time, then contact details. Each step is checked before the next one opens." },
      { title: "Emergency always in reach", text: "The emergency number and the booking link stay on every page." },
      { title: "Department pages", text: "Nine centres, each with its treatments and lead doctors." },
      { title: "Links that remember", text: "Open booking from a doctor's profile and that doctor is already chosen." },
      { title: "Ready for real data", text: "Content sits apart from the design, so a database or admin panel can replace it later." },
    ],
    shots: [
      { src: "/work/nilaya-doctors.webp", alt: "Doctor directory with search and department filter", caption: "The doctor directory" },
      { src: "/work/nilaya-booking.webp", alt: "Appointment booking form, first of three steps", caption: "The first step of booking" },
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "GSAP", "Vercel"],
    services: ["website-development", "online-booking-systems"],
  },
  {
    slug: "examflow",
    name: "ExamFlow",
    kind: "Exam management system",
    title: "ExamFlow: exam management with automatic seating plans",
    description:
      "ExamFlow is an exam management system by Karyantra that schedules papers, picks rooms, builds seating plans and gives each student their own timetable and seat.",
    summary:
      "Teachers schedule papers and the system works out rooms and seating. Students log in and see their own timetable, room and seat number.",
    live: "https://exam-management-system-psi.vercel.app",
    plate: "#2c5145",
    hero: "/work/examflow.webp",
    heroH: 900,
    heroAlt: "ExamFlow teacher dashboard listing upcoming exams and rooms to allocate",
    phone: "/work/examflow-phone.webp",
    phoneAlt: "ExamFlow student view with an admit card and seat number",
    note: "The screens here show sample data.",
    problem: [
      "Planning exams by hand means juggling a timetable, a list of rooms and a list of students, then checking that nobody is booked in two places.",
      "One late change to a paper can undo the whole seating plan, and students still need to find out where to sit.",
    ],
    built: [
      { title: "Automatic room choice", text: "Teachers can let the system pick the fewest rooms that fit everyone sitting the paper." },
      { title: "Seating plans", text: "Sections are mixed so classmates are not seated together. Plans can be viewed as a map or a list, and printed." },
      { title: "Clash checks", text: "The system catches a room or a student booked twice before the plan is saved." },
      { title: "Combined papers", text: "One exam can cover several sections, so shared papers are scheduled once." },
      { title: "Student admit card", text: "The next exam, room and seat number on one card that prints cleanly." },
      { title: "Separate access", text: "Students only see exams for their own year and section." },
    ],
    shots: [
      { src: "/work/examflow-rooms.webp", alt: "Exam rooms in ExamFlow with seat counts", caption: "Exam rooms and their seats, as a teacher sees them" },
      { src: "/work/examflow-student.webp", alt: "Student admit card with room and seat number", caption: "The student's admit card and timetable" },
    ],
    stack: ["React", "Node.js", "Express", "MongoDB", "Vercel"],
    services: ["business-process-automation", "web-app-development"],
  },
];

export const getProjects = (locale: Locale): Project[] =>
  locale === "en"
    ? PROJECTS
    : PROJECTS.map((p) => {
        const { shots, ...text } = PROJECTS_MR[p.slug];
        return { ...p, ...text, shots: p.shots.map((s, i) => ({ ...s, ...shots[i] })) };
      });

export const getProject = (locale: Locale, slug: string) => getProjects(locale).find((p) => p.slug === slug);
