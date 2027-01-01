import type { Locale } from "./i18n";

export interface Industry {
  slug: string;
  project: string;
  services: string[];
  name: string;
  line: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  compare: { task: string; today: string; after: string }[];
  modules: { title: string; text: string }[];
  proof: string;
  faq: { q: string; a: string }[];
}

type Base = Pick<Industry, "slug" | "project" | "services">;
type Text = Omit<Industry, keyof Base>;

const BASE: Base[] = [
  { slug: "clinics-and-hospitals", project: "nilaya-hospital", services: ["online-booking-systems", "website-development", "whatsapp-automation"] },
  { slug: "schools-and-colleges", project: "examflow", services: ["web-app-development", "business-process-automation", "admin-dashboards"] },
  { slug: "service-centres", project: "seva-point", services: ["admin-dashboards", "web-app-development", "whatsapp-automation"] },
];

const en: Record<string, Text> = {
  "clinics-and-hospitals": {
    name: "Clinics and hospitals",
    line: "Appointments, reminders and a website patients can use",
    title: "Clinic and hospital software in Amravati",
    description: "Websites, appointment booking and reminder systems for clinics and hospitals in Amravati and across Maharashtra. See which front desk tasks software can take over.",
    h1: "Software for clinics and hospitals",
    intro: "A full waiting room is hard enough without the phone ringing for appointments. We build websites and booking systems that let patients choose a doctor and a time themselves, and give your front desk one clear list for the day.",
    compare: [
      { task: "Appointments", today: "Patients call during OPD hours and someone writes in the register", after: "Patients book on their phone at any hour, and calls go into the same list" },
      { task: "Double bookings", today: "Found out when both patients arrive", after: "A slot closes as soon as it is taken" },
      { task: "Reminders", today: "Staff call each patient, when there is time", after: "A message goes out before the visit" },
      { task: "Doctor on leave", today: "Patients learn about it at the counter", after: "Those days can't be booked, and booked patients are told" },
      { task: "Fees and timings", today: "The same question on the phone all day", after: "Shown on each doctor's page" },
    ],
    modules: [
      { title: "Clinic or hospital website", text: "Doctors, departments, timings, directions and an emergency number that is always in reach." },
      { title: "Appointment booking", text: "By doctor, day and time, following your OPD hours and holidays." },
      { title: "Front desk list", text: "Today's patients in order, including walk-ins and phone bookings." },
      { title: "Reminders and follow-ups", text: "Messages before a visit and when a follow-up is due, sent with the patient's consent." },
    ],
    proof: "Nilaya is our full demo of a hospital website. Search for a doctor, open a profile and go through the booking steps.",
    faq: [
      { q: "We are a small clinic with one doctor. Is this too much for us?", a: "No, a one-page site with booking may be all you need. We build only the parts you will use." },
      { q: "Can older patients still call?", a: "Yes, your staff add phone bookings to the same list, so nobody has to change their habit." },
      { q: "How is patient information kept private?", a: "Booking needs only a few details, so we ask for only those. Access is limited to the staff you choose, and we explain where the data is stored before you go live." },
      { q: "Can you add medical records or billing?", a: "Those are larger systems with their own rules. We look at what you need first, and tell you if a ready-made product would suit you better." },
    ],
  },
  "schools-and-colleges": {
    name: "Schools and colleges",
    line: "Exams, seating plans, notices and admission enquiries",
    title: "School and college software in Amravati",
    description: "Software for schools, colleges and coaching classes in Amravati and across Maharashtra: exam timetables, seating plans, notices, admission enquiries and student logins.",
    h1: "Software for schools and colleges",
    intro: "Exam season means timetables, room lists and seating charts, all redone when one paper moves. We build systems that do the arranging and checking, so your staff can get back to students.",
    compare: [
      { task: "Seating plans", today: "Made in a spreadsheet and redone after every change", after: "Generated from the student list, with sections mixed" },
      { task: "Room clashes", today: "Checked by eye, sometimes missed", after: "Caught before the plan is saved" },
      { task: "Finding a seat", today: "A crowd at the notice board", after: "Each student sees their room and seat on their phone" },
      { task: "Notices", today: "Forwarded through several chat groups", after: "Posted once and shown to the right class" },
      { task: "Admission enquiries", today: "Written on paper and called back later", after: "Collected in one list, with who has replied" },
    ],
    modules: [
      { title: "Exam management", text: "Timetables, rooms, seating plans and admit cards in one place." },
      { title: "Student and staff logins", text: "Everyone sees their own class, their own exams and nothing else." },
      { title: "College website", text: "Courses, fees, notices and results, easy to read on a phone." },
      { title: "Admission enquiries", text: "A form on your site and a follow-up list for your office." },
    ],
    proof: "ExamFlow schedules papers, picks rooms, builds the seating plan and gives each student their seat number.",
    faq: [
      { q: "Can you use our existing student list?", a: "Usually we can. If it is in Excel or can be exported from your current system, we can plan the import." },
      { q: "Does it work for coaching classes?", a: "Yes, batches, timetables, tests and enquiries work in much the same way, and we leave out the parts you don't need." },
      { q: "Will teachers need training?", a: "A short session is usually enough. We build the screens around the steps your staff already follow." },
      { q: "Can we start with exams only?", a: "Yes, one department or one exam session is a good first step before the whole college moves over." },
    ],
  },
  "service-centres": {
    name: "Online service centres",
    line: "Applications, documents and status updates",
    title: "Software for online service centres and cyber cafes",
    description: "Software for online service centres and cyber cafes in Maharashtra. Take applications online, keep customer documents in order and let people check their own status.",
    h1: "Software for online service centres",
    intro: "Certificates, scholarships, PAN cards, job forms: every customer has a different file and the same question, \"What is my status?\" We build systems that keep each application in order and let customers check for themselves.",
    compare: [
      { task: "Required documents", today: "Customers call, or make a second trip", after: "Listed for every service on your website" },
      { task: "Application status", today: "Phone calls through the day", after: "Customers check it themselves and get an update at each step" },
      { task: "Customer documents", today: "Spread over WhatsApp chats and folders", after: "Saved under the customer's name, with limited access" },
      { task: "Last dates", today: "Remembered by whoever took the form", after: "Overdue and urgent work shown first" },
      { task: "Repeat customers", today: "Asked for the same documents again", after: "Saved documents used again, with their permission" },
    ],
    modules: [
      { title: "Service list on your website", text: "Charges, documents and time needed for each service, with search." },
      { title: "Online applications", text: "Customers fill in the form and upload documents before they visit." },
      { title: "Counter dashboard", text: "New, pending and overdue applications, along with walk-in customers." },
      { title: "Status updates", text: "Each application gets a number that the customer can follow." },
    ],
    proof: "SevaPoint runs this way for a digital service centre in Amravati, with a public website, a customer login and a staff dashboard.",
    faq: [
      { q: "Will it submit forms to government portals for us?", a: "No, your staff still submit on the official portal. The software handles what happens around it: collecting details, checking documents and keeping customers informed." },
      { q: "Is it safe to store Aadhaar and PAN copies?", a: "They need care. We limit who can open them, keep a record of access and help you decide what to keep and when to delete it." },
      { q: "Our customers are not used to websites. Will it help?", a: "Yes, staff can fill in the application at the counter. The customer still gets a number and updates." },
      { q: "Can the website be in Marathi?", a: "Yes, this website is in both languages, and yours can be too." },
    ],
  },
};

