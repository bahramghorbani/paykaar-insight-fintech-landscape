const STORAGE_KEY = "paykaar-fintech-landscape-v1";

const palette = ["#8d9f2c", "#d59a20", "#5f68d8", "#d76578", "#c8494d", "#8a55cf", "#2b9272", "#d0792f", "#2e9fa5", "#b83ab0", "#43a63d", "#3197bf"];

const seedSections = [
  {
    id: "beta-neobank",
    title: "بتابانک و نئوبانک",
    color: palette[0],
    description: "بتابانک‌ها و نئوبانک‌ها در حوزه بانکداری دیجیتال.",
    metrics: [
      { label: "تعداد کل کاربران یکتا", value: "۲۰ تا ۲۳ میلیون نفر", numeric: 23 },
      { label: "رسوب مانده حساب", value: "۱۰۰ تا ۱۱۰ هزار میلیارد تومان", numeric: 110 }
    ],
    groups: [
      { title: "بتابانک", note: "زیرمجموعه بانک‌های کلاسیک تحت مجوز بانکداری بانک مادر.", companies: ["امیدبانک", "بانکینو", "کیوبانک", "باجت", "باران", "سپینو", "ویپاد", "بلو", "متابانک", "فرازبانک", "سیبانک", "فرارفاه", "توبانک"] },
      { title: "نئوبانک", note: "شرکت‌های فناوری‌محور تحت مجوز بانکداری شریک تجاری.", companies: ["فوربیکس", "جهش", "بانکت"] },
      { title: "نئوبانک کودک و نوجوان", note: "نئوبانک‌های متمرکز بر جامعه هدف کودک و نوجوان.", companies: ["بانکیدو", "کیوکیدز", "زیپاد", "بلوجونیور"] }
    ]
  },
  {
    id: "gold",
    title: "خریدوفروش آنلاین طلا",
    color: palette[1],
    description: "پلتفرم خریدوفروش آنلاین، نگهداری و تحویل فیزیکی طلا.",
    metrics: [
      { label: "تعداد کل کاربران ثبت‌نامی یکتا", value: "۱۰ میلیون", numeric: 10 },
      { label: "حجم ذخیره طلا در بانک کارگشایی", value: "۱.۹ تن", numeric: 1.9 }
    ],
    groups: [{ title: "شرکت‌ها", companies: ["وال‌گلد", "طلاسی", "طلای دیجیتال دیجی‌کالا", "داریک", "اینوی", "طلاین", "میلی", "۲۷+", "همراه گلد", "کیف طلا", "تکنوگلد", "بازار", "گلدیکا", "ملی‌گلد"] }]
  },
  {
    id: "intl-pay",
    title: "پرداخت آنلاین بین‌المللی",
    color: palette[2],
    description: "سایت و پلتفرم‌های واسط پرداخت و انتقال بین‌المللی وجه برای افراد و کسب‌وکارها.",
    metrics: [
      { label: "تعداد کاربران فعال یکتا", value: "۲ میلیون", numeric: 2 },
      { label: "حجم تراکنش بازیگران جامع", value: "۲۵ تا ۳۰ هزار میلیارد تومان", numeric: 30 }
    ],
    groups: [{ title: "شرکت‌ها", companies: ["زیماپی", "آسان کارت", "نوین پرداخت", "اول پرداخت", "کافه ارز", "تهران پیمنت", "نیک پرداخت", "ایرانیکارت", "۱۵+", "۲۰ پیمنت", "مالتینا پی", "دانش پرداخت", "آریاپی", "تراپی", "ارزکردیت", "میهن پرداخت"] }]
  },
  {
    id: "api",
    title: "تجمیع‌کنندگان API مالی",
    color: palette[3],
    description: "پلتفرم‌های تجمیع، توسعه، مدیریت و یکپارچه‌سازی با تمرکز بر APIهای مالی.",
    metrics: [
      { label: "تعداد کسب‌وکارهای خدمت‌گیرنده", value: "۵+ هزار", numeric: 5 },
      { label: "نرخ رشد اندازه بازار", value: "۳۰٪ تا ۵۰٪", numeric: 50 }
    ],
    groups: [{ title: "شرکت‌ها", companies: ["ست‌پی", "زحل", "پادیوم", "API Console", "آی‌تی‌هاب", "آیتول بیزینس", "آسان", "آرک", "ویرا", "ونش", "کبالت", "فینوتک", "فراز", "فرابوم", "سیتاد", "سنیاد"] }]
  },
  {
    id: "asset",
    title: "پلتفرم آنلاین دارایی",
    color: palette[4],
    description: "پلتفرم آنلاین دارایی برای خرید، فروش، سرمایه‌گذاری و نگهداری دارایی برای کاربران.",
    metrics: [
      { label: "دارایی تحت سرپرستی پلتفرم‌های تجمیع‌کننده", value: "۶+ هزار میلیارد تومان", numeric: 6 },
      { label: "دارایی تحت مدیریت پلتفرم‌های گروه‌های مالی", value: "۶۱۸+ هزار میلیارد تومان", numeric: 618 }
    ],
    groups: [
      { title: "گروه‌های مالی - موبایل", companies: ["کیان دیجیتال", "فارابی زون", "قله دماوند", "فیروزه دیجیتال", "نیپ مارکت", "آگاه من", "کاریزما", "آی‌بی‌شاپ", "مفید اپ"] },
      { title: "گروه‌های مالی - دسکتاپ", companies: ["پاداش", "تأمین سرمایه امید", "تأمین سرمایه بانک مسکن", "تأمین سرمایه لوتوس پارسیان"] },
      { title: "پلتفرم‌های تجمیع‌کننده", companies: ["پادین", "بینوست", "بلوط", "رسام", "صراف", "ازکی سرمایه", "الگو رک"] }
    ]
  },
  {
    id: "payyar",
    title: "پرداخت‌یاری",
    color: palette[5],
    description: "ارائه‌دهندگان خدمات پرداخت غیرمستقیم با هدف تسهیل اتصال پذیرندگان به شبکه الکترونیک پرداخت کشور.",
    metrics: [
      { label: "تعداد تراکنش‌های خرید اینترنتی پرداخت‌یارها", value: "۱۸۹ میلیون", numeric: 189 },
      { label: "حجم تراکنش‌های خرید اینترنتی پرداخت‌یارها", value: "۲۷۰ هزار میلیارد تومان", numeric: 270 }
    ],
    groups: [{ title: "شرکت‌ها", companies: ["آقای پرداخت", "پی‌استار", "پی‌پینگ", "تومن", "وندار", "زیبال", "جیبت", "زرین‌پال", "سپرده", "پارس‌پال", "پاناپال", "جیبیمو", "بیت‌پی", "ایران درگاه", "نوین‌پال", "ایران پی‌مکس", "۳۷+", "نوینو پی", "پل کارت", "سایا پی"] }]
  },
  {
    id: "lending",
    title: "تسهیلات‌یاری",
    color: palette[6],
    description: "ارائه اعتبار و وام آنلاین برای خرید کالا و شبکه‌های پذیرندگی.",
    metrics: [
      { label: "تعداد وام اعطایی", value: "۶۷۰+ هزار", numeric: 670 },
      { label: "حجم وام اعطایی", value: "۳۷ هزار میلیارد تومان", numeric: 37 }
    ],
    groups: [
      { title: "کارت خرید کالا", companies: ["قسطا", "لندو"] },
      { title: "وام آنلاین در شبکه پذیرندگی", companies: ["جی‌اس‌ام پی", "اسنپی‌پی", "تارا", "ازکی‌وام", "دیجی‌پی", "مانیسا", "۷+", "نسیبا", "بالون", "ونسی", "تکنوپی", "دیجی‌شهر"] }
    ]
  },
  {
    id: "crowd",
    title: "سکوی تأمین مالی جمعی",
    color: palette[7],
    description: "بستر آنلاین جذب سرمایه از سرمایه‌گذاران حقیقی و حقوقی برای پروژه‌ها و کسب‌وکارها.",
    metrics: [
      { label: "تعداد طرح‌های ثبت‌شده", value: "۷۷۶", numeric: 776 },
      { label: "حجم کل سرمایه جذب‌شده", value: "۱۲.۸ هزار میلیارد تومان", numeric: 12.8 }
    ],
    groups: [{ title: "شرکت‌ها", companies: ["اسمارت فاندینگ", "حلال فاند", "کارن کراد", "دونگی", "ایساتیس کراد", "نوین کراد", "آی‌بی‌کراد", "هم‌آفرین", "۲۷+", "مهربانه", "ایفا", "آیفاند", "اینوستوران", "کاریزما کراد", "زیما", "پولسار"] }]
  },
  {
    id: "crypto",
    title: "تبادل رمزارز",
    color: palette[8],
    description: "پلتفرم خرید، فروش، سرمایه‌گذاری و نگهداری رمزارزها برای کاربران.",
    metrics: [
      { label: "تعداد کاربران ایرانی دارای رمزارز", value: "۱۵ میلیون", numeric: 15 },
      { label: "حجم معاملات سالانه پلتفرم‌های داخلی", value: "۲,۰۰۰ تا ۲,۵۰۰ هزار میلیارد تومان", numeric: 2500 },
      { label: "دامنه معاملات", value: "P2P و OTC", numeric: 0 }
    ],
    groups: [{ title: "شرکت‌ها", companies: ["تترلند", "تبدیل", "رمزینکس", "آبان تتر", "بیت‌پین", "والکس", "نوبیتکس", "پول نو", "اوکی اکسچنج", "بیت ۲۴", "بیت‌برگ", "کیف پول من", "او ام پی فینکس", "اکسکوینو", "۲۸۱+", "ارزینجا", "هیتوبیت", "سرمایکس", "بیت‌مکس", "اکسیر"] }]
  },
  {
    id: "superapp",
    title: "سوپراپلیکیشن مالی",
    color: palette[9],
    description: "اپلیکیشن‌های مالی جامع یا پرداخت‌محور با خدمات پرداخت، بانکی محدود، اعتبار، بیمه و خدمات غیرمالی.",
    metrics: [
      { label: "تعداد کل کاربران ثبت‌نامی یکتا", value: "۴۵ تا ۵۰ میلیون", numeric: 50 },
      { label: "حجم تراکنش‌ها", value: "۳,۰۰۰ هزار میلیارد تومان", numeric: 3000 }
    ],
    groups: [
      { title: "پرداخت‌محور", companies: ["پی‌پاد", "آی‌کاپ", "۱۵+", "قبضینو"] },
      { title: "جامع", companies: ["اوانو", "تاپ", "۷۲۴", "۷۸۰", "همراه کارت", "آپ", "۶+", "ستاره یک", "صاپ", "سکه", "دیجی‌پی", "ایوا"] }
    ]
  },
  {
    id: "bnpl",
    title: "BNPL",
    color: palette[10],
    description: "پلتفرم ارائه‌دهنده اعتبار، معمولاً بدون کارمزد و مبتنی بر شبکه پذیرندگی اختصاصی.",
    metrics: [
      { label: "تعداد تراکنش", value: "۴۰ میلیون", numeric: 40 },
      { label: "حجم اعتبار مصرف‌شده", value: "۷۵ هزار میلیارد تومان", numeric: 75 },
      { label: "مدل‌های ذکرشده", value: "B2C و B2B2C", numeric: 0 }
    ],
    groups: [{ title: "شرکت‌ها", companies: ["داریک", "ازکی‌وام", "کیپاپی", "دیجی‌پی", "تارا", "اسنپی‌پی", "۲+", "زرین‌پلاس", "دکتری‌پی", "ثمین‌پی", "مینی‌پی", "ترپ‌پی"] }]
  },
  {
    id: "insurance",
    title: "بازارگاه آنلاین بیمه",
    color: palette[11],
    description: "پلتفرم مقایسه، انتخاب و خرید آنلاین بیمه.",
    metrics: [
      { label: "تعداد خریداران آنلاین بیمه", value: "۴+ میلیون", numeric: 4 },
      { label: "حجم فروش بیمه‌نامه", value: "۱۶ هزار میلیارد تومان", numeric: 16 }
    ],
    groups: [{ title: "شرکت‌ها", companies: ["اسنپ بیمه", "همیاد کیان (آیتول)", "آسان بیمه (آپ)", "بیمه دات‌کام", "بیمه بازار", "ازکی", "پاسار بیمه", "آی بیمه", "بیمه سی", "بیمه شو", "کاریزما بیمه", "دال", "۱۹+", "بیمه تایم", "بیمه بای", "مرکز بیمه", "راهنمای بیمه", "بیمیک"] }]
  }
];

