const projects = [
  {cat:"business", featured:true, grad:"linear-gradient(92deg,#ff5f9e,#ff9a5a)", tag:"Featured · Business system",
   title:"King Travel · Franchise Ledger",
   desc:"A franchise ledger portal for King Travel & Tours and its network of ~366 franchise shops across Myanmar. Each shop sees only its own ledger and commission share, while the owner manages bus companies, routes, per-seat commission splits, and payment proofs. Bookings also come in through a Telegram bot flow (company → route → passenger → seat numbers) with automatic seat counting.",
   tech:["Flutter","Firebase Firestore","Telegram Bot API","GitHub Pages"],
   links:[["Live site","https://kingtraveltours.dpdns.org"],["GitHub","https://github.com/King-Travel-Tours/king-travel-web"]]},
  {cat:"business", featured:true, grad:"linear-gradient(92deg,#7c5cff,#22d3ee)", tag:"Featured · Business system",
   title:"StoreApp · POS, Inventory & Vendors",
   desc:"A full store and restaurant management system: POS with barcode/Product ID search, discount, payment methods, table and hold/recall bills, plus inventory with stock movements and low-stock alerts, vendors, purchase orders received into stock, customers, expenses, sales history with void, and date-range reports with CSV export. Products follow a real retail data structure (group, category, barcode, Product ID, vendor, cost, selling price, margin, SOH) with XLSX import, and kitchen/bar/receipt printing is routed manually per product.",
   tech:["Python","PyQt6","SQLite","openpyxl","ESC/POS Printing"],
   links:[["GitHub","https://github.com/PyaaeSoneHtoo/store_app"]]},
  {cat:"automation", featured:true, grad:"linear-gradient(92deg,#0b3d5c,#c9a227)", tag:"Featured · AI · RAG Bot",
   title:"UAE Law Guide · Telegram RAG Bot",
   desc:"A Telegram bot that answers UAE law questions from 122 official law documents (8,259 indexed chunks) covering federal law, all 7 emirates and Dubai RTA — labour, rent, visa, family, business, tax and traffic fines. Answers are grounded in the retrieved law text with law/article citations: Gemini only fixes spelling, translates and rephrases, it never supplies the facts. Supports 11 languages (including Burmese), topic buttons, gratuity / rent / overstay / speeding calculators, and voice & photo questions, with a 10-questions-per-day rate limit. Runs 24/7 on Oracle Cloud Always Free. A legal information guide — not a lawyer and not legal advice.",
   tech:["Python","TF-IDF RAG","Gemini","Telegram Bot API","Oracle Cloud"],
   links:[["Try the bot","https://t.me/UAE_Law_Guide_AI"]]},
  {cat:"automation", grad:"linear-gradient(92deg,#ffd166,#ff5f9e)", tag:"Automation · AI",
   title:"Video Pipeline Suite",
   desc:"An all-in-one Myanmar-first desktop video workflow application and product portal. Automates downloading from Telegram (including save-restricted channels) and YouTube up to 4K, AI intro ad detection and cutting via Gemini/DeepSeek/Local LLM, smart batch renaming, Telegram Channel Studio scheduling, Playwright-based TikTok uploading, and hardware-locked licensing.",
   tech:["Python","PyQt6","Telethon","Gemini AI","Playwright","FFmpeg"],
   links:[["Live site","https://videopipeline.myanmardev.com/"],["GitHub","https://github.com/vibecode-ting/videopipeline"]]},
  {cat:"apps", grad:"linear-gradient(92deg,#22d3ee,#34d399)", tag:"App · Media",
   title:"SoundFetch · YT Music Suite",
   desc:"A cross-platform high-fidelity YouTube music downloader and converter. Features automated ID3/M4A/FLAC metadata tagging, HD album art embedding, and dual interface modes: a modern CustomTkinter Desktop GUI and a Spotify-inspired Web Dashboard with real-time SSE progress streaming and in-browser playback.",
   tech:["Python","yt-dlp","FFmpeg","CustomTkinter","Flask","Mutagen"],
   links:[["GitHub","https://github.com/PyaaeSoneHtoo/YT_Music_Downloader"]]},
  {cat:"automation", grad:"linear-gradient(92deg,#7c5cff,#ff5f9e)", tag:"Automation",
   title:"Telegram Super",
   desc:"An advanced Telegram automation and management tool. Streamlines group management and automates repetitive administrative tasks for large communities.",
   tech:["Kotlin","Telegram API","Automation"],
   links:[["GitHub","https://github.com/PyaaeSoneHtoo/Telegram-Super"]]},
  {cat:"apps", grad:"linear-gradient(92deg,#ff9a5a,#ffd166)", tag:"App · Realtime",
   title:"Firebase Chat App",
   desc:"A modern, sleek desktop chat application utilizing PyQt6 for the GUI and Firebase for real-time messaging and user authentication. Features custom, clean UI elements and dynamic state updates.",
   tech:["Python","PyQt6","Firebase","Realtime DB"],
   links:[["GitHub","https://github.com/PyaaeSoneHtoo/Chatting_with_Firebase"]]},
  {cat:"automation", grad:"linear-gradient(92deg,#34d399,#22d3ee)", tag:"Automation",
   title:"Telegram Manager",
   desc:"A Python-based utility for managing Telegram bots and channels. Designed for efficiency and ease of use when handling multiple Telegram assets.",
   tech:["Python","Telegram Bot API"],
   links:[["GitHub","https://github.com/PyaaeSoneHtoo/Telegram_Manager"]]},
  {cat:"apps", grad:"linear-gradient(92deg,#ff5f9e,#7c5cff)", tag:"App · Games",
   title:"MiniGame Collection",
   desc:"A fun and interactive collection of mini-games built entirely with Python. Demonstrates logic implementation, game loops, and basic user interactions.",
   tech:["Python","Game Logic"],
   links:[["GitHub","https://github.com/PyaaeSoneHtoo/MiniGame"]]}
];