const mr: Record<string, Text> = {
  "clinics-and-hospitals": {
    name: "क्लिनिक आणि हॉस्पिटल",
    line: "अपॉइंटमेंट, आठवणी आणि रुग्णांना सोपी वेबसाइट",
    title: "क्लिनिक आणि हॉस्पिटल सॉफ्टवेअर, अमरावती",
    description: "अमरावती आणि महाराष्ट्रातील क्लिनिक व हॉस्पिटलसाठी वेबसाइट, अपॉइंटमेंट बुकिंग आणि आठवण पाठवणारी सिस्टीम. रिसेप्शनचे कोणते काम कमी होईल ते पाहा.",
    h1: "क्लिनिक आणि हॉस्पिटलसाठी सॉफ्टवेअर",
    intro: "वेटिंग रूम भरलेली असताना अपॉइंटमेंटसाठी फोनही वाजत राहतो. रुग्णांना स्वतः डॉक्टर आणि वेळ निवडता येईल अशी वेबसाइट आणि बुकिंग सिस्टीम आम्ही तयार करतो. रिसेप्शनला दिवसाची एकच स्पष्ट यादी मिळते.",
    compare: [
      { task: "अपॉइंटमेंट", today: "ओपीडीच्या वेळेत रुग्ण फोन करतात आणि कोणीतरी रजिस्टरमध्ये लिहिते", after: "रुग्ण कधीही मोबाइलवरून बुक करतात, फोनवरची बुकिंगही त्याच यादीत येते" },
      { task: "एकाच वेळेची दोन बुकिंग", today: "दोन्ही रुग्ण आल्यावर कळते", after: "वेळ घेतली की ती लगेच बंद होते" },
      { task: "आठवण", today: "वेळ मिळाला तर कर्मचारी प्रत्येकाला फोन करतात", after: "भेटीच्या आधी मेसेज जातो" },
      { task: "डॉक्टर सुट्टीवर", today: "रुग्णांना काउंटरवर आल्यावर कळते", after: "त्या दिवसाचे बुकिंग बंद राहते आणि आधी बुक केलेल्यांना कळवले जाते" },
      { task: "फी आणि वेळा", today: "दिवसभर फोनवर तोच प्रश्न", after: "प्रत्येक डॉक्टरच्या पानावर दिसते" },
    ],
    modules: [
      { title: "क्लिनिक किंवा हॉस्पिटलची वेबसाइट", text: "डॉक्टर, विभाग, वेळा, पत्ता आणि नेहमी समोर असणारा आपत्कालीन नंबर." },
      { title: "अपॉइंटमेंट बुकिंग", text: "डॉक्टर, दिवस आणि वेळेनुसार, तुमच्या ओपीडीच्या वेळा आणि सुट्ट्या पाळून." },
      { title: "रिसेप्शनची यादी", text: "आजचे रुग्ण क्रमाने, थेट आलेले आणि फोनवर बुक केलेलेही." },
      { title: "आठवण आणि फॉलो-अप", text: "भेटीच्या आधी आणि पुन्हा येण्याची वेळ झाली की मेसेज, रुग्णाच्या संमतीने." },
    ],
    proof: "Nilaya हा हॉस्पिटल वेबसाइटचा आमचा पूर्ण डेमो आहे. डॉक्टर शोधा, प्रोफाइल उघडा आणि बुकिंगच्या पायऱ्या करून पाहा.",
    faq: [
      { q: "आमचे एकाच डॉक्टरचे छोटे क्लिनिक आहे. हे आमच्यासाठी जास्त होईल का?", a: "नाही, बुकिंग असलेली एका पानाची साइटही पुरेशी असू शकते. तुम्ही वापराल तेवढेच भाग आम्ही तयार करतो." },
      { q: "वयस्कर रुग्ण फोन करू शकतील का?", a: "हो, फोनवरची बुकिंग कर्मचारी त्याच यादीत टाकतात, त्यामुळे कोणालाही सवय बदलावी लागत नाही." },
      { q: "रुग्णांची माहिती खासगी कशी राहते?", a: "बुकिंगसाठी थोडीच माहिती लागते, म्हणून तेवढीच घेतो. ती फक्त तुम्ही निवडलेल्या कर्मचाऱ्यांना दिसते. माहिती कुठे साठवली जाते ते सुरू करण्याआधी सांगतो." },
      { q: "रुग्णांचे रेकॉर्ड किंवा बिलिंग जोडता येईल का?", a: "त्या मोठ्या सिस्टीम असतात आणि त्यांचे वेगळे नियम असतात. आधी तुमची गरज पाहतो. तयार सॉफ्टवेअर जास्त योग्य असेल तर तसे सांगतो." },
    ],
  },
  "schools-and-colleges": {
    name: "शाळा आणि कॉलेज",
    line: "परीक्षा, बैठक व्यवस्था, सूचना आणि प्रवेश चौकशी",
    title: "शाळा आणि कॉलेज सॉफ्टवेअर, अमरावती",
    description: "अमरावती आणि महाराष्ट्रातील शाळा, कॉलेज आणि कोचिंग क्लाससाठी सॉफ्टवेअर: परीक्षेचे वेळापत्रक, बैठक व्यवस्था, सूचना, प्रवेश चौकशी आणि विद्यार्थी लॉगिन.",
    h1: "शाळा आणि कॉलेजसाठी सॉफ्टवेअर",
    intro: "परीक्षा आली की वेळापत्रक, खोल्यांची यादी आणि बैठक व्यवस्था करावी लागते. एक पेपर पुढे गेला की सगळे पुन्हा. हे लावण्याचे आणि तपासण्याचे काम करणारी सिस्टीम आम्ही तयार करतो, म्हणजे शिक्षकांना विद्यार्थ्यांसाठी वेळ मिळतो.",
    compare: [
      { task: "बैठक व्यवस्था", today: "एक्सेलमध्ये बनवतात आणि प्रत्येक बदलानंतर पुन्हा करतात", after: "विद्यार्थ्यांच्या यादीवरून तयार होते, तुकड्या मिसळून" },
      { task: "एकाच खोलीत दोन परीक्षा", today: "नजरेने तपासतात, कधी कधी राहून जाते", after: "योजना जतन होण्याआधीच कळते" },
      { task: "आपली जागा शोधणे", today: "नोटीस बोर्डसमोर गर्दी", after: "प्रत्येकाला मोबाइलवर खोली आणि सीट नंबर दिसतो" },
      { task: "सूचना", today: "अनेक चॅट ग्रुपमध्ये फॉरवर्ड करतात", after: "एकदाच टाकली की योग्य वर्गाला दिसते" },
      { task: "प्रवेश चौकशी", today: "कागदावर लिहितात आणि नंतर फोन करतात", after: "एकाच यादीत जमा होते, कोणी उत्तर दिले तेही दिसते" },
    ],
    modules: [
      { title: "परीक्षा व्यवस्थापन", text: "वेळापत्रक, खोल्या, बैठक व्यवस्था आणि प्रवेशपत्र एकाच ठिकाणी." },
      { title: "विद्यार्थी आणि शिक्षक लॉगिन", text: "प्रत्येकाला फक्त आपला वर्ग आणि आपल्या परीक्षा दिसतात." },
      { title: "कॉलेजची वेबसाइट", text: "अभ्यासक्रम, फी, सूचना आणि निकाल, मोबाइलवर सहज वाचता येतील असे." },
      { title: "प्रवेश चौकशी", text: "साइटवर फॉर्म आणि कार्यालयासाठी पुढे संपर्क करण्याची यादी." },
    ],
    proof: "ExamFlow पेपरचे वेळापत्रक ठेवते, खोल्या निवडते, बैठक व्यवस्था लावते आणि प्रत्येक विद्यार्थ्याला सीट नंबर देते.",
    faq: [
      { q: "आमची सध्याची विद्यार्थ्यांची यादी वापरता येईल का?", a: "बहुतेक वेळा हो. ती Excel मध्ये असेल किंवा सध्याच्या सिस्टीममधून एक्स्पोर्ट होत असेल, तर आणता येते." },
      { q: "कोचिंग क्लाससाठी चालेल का?", a: "हो, बॅच, वेळापत्रक, टेस्ट आणि चौकशी जवळपास तशाच चालतात. तुम्हाला नको असलेले भाग आम्ही वगळतो." },
      { q: "शिक्षकांना प्रशिक्षण लागेल का?", a: "सहसा एक छोटे सत्र पुरते. तुमचे कर्मचारी आधीपासून ज्या पायऱ्या पाळतात, त्यांनुसारच स्क्रीन तयार करतो." },
      { q: "फक्त परीक्षेपासून सुरुवात करता येईल का?", a: "हो, पूर्ण कॉलेजसाठी वापरण्याआधी एक विभाग किंवा एक परीक्षा सत्र ही चांगली सुरुवात आहे." },
    ],
  },
  "service-centres": {
    name: "ऑनलाइन सेवा केंद्रे",
    line: "अर्ज, कागदपत्रे आणि स्थितीची माहिती",
    title: "ऑनलाइन सेवा केंद्र आणि सायबर कॅफे सॉफ्टवेअर",
    description: "महाराष्ट्रातील ऑनलाइन सेवा केंद्रे आणि सायबर कॅफेसाठी सॉफ्टवेअर. ऑनलाइन अर्ज घ्या, ग्राहकांची कागदपत्रे नीट ठेवा आणि त्यांना स्थिती स्वतः पाहू द्या.",
    h1: "ऑनलाइन सेवा केंद्रांसाठी सॉफ्टवेअर",
    intro: "दाखले, शिष्यवृत्ती, पॅन कार्ड, नोकरीचे फॉर्म. प्रत्येक ग्राहकाची फाइल वेगळी, पण प्रश्न एकच: \"माझे काम कुठवर आले?\" प्रत्येक अर्ज नीट लावून ठेवणारी आणि ग्राहकांना स्थिती स्वतः पाहता येईल अशी सिस्टीम आम्ही तयार करतो.",
    compare: [
      { task: "लागणारी कागदपत्रे", today: "ग्राहक फोन करतात किंवा दुसरी फेरी मारतात", after: "वेबसाइटवर प्रत्येक सेवेची यादी असते" },
      { task: "अर्जाची स्थिती", today: "दिवसभर फोन", after: "ग्राहक स्वतः पाहतात आणि प्रत्येक टप्प्यावर माहिती मिळते" },
      { task: "ग्राहकांची कागदपत्रे", today: "WhatsApp चॅट आणि फोल्डरमध्ये विखुरलेली", after: "ग्राहकाच्या नावाखाली जतन, मोजक्याच लोकांना दिसणारी" },
      { task: "शेवटची तारीख", today: "ज्याने फॉर्म घेतला त्याच्या लक्षात", after: "उशीर झालेले आणि तातडीचे काम आधी दिसते" },
      { task: "नेहमीचे ग्राहक", today: "तीच कागदपत्रे पुन्हा मागतात", after: "जतन केलेली कागदपत्रे त्यांच्या परवानगीने पुन्हा वापरतात" },
    ],
    modules: [
      { title: "वेबसाइटवर सेवांची यादी", text: "प्रत्येक सेवेचे शुल्क, कागदपत्रे आणि लागणारा वेळ, शोधण्याच्या सोयीसह." },
      { title: "ऑनलाइन अर्ज", text: "केंद्रात येण्याआधीच ग्राहक फॉर्म भरतात आणि कागदपत्रे देतात." },
      { title: "काउंटरचा डॅशबोर्ड", text: "नवीन, बाकी आणि उशीर झालेले अर्ज, सोबत थेट आलेले ग्राहक." },
      { title: "स्थितीची माहिती", text: "प्रत्येक अर्जाला क्रमांक मिळतो आणि ग्राहक त्यावरून स्थिती पाहतात." },
    ],
    proof: "अमरावतीतील एका डिजिटल सेवा केंद्रासाठी SevaPoint असेच काम करते: वेबसाइट, ग्राहक लॉगिन आणि कर्मचाऱ्यांचा डॅशबोर्ड.",
    faq: [
      { q: "हे सॉफ्टवेअर सरकारी पोर्टलवर फॉर्म भरते का?", a: "नाही, अधिकृत पोर्टलवर फॉर्म तुमचे कर्मचारीच भरतात. त्याआधीचे आणि नंतरचे काम सॉफ्टवेअर करते: माहिती घेणे, कागदपत्रे तपासणे आणि ग्राहकांना कळवणे." },
      { q: "आधार आणि पॅनच्या प्रती ठेवणे सुरक्षित आहे का?", a: "त्यासाठी काळजी घ्यावी लागते. त्या कोण उघडू शकते हे मर्यादित ठेवतो, कोणी पाहिल्या याची नोंद ठेवतो आणि काय ठेवायचे व कधी काढायचे हे ठरवायला मदत करतो." },
      { q: "आमच्या ग्राहकांना वेबसाइटची सवय नाही. तरी उपयोग होईल का?", a: "हो, काउंटरवर कर्मचारी अर्ज भरू शकतात. ग्राहकाला क्रमांक आणि माहिती मिळतच राहते." },
      { q: "वेबसाइट मराठीत होईल का?", a: "हो, ही वेबसाइट दोन्ही भाषांत आहे, तुमचीही तशी करता येईल." },
    ],
  },
};

const text = { en, mr };

export const getIndustries = (locale: Locale): Industry[] => BASE.map((b) => ({ ...b, ...text[locale][b.slug] }));
export const getIndustry = (locale: Locale, slug: string) => getIndustries(locale).find((i) => i.slug === slug);