let sections = loadSections();
let activeSectionId = sections[0].id;
let searchTerm = "";
let activeFilter = "all";

const $ = (selector) => document.querySelector(selector);

function loadSections() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : structuredClone(seedSections);
  } catch {
    return structuredClone(seedSections);
  }
}

function persist() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(sections));
  $("#saveState").textContent = "آخرین تغییر ذخیره شد";
  setTimeout(() => ($("#saveState").textContent = "ذخیره محلی فعال است"), 1400);
}

function countCompanies(section) {
  return section.groups.reduce((sum, group) => sum + group.companies.length, 0);
}

function allCompanies() {
  return sections.flatMap((section) => section.groups.flatMap((group) => group.companies.map((company) => ({ section, group, company }))));
}

function firstLetters(name) {
  return name.replace(/[()]/g, "").trim().slice(0, 2);
}

function renderHero() {
  const totalCompanies = allCompanies().length;
  const totalMetrics = sections.reduce((sum, section) => sum + section.metrics.length, 0);
  const biggestMarket = Math.max(...sections.flatMap((section) => section.metrics.map((metric) => metric.numeric || 0)));
  const tiles = [
    ["۱۲", "صنعت اصلی گزارش"],
    [totalCompanies.toLocaleString("fa-IR"), "شرکت و بازیگر استخراج‌شده"],
    [totalMetrics.toLocaleString("fa-IR"), "شاخص آماری قابل نمایش"],
    [biggestMarket.toLocaleString("fa-IR"), "بزرگ‌ترین مقدار عددی ثبت‌شده"]
  ];
  $("#heroStats").innerHTML = tiles.map(([value, label]) => `<div class="stat-tile"><strong>${value}</strong><span>${label}</span></div>`).join("");
  $("#sectionCount").textContent = `${sections.length.toLocaleString("fa-IR")} بخش`;
}

