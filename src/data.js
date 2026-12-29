const CONFIG = {
  siteUrl: "https://myotis-am.vercel.app/",
  instagramUrl: "https://ig.me/m/myotis.am",
  email: "",    // e.g. "hello@myotis.am"
  whatsapp: ""  // e.g. "6281234567890"
};

const PROJECTS = {
  batnkitty: { liveUrl: "" }, // e.g. "https://batnkitty.vercel.app"
  qrmenu:    { liveUrl: "" }, // e.g. "https://your-cafe-demo.vercel.app"
  invite:    { liveUrl: "" }  // e.g. "https://your-invite-demo.vercel.app"
};


const SVG = {
  sun: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l1.41 1.41"/></svg>',
  moon: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z"/></svg>',
  cup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z"/><path d="M16 10h2a2.5 2.5 0 1 1 0 5h-2M8 4v2M12 4v2"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/></svg>',
  spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3 2.4 6.6L21 12l-6.6 2.4L12 21l-2.4-6.6L3 12l6.6-2.4Z"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 21s7-6 7-11a7 7 0 1 0-14 0c0 5 7 11 7 11Z"/><circle cx="12" cy="10" r="2.5"/></svg>',
  info: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 10v6M12 7h.01"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="m8.5 12.5 2.3 2.3 4.7-5"/></svg>',
  img: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="9" r="1.5"/><path d="m21 16-5-5-8 8"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="8" r="4"/><path d="M5 20a7 7 0 0 1 14 0"/></svg>',
  artLatte: '<svg viewBox="0 0 48 48" width="42" height="42"><rect x="12" y="14" width="22" height="22" rx="7" fill="#d9a45b"/><rect x="14" y="16" width="18" height="7" rx="3.5" fill="#fff4e3" opacity=".92"/><path d="M34 18h3a4 4 0 0 1 0 8h-3" fill="none" stroke="#d9a45b" stroke-width="3"/><path d="M18 9c0-2 2-3 2-5M25 9c0-2 2-3 2-5" stroke="#f5d9ae" stroke-width="2" stroke-linecap="round" fill="none"/></svg>',
  artMatcha: '<svg viewBox="0 0 48 48" width="42" height="42"><rect x="15" y="11" width="18" height="27" rx="5" fill="#4f8f62"/><rect x="15" y="25" width="18" height="13" rx="4" fill="#e9f2e6" opacity=".88"/><rect x="13" y="9" width="22" height="4" rx="2" fill="#d4e6d2"/><path d="M27 3l-3 18" stroke="#e0be78" stroke-width="2.5" stroke-linecap="round"/></svg>',
  artCroissant: '<svg viewBox="0 0 48 48" width="42" height="42"><path d="M8 29c2-11 10-16 16-16s14 5 16 16c-5 4-10 5-16 5s-11-1-16-5Z" fill="#d98c45"/><path d="M16 15l2 17M24 13v21M32 15l-2 17" stroke="#6f3b14" stroke-width="2" stroke-linecap="round" opacity=".55"/></svg>',
  artToast: '<svg viewBox="0 0 48 48" width="42" height="42"><rect x="10" y="14" width="28" height="23" rx="6" fill="#c98842"/><rect x="14" y="18" width="20" height="15" rx="3.5" fill="#f3d49b"/><rect x="19" y="22" width="10" height="7" rx="2" fill="#ffe794"/></svg>'
};