const jobs = [
  {role:"Barista / PIC", org:"Master Catering Service LLC, Dubai", date:"June 2026 – Present", points:[
    "Prepare and serve handcrafted espresso-based beverages and specialty coffees following exact recipes and presentation standards.",
    "Operate, calibrate and maintain commercial espresso machines, grinders and brewing equipment.",
    "Deliver warm, engaging customer service in a high-volume hospitality environment, managing rush hours efficiently.",
    "Handle cash and POS transactions accurately, with daily register balancing.",
    "Monitor stock levels for beans, milk, syrups and supplies, coordinating refills to prevent shortages.",
    "Follow food safety and hygiene guidelines; assist with event setups and catering functions.",
    "Build strong customer rapport by recommending signature beverages and seasonal selections."]},
  {role:"Cashier & Clerk", org:"Circle K, U.A.E", date:"October 2023 – November 2025", points:[
    "Ensured customer satisfaction through greeting, explaining products, and building customer loyalty.",
    "Handled cash transactions, maintained accurate records, and balanced the cash register at the end of each shift.",
    "Promoted products and services through effective sales techniques and customer engagement.",
    "Managed inventory, restocked shelves, and maintained a clean and organized store environment.",
    "Collaborated with team members to achieve sales targets and maintain store standards.",
    "Processed invoices and maintained accurate financial records.",
    "Received positive feedback from customers and supervisors for outstanding service and teamwork."]},
  {role:"Marketing & Sales Representative", org:"King Travel & Tours, Yangon", date:"October 2016 – September 2022", points:[
    "Identified retail partners to sell ticket services and promotional packages.",
    "Managed stock refills for partner stores and efficiently collected revenue from sales.",
    "Created and implemented marketing campaigns to promote travel packages and services.",
    "Conducted market research to identify new opportunities and trends.",
    "Built and maintained strong relationships with clients and partners to drive sales growth.",
    "Collaborated with the sales team to achieve monthly and quarterly sales targets.",
    "Utilized CRM software to track customer interactions and sales performance.",
    "Received recognition for outstanding sales performance and customer service excellence."]},
  {role:"IT Support & Office Assistant", org:"Nayan International College, Yangon", date:"June 2014 – August 2016", points:[
    "Set up and maintained technical equipment including printers, projectors, and office networks.",
    "Troubleshot system issues, scheduled classes, and organized critical office documents.",
    "Provided technical support to staff and students, resolving hardware and software issues efficiently.",
    "Managed office supplies and inventory, ensuring the smooth operation of daily activities.",
    "Maintained accurate records of IT assets and office documentation.",
    "Collaborated with the IT team to implement new technologies and improve existing systems."]}
];


// render projects as bento tiles (featured = wide)
const grid = document.getElementById("projectsGrid");
grid.innerHTML = projects.map(p => `
  <article class="tile proj reveal ${p.featured ? "wide" : "wide"}" data-cat="${p.cat}">
    <span class="tag">${p.tag}</span>
    <h3>${p.title}</h3>
    <p>${p.desc}</p>
    <div class="chips">${p.tech.map(t => `<span>${t}</span>`).join("")}</div>
    <div class="links">${p.links.map(([label, url]) => `<a href="${url}" target="_blank" rel="noopener">${label} ↗</a>`).join("")}</div>
  </article>`).join("");

// render experience
document.getElementById("jobsTile").innerHTML = jobs.map(j => `
  <div class="job">
    <div class="job-head"><strong>${j.role}</strong><span>${j.date}</span></div>
    <p class="org">${j.org}</p>
    <ul>${j.points.slice(0,3).map(x => `<li>${x}</li>`).join("")}</ul>
    <ul class="more">${j.points.slice(3).map(x => `<li>${x}</li>`).join("")}</ul>
    ${j.points.length > 3 ? `<button class="t-toggle">Show more <i class="fas fa-chevron-down"></i></button>` : ""}
  </div>`).join("");
document.querySelectorAll(".t-toggle").forEach(btn => btn.addEventListener("click", () => {
  const job = btn.closest(".job"), open = job.classList.toggle("open");
  btn.innerHTML = open ? `Show less <i class="fas fa-chevron-up"></i>` : `Show more <i class="fas fa-chevron-down"></i>`;
}));

// filters
document.getElementById("filters").addEventListener("click", e => {
  const btn = e.target.closest(".filter"); if (!btn) return;
  document.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === btn));
  const f = btn.dataset.filter;
  document.querySelectorAll(".proj").forEach(card =>
    card.classList.toggle("hide", f !== "all" && card.dataset.cat !== f));
});

// mobile menu
const navLinks = document.getElementById("navLinks");
document.getElementById("menuBtn").addEventListener("click", () => navLinks.classList.toggle("open"));
navLinks.addEventListener("click", () => navLinks.classList.remove("open"));

// reveal on scroll
const io = new IntersectionObserver(es => es.forEach(e => {
  if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
}), {threshold:.1});
document.querySelectorAll(".reveal").forEach(el => io.observe(el));
