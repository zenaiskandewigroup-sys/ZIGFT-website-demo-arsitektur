import fs from "node:fs";
import path from "node:path";
import CLIENT from "./client.config.js";

const template = fs.readFileSync("./index.template.html", "utf8");
const esc = (v="") => String(v).replace(/[&<>"']/g, c => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[c]));
const attr = esc;
const list = (items, fn) => (items || []).map(fn).join("");

const navDesktop = list(CLIENT.navigation.items, x => `<a href="${attr(x.href)}">${esc(x.label)}</a>`);
const navMobile = list(CLIENT.navigation.items, x => `<a href="${attr(x.href)}">${esc(x.label)}</a>`);
const projects = list(CLIENT.portfolio.items, (x,i) => `
<article class="project"><div class="photo project-photo"><img src="${attr(x.image)}" alt="${attr(x.alt || x.title)}" loading="lazy"></div>
<div class="project-meta"><div><h3>${esc(x.title)}</h3><p>${esc(x.type)} · ${esc(x.location)}</p></div><span>${esc(x.year)}</span></div></article>`);
const services = list(CLIENT.services.items, (x,i) => `
<article class="service"><span class="service-num">${esc(x.number || String(i+1).padStart(2,"0"))}</span><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p><span class="service-arrow">↗</span></article>`);
const steps = list(CLIENT.process.steps, x => `
<article class="step"><span class="step-num">${esc(x.number)}</span><h3>${esc(x.title)}</h3><p>${esc(x.description)}</p></article>`);
const facts = list(CLIENT.about.facts, x => `<div class="fact"><strong>${esc(x.value)}</strong><span>${esc(x.label)}</span></div>`);
const paragraphs = list(CLIENT.about.paragraphs, x => `<p>${esc(x)}</p>`);
const options = arr => list(arr, x => `<option>${esc(x)}</option>`);

const values = {
  THEME_COLOR: CLIENT.seo.themeColor || CLIENT.theme.background,
  SEO_TITLE: CLIENT.seo.title, SEO_DESCRIPTION: CLIENT.seo.description,
  CANONICAL_URL: CLIENT.seo.canonicalUrl, BRAND_NAME: CLIENT.brand.name,
  OG_TITLE: CLIENT.seo.ogTitle || CLIENT.seo.title,
  OG_DESCRIPTION: CLIENT.seo.ogDescription || CLIENT.seo.description,
  OG_IMAGE: CLIENT.seo.ogImage, OG_IMAGE_ALT: CLIENT.seo.ogImageAlt || CLIENT.brand.name,
  TWITTER_CARD: CLIENT.seo.twitterCard || "summary_large_image",
  BG: CLIENT.theme.background, SURFACE: CLIENT.theme.surface, INK: CLIENT.theme.ink,
  MUTED: CLIENT.theme.muted, ACCENT: CLIENT.theme.accent, LINE: CLIENT.theme.line, DARK: CLIENT.theme.dark,
  DEMO_RIBBON: CLIENT.demo.ribbonText, LOGO: CLIENT.brand.logo,
  BRAND_DESCRIPTOR: CLIENT.brand.descriptor, NAV_ITEMS: navDesktop, MOBILE_NAV_ITEMS: navMobile,
  NAV_CTA: CLIENT.navigation.cta,
  HERO_EYEBROW: CLIENT.hero.eyebrow, HERO_LINE1: CLIENT.hero.line1, HERO_LINE2: CLIENT.hero.line2,
  HERO_DESCRIPTION: CLIENT.hero.description, HERO_PRIMARY: CLIENT.hero.primaryCta,
  HERO_SECONDARY: CLIENT.hero.secondaryCta, HERO_NOTE: CLIENT.hero.note,
  HERO_IMAGE: CLIENT.hero.image, HERO_ALT: CLIENT.hero.imageAlt, HERO_LABEL: CLIENT.hero.imageLabel, HERO_INDEX: CLIENT.hero.index,
  ABOUT_IMAGE: CLIENT.about.image, ABOUT_ALT: CLIENT.about.imageAlt, ABOUT_EYEBROW: CLIENT.about.eyebrow,
  ABOUT_TITLE: CLIENT.about.title, ABOUT_PARAGRAPHS: paragraphs, ABOUT_SIGNATURE: CLIENT.about.signature, ABOUT_FACTS: facts,
  PORTFOLIO_EYEBROW: CLIENT.portfolio.eyebrow, PORTFOLIO_TITLE: CLIENT.portfolio.title,
  PORTFOLIO_INTRO: CLIENT.portfolio.intro, PROJECTS: projects,
  SERVICES_EYEBROW: CLIENT.services.eyebrow, SERVICES_TITLE: CLIENT.services.title,
  SERVICES_INTRO: CLIENT.services.intro, SERVICES: services,
  PROCESS_EYEBROW: CLIENT.process.eyebrow, PROCESS_TITLE: CLIENT.process.title,
  PROCESS_INTRO: CLIENT.process.intro, PROCESS_STEPS: steps,
  PHILOSOPHY_EYEBROW: CLIENT.philosophy.eyebrow, PHILOSOPHY_QUOTE: CLIENT.philosophy.quote,
  PHILOSOPHY_NOTE: CLIENT.philosophy.note,
  INQUIRY_EYEBROW: CLIENT.inquiry.eyebrow, INQUIRY_TITLE: CLIENT.inquiry.title,
  INQUIRY_DESCRIPTION: CLIENT.inquiry.description, FORM_SUBMIT: CLIENT.inquiry.submitText,
  FORM_NOTE: CLIENT.inquiry.note, FORM_SERVICES: options(CLIENT.inquiry.services),
  FORM_BUDGETS: options(CLIENT.inquiry.budgets),
  FORM_NAME_LABEL: CLIENT.form.nameLabel, FORM_EMAIL_LABEL: CLIENT.form.emailLabel,
  FORM_PHONE_LABEL: CLIENT.form.phoneLabel, FORM_PROJECT_LABEL: CLIENT.form.projectLabel,
  FORM_SERVICE_LABEL: CLIENT.form.serviceLabel, FORM_BUDGET_LABEL: CLIENT.form.budgetLabel,
  FORM_MESSAGE_LABEL: CLIENT.form.messageLabel, FORM_MESSAGE_PLACEHOLDER: CLIENT.form.messagePlaceholder,
  CLOSING_IMAGE: CLIENT.closing.image, CLOSING_ALT: CLIENT.closing.imageAlt,
  CLOSING_EYEBROW: CLIENT.closing.eyebrow, CLOSING_TITLE: CLIENT.closing.title,
  CLOSING_DESCRIPTION: CLIENT.closing.description, CLOSING_CTA: CLIENT.closing.cta,
  EMAIL: CLIENT.brand.email, PHONE: CLIENT.brand.phoneDisplay, LOCATION: CLIENT.brand.location,
  HOURS: CLIENT.brand.hours, INSTAGRAM: CLIENT.contact.instagramLabel,
  FOOTER_TAGLINE: CLIENT.footer.tagline, YEAR: CLIENT.brand.year || new Date().getFullYear(),
  COPYRIGHT: CLIENT.footer.copyright, FOOTER_CREDIT: CLIENT.demo.footerCredit,
  WA_NUMBER: String(CLIENT.contact.whatsappNumber || "").replace(/\D/g,""),
  WA_GREETING_JSON: JSON.stringify(CLIENT.contact.whatsappGreeting || ""),
  FORM_INTRO_JSON: JSON.stringify(CLIENT.contact.formIntro || "")
};

let output = template;
for (const [key, value] of Object.entries(values)) {
  output = output.replaceAll(`{{${key}}}`, String(value ?? ""));
}
const dist = path.resolve("dist");
fs.rmSync(dist, { recursive: true, force: true });
fs.mkdirSync(dist, { recursive: true });
fs.writeFileSync(path.join(dist, "index.html"), output);
if (fs.existsSync("gambar")) fs.cpSync("gambar", path.join(dist, "gambar"), { recursive: true });
console.log("Build selesai: dist/index.html");
console.log("Open Graph metadata sudah di-render dari client.config.js.");
if (!CLIENT.seo.ogImage?.startsWith("https://")) {
  console.warn("PERINGATAN: seo.ogImage harus berupa URL HTTPS absolut agar preview WhatsApp dapat mengambil gambar.");
}
if (!CLIENT.seo.canonicalUrl?.startsWith("https://")) {
  console.warn("PERINGATAN: seo.canonicalUrl perlu diisi dengan URL website publik.");
}