const T = {
  en: {
    title: "Myotis AM — Digital Craft & Interactive Web",
    devBar: "Early preview · Actively in development — live case studies dropping soon. Inquiries open.",
    devDismiss: "Dismiss notice",
    navWork: "Work", navEst: "Estimate", navBook: "Contact", navCta: "Book",
    heroPill: "In development · Inquiries open (GMT+7)",
    heroBtn1: "Start a project", heroBtn2: "Estimate",
    tapHint: "Interactive — tap inside",
    stats: [["2×", "Revisions"], ["50/50", "Milestones"], ["100%", "Ownership"]],
    cmpTitle: "PDF vs. Link",
    cmpSub: "One link converts faster than blurry files and buried chats.",
    oldBadge: "Old way", oldNote: "Hard to zoom · Outdated prices",
    newBadge: "Myotis Link", newBtn: "Order in 1 tap →",
    workTitle: "Built to work",
    workSub: "Play with live systems now. Plug in URLs anytime for instant QR preview.",
    kbStatus: ["PAID", "COOKING", "ON WAY", "DONE"],
    kbAdvance: "Advance →", kbReset: "Reset", kbOnline: "API Online", kbOffline: "API Offline",
    kbWarn: "Offline fallback active → routing checkout to Direct WA",
    estTitle: "Estimate", estSub: "Indicative brackets in USD or IDR.",
    lblTrack: "Track", lblPkg: "Package", lblAdd: "Add-ons",
    fastTitle: "Express", fastSub: "Priority queue (+25%)",
    biTitle: "EN / ID", biSub: "Bilingual switch (+20%)",
    recLbl: "Estimate", recCta: "Use this scope →",
    recBase: "Base", recFast: "Express (+25%)", recBi: "Bilingual (+20%)",
    recRev: "Revisions", recRevVal: "2× major", recPay: "Terms",
    pay2: "50% / 50%", pay3: "40 / 30 / 30",
    procTitle: "3 steps",
    steps: [
      ["01", "Align", "Quick brief, fixed scope, clear timeline."],
      ["02", "Prototype", "Test the live interactive link on your phone."],
      ["03", "Ship & Own", "Code, assets, and domains handed over 100%."]
    ],
    faqTitle: "FAQ",
    faq: [
      ["International clients & time zones?", "Yes — based in Indonesia (GMT+7), async-first worldwide."],
      ["How do payments work?", "Written scope + invoice. 50/50 deposit & handover (40/30/30 for big apps)."],
      ["Who owns code & domains?", "You do, transferred cleanly after final settlement."],
      ["Can you help with graded homework?", "Mentoring & code reviews only — never submitting work for you."]
    ],
    briefTitle: "Let's build", briefSub: "Send a casual brief. Replies within 1 business day.",
    stOpen: "Studio online", stClosed: "Replies next business day",
    stHours: "Mon–Sat · 09:00–18:00 GMT+7",
    fName: "Name", fNamePh: "Alex Rivera",
    fContact: "Email / WhatsApp", fContactPh: "you@domain.com",
    fNeed: "Project goal", fNeedPh: "QR menu, portfolio, custom web app…",
    btnCopy: "Copy brief", copiedOk: "Copied! Paste into DM / email.", copiedFail: "Copy manually below.",
    sheetClose: "Close", sheetUse: "Book this",
    qrSiteTitle: "Open on your phone",
    qrNote: "Early preview build — content & live demos are still being updated.",
    qrLiveBtn: "Live ↗", qrDemoBtn: "Try demo ↑",
    qrFail: "QR preview unavailable offline — open the link directly.",
    tracks: {
      umkm: {
        pill: "Café App", icon: SVG.cup, url: "roastco.myotis.id", cat: "Business",
        h1: "Menus people actually tap.",
        sub: "Mobile-first ordering that turns browsers into clean WhatsApp orders.",
        badge: "OPEN · 22:00", store: "Roast & Co.", table: "Table 04",
        cats: [["all", "All"], ["coffee", "Coffee"], ["pastry", "Pastry"]],
        dock: [["menu", "Menu", SVG.cup], ["info", "Info", SVG.info]],
        items: [
          { id: 0, cat: "coffee", name: "Brown Sugar Latte", idr: 22000, usd: 4.5, art: SVG.artLatte, bg: "#2b1b12" },
          { id: 1, cat: "coffee", name: "Matcha Oat Latte", idr: 28000, usd: 5.5, art: SVG.artMatcha, bg: "#14261a" },
          { id: 2, cat: "pastry", name: "Butter Croissant", idr: 19000, usd: 4.0, art: SVG.artCroissant, bg: "#2d1d11" },
          { id: 3, cat: "pastry", name: "Brioche Toast", idr: 25000, usd: 5.0, art: SVG.artToast, bg: "#2a2013" }
        ],
        cartCta: "Review order →",
        infoRows: [["Hours", "08:00 – 22:00"], ["Order", "QR at table"], ["Payment", "Counter / QRIS"], ["Location", "South Quarter"]],
        tiers: [
          { n: "QR Menu + WA", d: "Mobile menu, live cart", idr: [750, 1800], usd: [120, 280], t: "1–2 wks" },
          { n: "Store Catalog", d: "Variants & shipping logic", idr: [1400, 2800], usd: [240, 480], t: "1–3 wks" },
          { n: "Brand Website", d: "Up to 6 crafted pages", idr: [2200, 4500], usd: [380, 780], t: "2–4 wks" },
          { n: "Custom Web App", d: "Auth, DB, admin Kanban", idr: [7500, 22000], usd: [1200, 3600], t: "6–12 wks" }
        ]
      },
      pelajar: {
        pill: "Portfolio", icon: SVG.grid, url: "maya.myotis.id", cat: "Student",
        h1: "One link that gets noticed.",
        sub: "Clean bento portfolios & mentoring built for internships and freelance.",
        name: "Maya Chen", role: "Available · UI & Web",
        stats: [["12", "Shipped"], ["2×", "Finalist"], ["4.9", "Feedback"]],
        dock: [["work", "Work", SVG.grid], ["skills", "Skills", SVG.spark], ["link", "Links", SVG.user]],
        tiles: [
          { t: "Analytics UI", s: "Dashboard · 2026", bg: "linear-gradient(135deg,#2443a8,#0f1838)", note: "Interactive KPI dashboard built in React + Tailwind with dark/light modes." },
          { t: "Campus App", s: "Mobile UX", bg: "linear-gradient(135deg,#0f6b73,#0d202d)", note: "Class & event tracker prototype designed mobile-first in Figma." },
          { t: "Case Study", s: "Brand System", bg: "linear-gradient(135deg,#5b2f8c,#1d1233)", note: "Visual identity & interactive prototype ready for internship review." },
          { t: "Poster Kit", s: "Campaign", bg: "linear-gradient(135deg,#8f3e3b,#2b1114)", note: "Modular social grid & competition deck templates." }
        ],
        skills: ["Figma", "React", "Tailwind", "UI Systems", "HTML/CSS", "Prototyping"],
        links: [["GitHub", "github.com/demo"], ["Figma", "figma.com/@demo"], ["Resume", "Download PDF"]],
        tiers: [
          { n: "1-on-1 Mentoring", d: "Code & layout critique", idr: [75, 200], usd: [15, 35], t: "1 session" },
          { n: "Slide System", d: "Editable Figma / PPT", idr: [100, 300], usd: [25, 65], t: "~1 wk" },
          { n: "Bento Portfolio", d: "1-page crisp showcase", idr: [150, 400], usd: [35, 90], t: "1–2 wks" },
          { n: "CV + Case Kit", d: "2 deep-dive projects", idr: [280, 650], usd: [60, 140], t: "1–2 wks" }
        ]
      },
      umum: {
        pill: "Event Invite", icon: SVG.spark, url: "leo-eve.myotis.id", cat: "Event",
        h1: "Invites guests love opening.",
        sub: "Countdown, venue map, instant RSVP & digital pass in one dark-craft link.",
        eyebrow: "GRADUATION EVENING", name: "Leo's Gathering", subEv: "The Atrium Hall · Black & Gold",
        meta: [["DAY", "Saturday"], ["TIME", "19:00"], ["TYPE", "Dinner"]],
        cd: ["DAYS", "HRS", "MIN"],
        tl: [["18:30", "Doors & welcome drinks"], ["19:00", "Seated dinner"], ["21:00", "Toasts & photos"]],
        rsvpBtn: "RSVP now →", mapVenue: "The Atrium Hall", mapSub: "12 min from Central Station", mapCopy: "Copy",
        rsvpOpts: [["going", "Going"], ["maybe", "Maybe"], ["no", "Can't"]],
        guestLbl: "Guests", confirmBtn: "Confirm pass", ticketTag: "DEMO PASS · ADMIT",
        gal: [["Venue", "linear-gradient(145deg,#662644,#240e1a)"], ["Dinner", "linear-gradient(145deg,#5e3a20,#1c110b)"], ["Toasts", "linear-gradient(145deg,#4f2a57,#160d1c)"], ["Afters", "linear-gradient(145deg,#2c3e59,#101724)"]],
        dock: [["home", "Invite", SVG.cal], ["map", "Map", SVG.pin], ["rsvp", "RSVP", SVG.check], ["gal", "Pics", SVG.img]],
        tiers: [
          { n: "Digital Invite", d: "Countdown, map & share", idr: [200, 500], usd: [40, 95], t: "~1 wk" },
          { n: "Bio / CV Link", d: "Personal hub & links", idr: [300, 800], usd: [55, 140], t: "1–2 wks" },
          { n: "Event + RSVP", d: "Pass, gallery & tracking", idr: [500, 1200], usd: [95, 220], t: "1–2 wks" },
          { n: "Web + Print", d: "Site + print-ready card", idr: [750, 1600], usd: [140, 300], t: "2–3 wks" }
        ]
      }
    }
  },
  id: {
    title: "Myotis AM — Desain Digital & Web Interaktif",
    devBar: "Versi preview · Sedang dikembangkan — studi kasus asli segera hadir. Pemesanan tetap buka.",
    devDismiss: "Tutup pemberitahuan",
    navWork: "Karya", navEst: "Estimasi", navBook: "Kontak", navCta: "Pesan",
    heroPill: "Tahap pengembangan · Pemesanan buka (WIB)",
    heroBtn1: "Mulai proyek", heroBtn2: "Estimasi",
    tapHint: "Interaktif — coba ketuk di dalam",
    stats: [["2×", "Revisi"], ["50/50", "DP & Lunas"], ["100%", "Milikmu"]],
    cmpTitle: "PDF vs. Link",
    cmpSub: "Satu link jauh lebih cepat bikin orang paham & langsung pesan.",
    oldBadge: "Cara lama", oldNote: "Susah di-zoom · Harga lama",
    newBadge: "Myotis Link", newBtn: "Pesan 1 ketuk →",
    workTitle: "Bukti sistem",
    workSub: "Mainkan demonya sekarang. Begitu URL aslimu diisi, tombol QR aktif otomatis.",
    kbStatus: ["PAID", "COOKING", "ON WAY", "DONE"],
    kbAdvance: "Lanjut →", kbReset: "Ulang", kbOnline: "API Online", kbOffline: "API Offline",
    kbWarn: "Mode offline aktif → checkout otomatis ke Direct WA",
    estTitle: "Estimasi", estSub: "Kisaran indikatif dalam IDR atau USD.",
    lblTrack: "Kategori", lblPkg: "Paket", lblAdd: "Opsi",
    fastTitle: "Express", fastSub: "Prioritas (+25%)",
    biTitle: "EN / ID", biSub: "Dua bahasa (+20%)",
    recLbl: "Estimasi", recCta: "Pakai estimasi ini →",
    recBase: "Dasar", recFast: "Express (+25%)", recBi: "Bilingual (+20%)",
    recRev: "Revisi", recRevVal: "2× utama", recPay: "Skema",
    pay2: "50% / 50%", pay3: "40 / 30 / 30",
    procTitle: "3 langkah",
    steps: [
      ["01", "Selaras", "Brief singkat, ruang lingkup & jadwal jelas."],
      ["02", "Prototipe", "Coba langsung link interaktifnya di HP-mu."],
      ["03", "Rilis & Milik", "Kode, aset, dan domain 100% jadi milikmu."]
    ],
    faqTitle: "FAQ",
    faq: [
      ["Bisa klien luar negeri & beda zona waktu?", "Bisa — berbasis di Indonesia (WIB / GMT+7), siap kerja async global."],
      ["Skema pembayarannya?", "SPK tertulis + invoice. 50% DP & 50% lunas (40/30/30 untuk web app besar)."],
      ["Siapa pemegang kode & domain?", "Diserahkan penuh ke klien setelah pelunasan."],
      ["Bisa kerjakan tugas kuliah/sekolah?", "Hanya bimbingan & review kode — tidak mengerjakan tugas atas namamu."]
    ],
    briefTitle: "Yuk mulai", briefSub: "Kirim brief santai. Dibalas maksimal 1 hari kerja.",
    stOpen: "Studio buka", stClosed: "Dibalas hari kerja berikutnya",
    stHours: "Sen–Sab · 09.00–18.00 WIB",
    fName: "Nama", fNamePh: "Nama kamu",
    fContact: "Email / WhatsApp", fContactPh: "kamu@domain.com / 08…",
    fNeed: "Yang mau dibuat", fNeedPh: "Menu QR, portofolio, web app custom…",
    btnCopy: "Salin brief", copiedOk: "Tersalin! Tempel di DM / email.", copiedFail: "Salin manual di kotak bawah.",
    sheetClose: "Tutup", sheetUse: "Pesan ini",
    qrSiteTitle: "Buka di HP-mu",
    qrNote: "Versi awal (preview) — konten & demo asli masih terus diperbarui.",
    qrLiveBtn: "Live ↗", qrDemoBtn: "Coba demo ↑",
    qrFail: "QR tidak termuat saat offline — buka link langsung.",
    tracks: {
      umkm: {
        pill: "App Kafe", icon: SVG.cup, url: "kopiloka.myotis.id", cat: "Usaha",
        h1: "Menu yang bikin langsung pesan.",
        sub: "Pesan cepat dari HP, otomatis terangkai rapi ke WhatsApp.",
        badge: "BUKA · 22.00", store: "Kopi Loka", table: "Meja 04",
        cats: [["all", "Semua"], ["coffee", "Kopi"], ["pastry", "Pastry"]],
        dock: [["menu", "Menu", SVG.cup], ["info", "Info", SVG.info]],
        items: [
          { id: 0, cat: "coffee", name: "Kopi Susu Aren", idr: 22000, usd: 4.5, art: SVG.artLatte, bg: "#2b1b12" },
          { id: 1, cat: "coffee", name: "Matcha Oat Latte", idr: 28000, usd: 5.5, art: SVG.artMatcha, bg: "#14261a" },
          { id: 2, cat: "pastry", name: "Butter Croissant", idr: 19000, usd: 4.0, art: SVG.artCroissant, bg: "#2d1d11" },
          { id: 3, cat: "pastry", name: "Brioche Toast", idr: 25000, usd: 5.0, art: SVG.artToast, bg: "#2a2013" }
        ],
        cartCta: "Cek pesanan →",
        infoRows: [["Jam Buka", "08.00 – 22.00"], ["Pesan", "Scan QR meja"], ["Bayar", "Kasir / QRIS"], ["Lokasi", "Pusat Kota"]],
        tiers: [
          { n: "Menu QR + WA", d: "Menu mobile & keranjang", idr: [750, 1800], usd: [120, 280], t: "1–2 mgg" },
          { n: "Katalog UMKM", d: "Varian & logika ongkir", idr: [1400, 2800], usd: [240, 480], t: "1–3 mgg" },
          { n: "Company Profile", d: "Hingga 6 halaman rapi", idr: [2200, 4500], usd: [380, 780], t: "2–4 mgg" },
          { n: "Web App Custom", d: "Auth, DB, Kanban admin", idr: [7500, 22000], usd: [1200, 3600], t: "6–12 mgg" }
        ]
      },
      pelajar: {
        pill: "Portofolio", icon: SVG.grid, url: "dina.myotis.id", cat: "Pelajar",
        h1: "Satu link yang menonjol.",
        sub: "Portofolio bento rapi & bimbingan siap buat magang atau freelance.",
        name: "Dina Putri", role: "Tersedia · UI & Web",
        stats: [["12", "Proyek"], ["2×", "Finalis"], ["4.9", "Nilai"]],
        dock: [["work", "Karya", SVG.grid], ["skills", "Skill", SVG.spark], ["link", "Tautan", SVG.user]],
        tiles: [
          { t: "Analytics UI", s: "Dashboard · 2026", bg: "linear-gradient(135deg,#2443a8,#0f1838)", note: "Dashboard KPI interaktif dengan React + Tailwind mode gelap/terang." },
          { t: "App Kampus", s: "UX Mobile", bg: "linear-gradient(135deg,#0f6b73,#0d202d)", note: "Prototipe pelacak jadwal & acara dirancang mobile-first di Figma." },
          { t: "Studi Kasus", s: "Sistem Brand", bg: "linear-gradient(135deg,#5b2f8c,#1d1233)", note: "Identitas visual & prototipe interaktif siap untuk daftar magang." },
          { t: "Kit Poster", s: "Kampanye", bg: "linear-gradient(135deg,#8f3e3b,#2b1114)", note: "Template feed modular & deck presentasi lomba." }
        ],
        skills: ["Figma", "React", "Tailwind", "UI Systems", "HTML/CSS", "Prototyping"],
        links: [["GitHub", "github.com/demo"], ["Figma", "figma.com/@demo"], ["CV", "Unduh PDF"]],
        tiers: [
          { n: "Bimbingan 1-on-1", d: "Review kode & layout", idr: [75, 200], usd: [15, 35], t: "1 sesi" },
          { n: "Template Slide", d: "Siap edit Figma / PPT", idr: [100, 300], usd: [25, 65], t: "±1 mgg" },
          { n: "Portofolio Bento", d: "1 halaman ringkas", idr: [150, 400], usd: [35, 90], t: "1–2 mgg" },
          { n: "CV + Studi Kasus", d: "2 proyek mendalam", idr: [280, 650], usd: [60, 140], t: "1–2 mgg" }
        ]
      },
      umum: {
        pill: "Undangan", icon: SVG.spark, url: "raka-eve.myotis.id", cat: "Acara",
        h1: "Undangan yang bikin berkesan.",
        sub: "Countdown, peta, RSVP langsung & pass digital dalam satu link elegan.",
        eyebrow: "SYUKURAN WISUDA", name: "Malam Raka", subEv: "The Atrium Hall · Black & Gold",
        meta: [["HARI", "Sabtu"], ["JAM", "19.00"], ["ACARA", "Dinner"]],
        cd: ["HARI", "JAM", "MNT"],
        tl: [["18.30", "Registrasi & welcome drink"], ["19.00", "Makan malam bersama"], ["21.00", "Toast & sesi foto"]],
        rsvpBtn: "Konfirmasi RSVP →", mapVenue: "The Atrium Hall", mapSub: "12 mnt dari Stasiun Pusat", mapCopy: "Salin",
        rsvpOpts: [["going", "Hadir"], ["maybe", "Mungkin"], ["no", "Absen"]],
        guestLbl: "Tamu", confirmBtn: "Terbitkan pass", ticketTag: "DEMO PASS · TIKET",
        gal: [["Venue", "linear-gradient(145deg,#662644,#240e1a)"], ["Dinner", "linear-gradient(145deg,#5e3a20,#1c110b)"], ["Toast", "linear-gradient(145deg,#4f2a57,#160d1c)"], ["Malam", "linear-gradient(145deg,#2c3e59,#101724)"]],
        dock: [["home", "Info", SVG.cal], ["map", "Peta", SVG.pin], ["rsvp", "RSVP", SVG.check], ["gal", "Foto", SVG.img]],
        tiers: [
          { n: "Undangan Digital", d: "Countdown, peta & share", idr: [200, 500], usd: [40, 95], t: "±1 mgg" },
          { n: "Bio / CV Online", d: "Hub profil & tautan", idr: [300, 800], usd: [55, 140], t: "1–2 mgg" },
          { n: "Halaman RSVP", d: "Tiket, galeri & rekap", idr: [500, 1200], usd: [95, 220], t: "1–2 mgg" },
          { n: "Web + Cetak", d: "Web + kartu siap cetak", idr: [750, 1600], usd: [140, 300], t: "2–3 mgg" }
        ]
      }
    }
  }
};


export const MARK="<symbol id=\"mark\" viewBox=\"320 437 960 534\">\n    <path fill=\"var(--l1)\" d=\"M320 440 643 612 671 657 644 716 606 654 363 524ZM1280 439 1237 524 994 654 800 971 707 820 734 762 800 868 957 612ZM800 437 903 656 869 711 800 564 744 684H824L849 738H719L633 922 554 963ZM953 766 1046 963 967 922 920 821Z\"/>\n    <path fill=\"var(--l2)\" d=\"M385 567 574 668 551 716 426 650ZM449 693 539 741 507 808ZM596 686 629 740 553 899 523 839ZM1215 566 1173 650 1049 716 1026 668ZM1151 692 1093 808 1061 741ZM1004 686 1077 839 1047 899 971 740Z\"/>\n  </symbol>";
export {CONFIG,PROJECTS,SVG,T};
