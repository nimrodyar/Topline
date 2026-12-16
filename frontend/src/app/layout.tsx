import { Inter } from "next/font/google"
import "./globals.css"
import Script from "next/script"
import { Providers } from "./providers"

const inter = Inter({ subsets: ["latin"] })

export const metadata = {
  metadataBase: new URL('https://www.10ten.news'),
  alternates: { canonical: '/' },
  title: '10TEN — חדשות בכמה מקורות',
  description: 'Your source for the latest news from Israel',
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        sizes: 'any',
      },
      {
        url: '/icon.png',
        type: 'image/png',
        sizes: '32x32',
      },
    ],
    apple: {
      url: '/apple-icon.png',
      sizes: '180x180',
    },
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="he" dir="rtl">
      <body className={inter.className}>
        <Providers>
          {children}
        </Providers>
        <Script id="site-metrics" strategy="afterInteractive">{String.raw`/* Optional, first-party choice. Only public pages are measured. */
;(() => {
  const id = "G-Z4T635EYL0", domain = "10ten.news";
  if (![domain, "www." + domain].includes(location.hostname) || document.getElementById("site-metrics-choice")) return;
  const paths = null;
  const path = location.pathname.replace(/\/index\.html$/, "/").replace(/\/$/, "") || "/";
  if (paths && !paths.includes(path)) return;
  const key = "metrics-choice-v1";
  const lifetime = 15552000;
  let active = false, started = false;
  function readChoice() {
    try {
      const o = JSON.parse(localStorage.getItem(key) || "null");
      if (o && o.until > Date.now() && ["yes", "no"].includes(o.choice)) return o.choice;
    } catch {}
    return "";
  }
  let choice = readChoice();
  function track() {
    if (active || choice !== "yes") return;
    active = true;
    window["ga-disable-" + id] = false;
    if (started) return;
    started = true;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    // Never pass query strings, hashes, in-app text or form fields to Analytics.
    let ref = "";
    try {
      const u = new URL(document.referrer);
      if (["http:", "https:"].includes(u.protocol)) ref = u.origin + "/";
    } catch {}
    const safePath = paths ? path : (/^\/[a-zA-Z0-9_/-]{1,120}$/.test(path) && !/\d{7}/.test(path) ? path : "/");
    const page = {page_location: location.origin + safePath, page_referrer: ref,
      page_title: "10TEN" + (safePath === "/" ? "" : " " + safePath), allow_google_signals: false, allow_ad_personalization_signals: false,
      cookie_expires: lifetime, cookie_update: false, cookie_flags: "SameSite=Lax;Secure"};
    const privacy = {ad_storage:"denied", ad_user_data:"denied", ad_personalization:"denied"};
    gtag("consent","default",{...privacy,analytics_storage:"denied"});
    gtag("consent","update",{...privacy,analytics_storage:"granted"});
    gtag("js", new Date());
    gtag("config",id,page);
    const script = document.createElement("script");
    script.async = true;
    script.referrerPolicy = "origin";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    document.head.appendChild(script);
  }
  function stop() {
    if (!active) return;
    window["ga-disable-" + id] = true;
    active = false;
    for (const cookie of ["_ga", "_ga_" + id.slice(2)]) {
      for (const suffix of ["", ";domain=" + domain]) {
        document.cookie = cookie + "=;max-age=0;path=/" + suffix;
      }
    }
  }
  const host = document.createElement("div");
  host.id = "site-metrics-choice";
  const root = host.attachShadow({mode:"open"});
  const [settings,description,no,yes,details] = ["הגדרות עוגיות","האם לאפשר עוגיות של Google Analytics כדי למדוד ביקורים ולראות אילו עמודים נקראים? אפשר לשנות את הבחירה בכל עת.","דחייה","אישור","מידע נוסף"];
  const style = document.createElement("style");
  style.textContent = [
    ":host{display:block;position:relative;text-align:center;line-height:1.45;color-scheme:light;font:14px/1.45 system-ui,sans-serif;color:inherit}",
    "[hidden]{display:none!important} aside{box-sizing:border-box;position:fixed;inset:auto 16px max(16px,env(safe-area-inset-bottom)) auto;z-index:2147482000;padding:16px 18px;width:min(350px,calc(100vw - 32px));max-height:70vh;overflow:auto;background:#fff;color:#161c26;text-align:start;border:1px solid #d5d9de;border-radius:14px;box-shadow:0 6px 24px #0002}",
    "a{color:inherit;text-underline-offset:2px;white-space:nowrap}nav{display:flex;gap:10px;margin-top:12px}",
    "button{font:600 14px/1.35 system-ui,sans-serif;padding:9px 10px;border:1px solid #bac2cc;background:#f5f7fa;color:#172131;border-radius:9px;min-height:40px;cursor:pointer;flex:1}",
    "nav button:hover{background:#e2e8ef}button:focus-visible,a:focus-visible{outline:2px solid #1967d2;outline-offset:2px}",
    "button.prefs{background:transparent;color:inherit;font-weight:400;font-size:12px;border:0;text-decoration:underline;text-underline-offset:3px;min-height:32px}"
  ].join("");
  const make = (tag,text) => {const e=document.createElement(tag); e.textContent=text; return e;};
  const prefs = make("button",settings);
  prefs.type = "button";
  prefs.className = "prefs";
  const panel = make("aside",description + " ");
  panel.setAttribute("aria-label",settings);
  const info = make("a",details);
  info.href = "https://policies.google.com/technologies/partner-sites";
  info.target = "_blank";
  info.rel = "noopener noreferrer";
  const actions = document.createElement("nav");
  actions.setAttribute("aria-label",settings);
  const decline = make("button",no), accept = make("button",yes);
  decline.type = accept.type = "button";
  actions.append(decline, accept);
  panel.append(info, actions);
  root.append(style,prefs,panel);
  document.body.appendChild(host);
  function openPanel(open) {
    panel.hidden = !open;
    prefs.setAttribute("aria-expanded",String(open));
    accept.setAttribute("aria-pressed",String(choice === "yes"));
    decline.setAttribute("aria-pressed",String(choice === "no"));
  }
  function choose(value) {
    choice = value;
    try {localStorage.setItem(key,JSON.stringify({choice,until:Date.now()+lifetime*1000}));} catch {}
    openPanel(false);
    if (value === "yes") track(); else stop();
  }
  prefs.onclick = () => {openPanel(panel.hidden);if (!panel.hidden) decline.focus({preventScroll:true});};
  decline.onclick = () => choose("no");
  accept.onclick = () => choose("yes");
  panel.onkeydown = e => { if(e.key==="Escape") {openPanel(false);prefs.focus({preventScroll:true});} };
  window.addEventListener("storage",e=>{if(e.key===key || e.key===null){choice=readChoice();openPanel(!choice);if(choice==="yes")track();else stop();}});
  openPanel(!choice);
  track();
})();
`}</Script>
      </body>
    </html>
  )
} 