function renderNav() {
  $("#sectionNav").innerHTML = sections.map((section) => `
    <button class="${section.id === activeSectionId ? "active" : ""}" data-section="${section.id}" style="--section-color:${section.color}">
      <span>${section.title}</span>
      <span class="nav-dot"></span>
    </button>
  `).join("");
}

function renderBarChart() {
  const rows = sections
    .map((section) => ({ section, value: Math.max(...section.metrics.map((metric) => metric.numeric || 0)) }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 8);
  const max = Math.max(...rows.map((row) => row.value));
  $("#barChart").innerHTML = rows.map(({ section, value }) => `
    <div class="bar-row" style="--section-color:${section.color}">
      <span>${section.title}</span>
      <span class="bar-track"><span class="bar-fill" style="--value:${Math.max(5, (value / max) * 100)}%"></span></span>
      <strong>${value.toLocaleString("fa-IR")}</strong>
    </div>
  `).join("");
}

function renderRadialChart() {
  const total = allCompanies().length || 1;
  let start = 0;
  const stops = sections.map((section) => {
    const portion = (countCompanies(section) / total) * 100;
    const segment = `${section.color} ${start}% ${start + portion}%`;
    start += portion;
    return segment;
  });
  $("#radialChart").innerHTML = `<div class="donut" data-label="${total.toLocaleString("fa-IR")}\nشرکت" style="--donut:${stops.join(",")}"></div>`;
}

function sectionMatches(section) {
  const term = searchTerm.trim();
  const haystack = [
    section.title,
    section.description,
    ...section.metrics.flatMap((metric) => [metric.label, metric.value]),
    ...section.groups.flatMap((group) => [group.title, ...(group.companies || [])])
  ].join(" ");
  if (term && !haystack.includes(term)) return false;
  if (activeFilter === "large" && countCompanies(section) < 18) return false;
  if (activeFilter === "metrics" && section.metrics.length === 0) return false;
  return true;
}

function renderSections() {
  const visible = sections.filter(sectionMatches);
  $("#sectionsGrid").innerHTML = visible.map((section, index) => `
    <article id="${section.id}" class="section-card" style="--section-color:${section.color}; animation-delay:${index * 35}ms">
      <header>
        <div>
          <h3>${section.title}</h3>
          <p>${section.description}</p>
        </div>
        <div class="stat-tile">
          <strong>${countCompanies(section).toLocaleString("fa-IR")}</strong>
          <span>شرکت‌ها</span>
        </div>
      </header>
      <div class="metric-grid">
        ${section.metrics.map((metric) => `<div class="metric"><strong>${metric.value}</strong><span>${metric.label}</span></div>`).join("")}
      </div>
      ${section.groups.map((group) => `
        <div class="subgroup">
          <span class="subgroup-title">${group.title}</span>
          <div class="company-cloud">
            ${group.companies.map((company) => `
              <span class="company-chip">
                <span class="logo-token">${firstLetters(company)}</span>
                ${company}
              </span>
            `).join("")}
          </div>
        </div>
      `).join("")}
    </article>
  `).join("") || `<div class="section-card"><h3>نتیجه‌ای پیدا نشد</h3><p>عبارت جست‌وجو یا فیلتر را تغییر دهید.</p></div>`;
}

function renderAdminControls() {
  $("#sectionSelect").innerHTML = sections.map((section) => `<option value="${section.id}">${section.title}</option>`).join("");
  renderAdminList();
}

function renderAdminList() {
  $("#adminList").innerHTML = sections.map((section) => `
    <div class="admin-item" style="--section-color:${section.color}">
      <div>
        <strong>${section.title}</strong>
        <small>${countCompanies(section).toLocaleString("fa-IR")} شرکت</small>
      </div>
      <span class="nav-dot"></span>
    </div>
    ${section.groups.flatMap((group, groupIndex) => group.companies.map((company, companyIndex) => `
      <div class="admin-item">
        <div>
          <strong>${company}</strong>
          <small>${section.title} / ${group.title}</small>
        </div>
        <button class="delete-button" data-delete="${section.id}|${groupIndex}|${companyIndex}">حذف</button>
      </div>
    `)).join("")}
  `).join("");
}

function renderAll() {
  renderHero();
  renderNav();
  renderBarChart();
  renderRadialChart();
  renderSections();
  renderAdminControls();
}

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-view]");
  if (viewButton) {
    document.querySelectorAll("[data-view]").forEach((button) => button.classList.remove("active"));
    viewButton.classList.add("active");
    document.body.classList.toggle("admin-open", viewButton.dataset.view === "admin");
  }

  const navButton = event.target.closest("[data-section]");
  if (navButton) {
    activeSectionId = navButton.dataset.section;
    renderNav();
    document.getElementById(activeSectionId)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  const filterButton = event.target.closest("[data-filter]");
  if (filterButton) {
    document.querySelectorAll("[data-filter]").forEach((button) => button.classList.remove("selected"));
    filterButton.classList.add("selected");
    activeFilter = filterButton.dataset.filter;
    renderSections();
  }

  const deleteButton = event.target.closest("[data-delete]");
  if (deleteButton) {
    const [sectionId, groupIndex, companyIndex] = deleteButton.dataset.delete.split("|");
    const section = sections.find((item) => item.id === sectionId);
    section.groups[Number(groupIndex)].companies.splice(Number(companyIndex), 1);
    persist();
    renderAll();
  }
});

$("#searchInput").addEventListener("input", (event) => {
  searchTerm = event.target.value;
  renderSections();
});

$("#companyForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const section = sections.find((item) => item.id === $("#sectionSelect").value);
  const subgroupTitle = $("#subgroupInput").value.trim() || "شرکت‌ها";
  const company = $("#companyInput").value.trim();
  if (!section || !company) return;
  let group = section.groups.find((item) => item.title === subgroupTitle);
  if (!group) {
    group = { title: subgroupTitle, companies: [] };
    section.groups.push(group);
  }
  group.companies.unshift(company);
  $("#companyInput").value = "";
  persist();
  renderAll();
});

$("#resetData").addEventListener("click", () => {
  sections = structuredClone(seedSections);
  activeSectionId = sections[0].id;
  persist();
  renderAll();
});

renderAll();
