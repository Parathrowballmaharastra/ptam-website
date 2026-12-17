/* =====================================================================
   PARA THROWBALL FEDERATION OF MAHARASHTRA — SITE CONTENT
   ---------------------------------------------------------------------
   This is the ONE file to edit for everyday updates: office bearers,
   events, results, news, districts, downloads and contact details.
   Every page reads from here, so a change appears everywhere at once.

   Items marked  placeholder: true  show a small "To be updated" tag on
   the site so visitors know the detail is coming. Remove that line once
   the real information is filled in.
   ===================================================================== */

window.PTAM = {

  /* ---------- Organisation ---------- */
  org: {
    name: "Para Throwball Association of Maharashtra",
    nameMr: "पॅरा थ्रोबॉल असोसिएशन ऑफ महाराष्ट्र",
    short: "PTAM",
    tagline: "State governing body for Para Throwball in Maharashtra",
    taglineMr: "महाराष्ट्रातील पॅरा थ्रोबॉलची राज्यस्तरीय संघटना",
    affiliation: "Affiliated to the Para Throwball Federation of India (recognised by the Paralympic Committee of India)",
    motto: "Inclusion | Equality | Opportunity | Empowerment | Sports for All",
    affiliationNo: "Certificate Ref. No. PTFI/SEL-NOT/2026/09, issued 5 October 2026. Valid March 2026 to March 2027, renewed every year.",
    registration: "Registered under the Societies Registration Act, 1860 · Reg. No. 1880/2026 (G.B.B.S.D.), Mumbai",
    regNo: "1880/2026",
    /* Portrait shown on the right of the header on every page.
       Save the picture as assets/img/shivaji-maharaj.jpg (portrait shape works best). */
    headerPortrait: { src: "assets/img/shivaji-maharaj.jpg", en: "Chhatrapati Shivaji Maharaj", mr: "छत्रपती शिवाजी महाराज" },
    regAuthority: "Assistant Registrar of Societies, Greater Bombay Region, Mumbai",
    regDate: "2026-11-27",
    regCertificate: "assets/img/registration-certificate.webp",
    lastUpdated: "2026-12-17",           // change whenever you update the site
    lastUpdatedText: "17 December 2026",
    founded: "Registered on 27 November 2026",
    email: "parathrowballofmaharashtra@gmail.com",
    phone: "+91 91525 36789",
    whatsapp: "",                        // digits only with country code, e.g. "919152536789", if the number is on WhatsApp
    address: "B-3 Ground Floor, L 10B, MHADA Building, Transit Camp Road, Pratiksha Nagar, Sion (East), Mumbai – 400022",
    mapEmbed: "",                        // paste a Google Maps embed URL here
    social: {
      facebook: "#",
      instagram: "#",
      youtube: "#",
      x: "#"
    },
    /* Form submissions: create a free form at formspree.io and paste
       the endpoint (e.g. https://formspree.io/f/abcdwxyz). If left empty
       the forms open the visitor's email app with the details filled in. */
    formEndpoint: "",
    affiliationCertificate: "assets/img/affiliation-certificate.webp"
  },

  /* ---------- Office bearers (send names & photos to update) ---------- */
  leadership: [
    { role: "President",           name: "K. Gayathri",          city: "", photo: "" },
    { role: "Vice President",      name: "Sunil Kumar Yadav",    city: "", photo: "" },
    { role: "General Secretary",   name: "A. Sahil",             city: "", photo: "" },
    { role: "Joint Secretary",     name: "Aniket A. Satope",     city: "", photo: "" },
    { role: "Joint Secretary",     name: "Kingson Johnson",      city: "", photo: "" },
    { role: "Treasurer",           name: "A. Kantha Ratnam",     city: "", photo: "" },
    { role: "Assistant Treasurer", name: "Leena Mangesh Chavan", city: "", photo: "" },
    { role: "EC Member",           name: "A. Swamy Lourdu",      city: "", photo: "" },
    { role: "EC Member",           name: "A. Mangesh Desai",     city: "", photo: "" }
  ],
  committees: [
    { name: "Technical & Officiating Committee", lead: "To be added", job: "Rules, referees, scoring and match officials for every state event.", placeholder: true },
    { name: "Classification & Medical Committee", lead: "To be added", job: "Athlete eligibility checks and classification before competitions.", placeholder: true },
    { name: "Coaching & Development Committee", lead: "To be added", job: "Coach education, district camps and talent identification.", placeholder: true },
    { name: "Women's Para Throwball Committee", lead: "To be added", job: "Growing women's participation across all six divisions.", placeholder: true },
    { name: "Athletes' Commission", lead: "To be added", job: "The players' voice inside the association.", placeholder: true }
  ],
  patrons: [
    { name: "Dr. V. Albert Premkumar", role: "Father of Para Throwball; President, Para Throwball Federation of India" }
  ],

  /* ---------- Events ----------
     status: "upcoming" | "past"
     level:  "State" | "National" | "International" | "District" | "Camp" */
  events: [
    { title: "5th National Para Throwball Championship 2026", level: "National", start: "2026-12-22", end: "2026-12-23", venue: "Harivansh Tana Bhagat Indoor Stadium, Khelgaon", city: "Ranchi, Jharkhand", status: "upcoming",
      note: "Organised by the Paralympic Association of Jharkhand under the aegis of The Para Throwball Federation of India (recognised by the Paralympic Committee of India).",
      contacts: [["Malati Inamati", "Organising Secretary, The Para Throwball Federation of India", "8147249578"], ["Mukesh Kanchan", "Organising Secretary of the event, Paralympic Association of Jharkhand", "7004714994"]],
      poster: "assets/img/poster-5th-nationals-2026.webp", cta: "contact.html?topic=events", ctaText: "Contact the association" },
    { title: "Maharashtra State Para Throwball Championship", level: "State", start: "", end: "", venue: "Venue to be announced", city: "Maharashtra", status: "upcoming", note: "Selection event for the Maharashtra men's and women's squads.", placeholder: true },
    { title: "State Coaching & Selection Camp", level: "Camp", start: "", end: "", venue: "Venue to be announced", city: "Maharashtra", status: "upcoming", note: "Open to athletes shortlisted at district trials.", placeholder: true },
    { title: "3rd Asian Para Throwball Championship", level: "International", start: "", end: "", venue: "Singhania University", city: "Rajasthan", status: "upcoming", note: "Convenor: Mrs. Nirmala Rawat, President, World Para Throwball Federation. Dates to be announced.", placeholder: true },
    { title: "Technical Officials' Workshop", level: "State", start: "", end: "", venue: "Online + in person", city: "Pune", status: "upcoming", note: "Referee and scorer certification for new officials.", placeholder: true },
    { title: "2nd South Asian Para Throwball Championship", level: "International", start: "2026-11-19", end: "2026-11-23", venue: "Ratnapura Indoor Stadium", city: "Sri Lanka", status: "past", note: "India won gold in the men's event and silver in the women's." },
    { title: "Para Throwball National Federation Cup 2026", level: "National", start: "2026-02", end: "", when: "February 2026", venue: "Jhunjhunu", city: "Rajasthan", status: "past", note: "Women's final: Jharkhand beat hosts Rajasthan 21–17." },
    { title: "2nd Asian Para Throwball Championship", level: "International", start: "2026", end: "", when: "2026", venue: "Malaysia", city: "", status: "past", note: "Organised under the World and Asian Para Throwball Federations." },
    { title: "1st South Asian Para Throwball Championship", level: "International", start: "2025", end: "", when: "2025", venue: "Sri Lanka", city: "", status: "past", note: "The first South Asian edition." },
    { title: "1st Asian Para Throwball Championship", level: "International", start: "2025", end: "", when: "2025", venue: "Cambodia", city: "", status: "past", note: "The first continental championship for the sport." },
    { title: "4th National Para Throwball Championship", level: "National", start: "2025-08-31", end: "", when: "Concluded 31 August 2025", venue: "Ruby Matric Hr. Sec. School", city: "Coimbatore, Tamil Nadu", status: "past", note: "12 states and about 350 athletes took part." }
  ],

  /* ---------- Results (add a row after every tournament) ---------- */
  results: [
    { event: "Maharashtra State Championship", category: "Men", gold: "To be added", silver: "", bronze: "", placeholder: true },
    { event: "Maharashtra State Championship", category: "Women", gold: "To be added", silver: "", bronze: "", placeholder: true }
  ],

  /* ---------- News ---------- */
  news: [
    { date: "2026-10-05", title: "Affiliation granted by The Para Throwball Federation of India", tag: "Association", body: "The Para Throwball Federation of India has formally affiliated the Association as the sole recognised body for Para Throwball in Maharashtra (Ref. No. PTFI/SEL-NOT/2026/09), valid from March 2026 to March 2027.", link: "about.html#affiliation-certificate" },
    { date: "2026-11-27", title: "Association registered under the Societies Registration Act, 1860", tag: "Association", body: "The Para Throwball Association of Maharashtra has been registered by the Assistant Registrar of Societies, Greater Bombay Region, Mumbai, under Registration No. 1880/2026.", link: "about.html#registration" },
    { date: "2026-12-17", title: "5th National Para Throwball Championship on 22–23 December in Ranchi", tag: "National", body: "The 5th National Para Throwball Championship 2026 will be held on 22 and 23 December 2026 at the Harivansh Tana Bhagat Indoor Stadium, Khelgaon, Ranchi. It is organised by the Paralympic Association of Jharkhand under the aegis of The Para Throwball Federation of India.", link: "events.html" },
    { date: "2026-11-29", title: "Our new website is live", tag: "Association", body: "Fixtures, results, registrations and documents for Para Throwball in Maharashtra now live in one place. District secretaries can send updates to the association office." },
    { date: "2026-11-23", title: "India men win gold, women silver at South Asian Championship", tag: "International", body: "Team India finished the 2nd South Asian Para Throwball Championship in Ratnapura, Sri Lanka, with gold in the men's event and silver in the women's. Gadipelli Prashanth captained the men and Malathi captained the women." },
    { date: "2026-02-06", title: "Jharkhand women win National Federation Cup", tag: "National", body: "Jharkhand beat hosts Rajasthan 21–17 in the women's final at Jhunjhunu." },
    { date: "", title: "District trials: registrations opening soon", tag: "State", body: "Athletes, coaches and district units can pre-register through the Join page.", placeholder: true }
  ],

  /* ---------- Districts (Maharashtra's 36 districts by division) ----------
     contact: name of the district secretary once appointed. */
  divisions: [
    { name: "Konkan", districts: ["Mumbai City", "Mumbai Suburban", "Thane", "Palghar", "Raigad", "Ratnagiri", "Sindhudurg"] },
    { name: "Pune", districts: ["Pune", "Satara", "Sangli", "Kolhapur", "Solapur"] },
    { name: "Nashik", districts: ["Nashik", "Ahilyanagar", "Dhule", "Jalgaon", "Nandurbar"] },
    { name: "Chhatrapati Sambhajinagar", districts: ["Chhatrapati Sambhajinagar", "Jalna", "Beed", "Dharashiv", "Latur", "Nanded", "Parbhani", "Hingoli"] },
    { name: "Amravati", districts: ["Amravati", "Akola", "Buldhana", "Washim", "Yavatmal"] },
    { name: "Nagpur", districts: ["Nagpur", "Wardha", "Bhandara", "Gondia", "Chandrapur", "Gadchiroli"] }
  ],
  districtContacts: {
    /* "Pune": { secretary: "Name", phone: "+91 ..." }, */
  },

  /* ---------- Athletes ---------- */
  athletes: [
    { name: "Athlete name", district: "District", category: "Men", honours: "Add national / international honours", photo: "", placeholder: true },
    { name: "Athlete name", district: "District", category: "Women", honours: "Add national / international honours", photo: "", placeholder: true },
    { name: "Athlete name", district: "District", category: "Men", honours: "Add national / international honours", photo: "", placeholder: true },
    { name: "Athlete name", district: "District", category: "Women", honours: "Add national / international honours", photo: "", placeholder: true }
  ],

  /* ---------- Gallery (put images in assets/img/ and list them here) ---------- */
  gallery: [
    /* { src: "assets/img/state-2026-final.jpg", caption: "State final, Pune 2026", album: "State Championship 2026" }, */
  ],

  /* ---------- Downloads (put files in docs/ and list them here) ---------- */
  downloads: [
    { title: "Athlete registration form", type: "PDF", file: "", group: "Forms", placeholder: true },
    { title: "District affiliation application", type: "PDF", file: "", group: "Forms", placeholder: true },
    { title: "Official rulebook: Sitting Throwball Rules & Regulation (WPTF)", type: "WEB", file: "https://www.worldparathrowball.com/rules", group: "Rules", external: true },
    { title: "Classification chart (MD and D classes), in the WPTF rulebook", type: "WEB", file: "https://www.worldparathrowball.com/rules", group: "Rules", external: true },
    { title: "Registration certificate (Reg. No. 1880/2026, Societies Registration Act, 1860)", type: "IMG", file: "assets/img/registration-certificate.jpg", group: "Governance" },
    { title: "PTFI affiliation certificate (Ref. No. PTFI/SEL-NOT/2026/09, valid to March 2027)", type: "IMG", file: "assets/img/affiliation-certificate.jpg", group: "Governance" },
    { title: "Constitution & bye-laws", type: "PDF", file: "", group: "Governance", placeholder: true },
    { title: "Annual report", type: "PDF", file: "", group: "Governance", placeholder: true },
    { title: "Latest circular", type: "PDF", file: "", group: "Circulars", placeholder: true }
  ],

  /* ---------- Founder & national coaches ----------
     Shown on the home page and on "Founder of Para Throwball" (people.html).
     photo: put the image in assets/img/ and give the path. */
  people: [
    {
      id: "founder",
      name: "Dr. V. Albert Premkumar",
      title: "Father of Para Throwball",
      roles: ["President, Para Throwball Federation of India", "Founder & Secretary General, World Para Throwball Federation", "Founder & Secretary General, Asian Para Throwball Federation"],
      photo: "assets/img/albert-premkumar.webp",
      summary: "Invented Para Throwball in Coimbatore in 2019, wrote its rules, and built the national, Asian and world federations that run it today.",
      story: [
        "In 2019 in Coimbatore, Dr. V. Albert Premkumar invented Para Throwball, a seated version of throwball for people with physical disabilities. He chose throwball because it can be played at any age and needs very little equipment. He drafted the official rules himself, published in 2021, and wrote the rulebook used by the World Para Throwball Federation today.",
        "He registered the Para Throwball Federation of India in November 2021 and set up state associations across the country. In 2024 he formed and registered both the World Para Throwball Federation and the Asian Para Throwball Federation, taking the sport to Asian championships in Cambodia, Sri Lanka and Malaysia. His stated aim is to see Para Throwball on the programme of the Paralympic Games.",
        "Before Para Throwball he spent some 30 years organising para sport. He was General Secretary of the Tamil Nadu Paralympic Volleyball Association for 13 years, built 22 para volleyball teams in Tamil Nadu, and started an NGO trust to support people with disabilities. Earlier he lectured at the YMCA College of Physical Education, Chennai (1996–2000), coached national-level athletes, and organised the Triangular International Throwball Championship in Coimbatore in 2008.",
        "As an athlete he was athletics champion at Loyola College, Chennai, won a state silver medal in the 400 m in 1983, and represented Tamil Nadu at the National Handball Championship in 1992. He holds M.P.Ed., M.Phil. and Ph.D. degrees from the University of Madras, along with a B.A. and an M.B.A."
      ],
      facts: [
        ["Known as", "Father of Para Throwball"],
        ["Invented Para Throwball", "2019, Coimbatore, Tamil Nadu"],
        ["Founded", "PTFI (2021); World and Asian Para Throwball Federations (2024)"],
        ["Qualifications", "B.A., M.P.Ed., M.Phil., Ph.D., M.B.A."],
        ["Author", "Sitting Throwball: Rules & Regulation (2022); Know the Game Throwball (Tamil, 2007)"],
        ["Source", "World Para Throwball Federation website and rulebook"]
      ],
    }
  ],
  coachingStaff: [
    { role: "Assistant Coach", name: "Singarapu Babu" },
    { role: "Captain (Men)", name: "Gadipelli Prashanth, Telangana" },
    { role: "Captain (Women)", name: "Malathi" }
  ],

  /* ---------- International honours (Team India) ---------- */
  honours: [
    { event: "2nd South Asian Para Throwball Championship 2026", place: "Ratnapura, Sri Lanka", when: "19–23 Nov 2026", men: "Gold", women: "Silver" }
  ],

  /* ---------- Media: newspaper clippings and videos ----------
     Clipping: put the scan in assets/img/ and add a line to press.
     Video: paste the YouTube video ID (the part after watch?v= or youtu.be/). */
  press: [
    /* { title: "Headline", outlet: "Newspaper", language: "Marathi", date: "2027-01-20", edition: "Pune edition, page 4", about: "One line on the story.", image: "assets/img/press-....jpg", link: "" }, */
  ],
  videos: [
    /* { youtube: "VIDEO_ID", title: "State Championship 2027, men's final", date: "2027-01-20" }, */
  ],

  /* ---------- Recognition ----------
     Put the recognition letter PDF in docs/ and set letter: "docs/pci-recognition.pdf". */
  recognition: {
    short: "PCI",
    body: "Paralympic Committee of India",
    label: "Recognition of the national federation",
    text: "The Para Throwball Federation of India, to which this Association is affiliated, is recognised by the Paralympic Committee of India, the apex body for para sport in the country.",
    url: "https://www.paralympicindia.org.in/",
    logo: "",
    letter: ""
  },

  /* ---------- Affiliation & recognition ----------
     The chain from world body down to this association. Add each body's
     logo to assets/img/ and set logo: "assets/img/ptfi-logo.png".
     Put the affiliation certificate PDF in docs/ and set it in org.affiliationCertificate. */
  affiliations: [
    { short: "WPTF", name: "World Para Throwball Federation", level: "World", role: "Sets the official rules and runs international championships across 20+ member countries. President: Mrs. Nirmala Rawat; Chairman: H.E. Mr. Yi Veasna.", url: "https://www.worldparathrowball.com/", logo: "" },
    { short: "APTF", name: "Asian Para Throwball Federation", level: "Asia", role: "Asian and South Asian championships: Cambodia and Sri Lanka 2025, Malaysia and Sri Lanka 2026.", url: "", logo: "" },
    { short: "PTFI", name: "Para Throwball Federation of India", level: "India", role: "National championships, Federation Cup and Team India selection. Formed in November 2021; President Dr. V. Albert Premkumar.", url: "https://theparathrowballfederationofindia.com/", logo: "assets/img/ptfi-logo.webp" },
    { short: "PTAM", name: "Para Throwball Association of Maharashtra", level: "Maharashtra", role: "State championship, Team Maharashtra and all 36 district units.", url: "index.html", logo: "assets/img/emblem.webp", self: true }
  ],
  /* Facts about the sport's reach, with where they come from */
  reach: [
    { value: "20+", label: "member countries of the World Para Throwball Federation", source: "worldparathrowball.com, Nov 2026" },
    { value: "1,500+", label: "active players worldwide", source: "worldparathrowball.com, Nov 2026" },
    { value: "2019", label: "the year Para Throwball was invented, in Coimbatore", source: "worldparathrowball.com" }
  ],

  /* ---------- Sponsors & partners ---------- */
  partners: [
    /* { name: "Sponsor name", url: "https://...", logo: "assets/img/sponsor.png" }, */
  ]
};
