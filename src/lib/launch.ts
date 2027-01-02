import { services, projects, campaigns, films, type Campaign } from "@/content/launch";
import { getContactHref, site } from "@/config/site";
import { projectNotes } from "@/content/projectNotes";
import { portfolio } from "@/content/portfolio";
import { goals, offers, sampleWeek, symbols, team } from "@/content/offers";

const serviceLink = (s: typeof services[number]) => `<a href="/services/${s.slug}/">${s.name}</a>`;
const email = getContactHref("email");
const phone = getContactHref("phone");
const profiles = [
  ["instagram", "Instagram", "https://instagram.com/101social"],
  ["linkedin", "LinkedIn", "https://www.linkedin.com/company/101social"],
] as const;

function socialIcon(network: "instagram" | "linkedin" | "tiktok") {
  const note = "M14 2h3.5A5.5 5.5 0 0 0 23 7.5V11a9 9 0 0 1-5.5-1.9v7.1a6.8 6.8 0 1 1-7.8-6.7V13a3.3 3.3 0 1 0 4.3 3.2Z";
  const glyphs = {
    instagram: `<g stroke="white" stroke-width="2.1" fill="none"><rect x="2.5" y="2.5" width="19" height="19" rx="5.5"/><circle cx="12" cy="12" r="4.6"/></g><circle cx="17.9" cy="6.2" r="1.35"/>`,
    linkedin: `<circle cx="4.6" cy="4.7" r="2.3"/><path d="M2.6 8.5h4.1V22H2.6zm7 0h3.9v1.85h.06C14.1 9.3 15.5 8.1 17.6 8.1c4.1 0 4.8 2.65 4.8 6.1V22h-4.1v-6.9c0-1.65 0-3.65-2.25-3.65-2.3 0-2.4 1.8-2.4 3.55v7H9.6z"/>`,
    tiktok: `<path d="${note}" fill="#25F4EE" transform="translate(-1 -1)"/><path d="${note}" fill="#FE2C55" transform="translate(1 1)"/><path d="${note}"/>`,
  };
  return `<svg class="brand-icon brand-${network}" aria-hidden="true" width="28" height="28" viewBox="0 0 24 24" fill="white">${glyphs[network]}</svg>`;
}

const contact = `${email ? `<a href="${email}">${site.email}</a>` : ""}
  ${phone ? `<a href="${phone}">${site.phone}</a>` : ""}
  <span class="profile-links">${profiles.map(([network, label, href]) =>
    `<a href="${href}" aria-label="${label}" target="_blank" rel="noopener noreferrer">${socialIcon(network)}<span>${label}</span></a>`
  ).join("")}</span>`;

export const header = `<div class="social-bar" role="banner">
  <a href="/"><img src="/101-social-white.svg" alt="101 Social home"></a>
  <button type="button" aria-label="Open menu" aria-controls="social-nav" aria-expanded="false" class="social-menu">
    <span aria-hidden="true"></span>
  </button>
  <nav id="social-nav" aria-label="Main">
    <a href="/work/">Work</a>
    <div class="social-group"><a href="/services/">Services</a>
    <button aria-label="Service pages" aria-controls="social-services" aria-expanded="false">＋</button>
    <div id="social-services">${services.map(serviceLink).join("")}</div></div>
    <a href="/about/">About</a><a href="/101-influence/">101 Talent</a>
    <a class="social-pill" href="/contact/"><span>Let's Talk</span></a>
  </nav>
</div>`;

export const footer = `<div class="social-end" role="contentinfo">
  <a class="social-call" href="/contact/">Let's <em>Talk</em> ↗</a>
  <div><a href="/"><img src="/101-social-white.svg" alt="101 Social home"></a>
  <a href="/work/">Work</a><a href="/services/">Services</a><a href="/about/">About</a>
  <a href="/contact/">Contact</a><a href="/privacy-policy/">Privacy Policy</a>
  <a href="/cookie-policy/">Cookie Policy</a>${contact}</div>
</div>`;
const assets = '<link rel="stylesheet" href="/launch.css"><script defer src="/launch.js"></script><script defer src="/backgrounds.js"></script>';
function preview(url: string) {
  const film = films.find(f => f.image === url);
  return film?.player ? ` data-preview-src="${film.player}"` : "";
}
const photo = (url: string) => `<div class="frame"${preview(url)}><img src="${url}" alt=""></div>`;
const player = `<dialog id="film-player" aria-label="Campaign film">
  <form method="dialog"><strong class="player-title"></strong><a target="_blank" rel="noopener">Open on Vimeo ↗</a><button>Close ×</button></form>
  <iframe title="Film" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen></iframe>
</dialog><script defer src="/films/player.js"></script>`;
const row = (label: string, body: string) => `<section class="story"><small>${label}</small><p>${body}</p></section>`;

function icon(name: keyof typeof symbols) {
  return `<svg aria-hidden="true" width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor"
    stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65"><path d="${symbols[name]}"/></svg>`;
}

function week() {
  return `<section class="week">
    <div><small>Sample calendar / Restaurant launch</small><h2>A week on <em>social</em></h2>
      <div class="days" role="group" aria-label="Posting day">${sampleWeek.map(([day],i)=>
        `<button aria-pressed="${i===0}" aria-controls="post-preview">${day}</button>`).join("")}</div></div>
    <div id="post-preview" aria-live="polite">${sampleWeek.map(([,network,format,name,copy],i)=>
      `<article ${i?"hidden":""}><small>${socialIcon(network)} ${network==="instagram"?"Instagram":"TikTok"} / ${format}</small>
        <h3>${name}</h3><p>${copy}</p></article>`).join("")}</div>
  </section>`;
}

function cardDeck(list: typeof team, heading: string) {
  return `<section id="offers"><div class="offer-title"><small>01 — 0${list.length}</small><h2>${heading}</h2></div>
    <div class="deck">${list.map(([symbol,name,copy,items,image],i)=>
      `<article class="sheet" style="--order:${i}">
        <div class="sheet-text"><div class="sheet-head">${icon(symbol)}<span>0${i+1} / 0${list.length}</span></div>
          <h3>${name}</h3><p>${copy}</p><ul>${items.split(" · ").map(item=>`<li>${item}</li>`).join("")}</ul></div>
        ${photo("/films/"+image+".jpg")}
      </article>`).join("")}</div>
  </section>`;
}

function strategyExample() {
  return `<section class="week strategy-example">
    <div><small>Example brief / Local entertainment venue</small>
      <h2>One venue.<br>Three <em>goals.</em></h2>
      <p>Choose a goal to see how it changes the creative brief and the results we track.</p>
      <div class="days" role="group" aria-label="Campaign goal">${goals.map(([label],i)=>
        `<button aria-pressed="${i===0}" aria-controls="post-preview">${label}</button>`).join("")}</div>
    </div>
    <div id="post-preview" aria-live="polite">${goals.map(([,symbol,title,copy,channel,measure],i)=>
      `<article ${i?"hidden":""}><small>${icon(symbol)} ${channel}</small><h3>${title}</h3>
      <p>${copy}</p><div class="measure">${icon("growth")} ${measure}</div></article>`).join("")}</div>
  </section>
  <a class="result-link" href="/work/boom-battle-bar-stevenage-fc/">
    ${photo("/films/project-1.jpg")}<div><small>Boom Battle Bar × Stevenage FC</small>
    <h2>+23.4% <em>bookings</em></h2>
    <p>Weekend bookings rose across the season after a half-time football challenge brought the venue into the stadium.</p>
    <span class="social-pill">Read the case study</span></div></a>`;
}

function serviceCarousel(currentSlug?: string) {
  const current = services.findIndex(s => s.slug === currentSlug);
  const cards = current < 0
    ? services
    : [...services.slice(current + 1), ...services.slice(0, current)];
  return carousel("Our <em>services</em>", "service", cards.map(s => ({
    href: "/services/"+s.slug+"/", name: s.name, line: String(s.line), image: s.image,
    badge: icon(offers[s.slug][0][0]),
  })));
}

function carousel(title: string, noun: string, cards: {
  href: string; name: string; line: string; image: string; badge?: string;
}[]) {
  return `<section class="service-carousel" aria-labelledby="services-title" aria-roledescription="carousel">
    <div class="carousel-pin">
    <div class="carousel-heading">
      <h2 id="services-title">${title}</h2>
      <div class="carousel-buttons">
        <button type="button" aria-label="Previous ${noun}" aria-controls="service-track" disabled>←</button>
        <button type="button" aria-label="Next ${noun}" aria-controls="service-track">→</button>
      </div>
    </div>
    <div id="service-track">${cards.map((s,i) => `
      <a href="${s.href}" class="service-tile">
        <div class="frame"${preview(s.image)}><img loading="lazy" src="${s.image}" alt="">
          ${s.badge ? `<span>${s.badge}</span>` : ""}
          <b aria-hidden="true">0${i+1}</b>
        </div>
        <div class="tile-copy">
          <h3>${s.name}</h3>
          <svg class="tile-arrow" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7">
            <path d="M5 19 19 5M5 5h14v14"/>
          </svg>
          <p>${s.line}</p>
        </div>
      </a>`).join("")}</div>
    </div>
  </section>`;
}

function agencyPage() {
  return `<section class="agency-hero">
    <small>About us &nbsp; / &nbsp; London, UK</small>
    <h1>We’re <em>101 Social.</em></h1>
    <div><p>We’re a London social agency. We plan campaigns, make films and bring creators into the places where people meet your brand.</p>
    <a class="social-pill" href="#offers">Meet the team</a></div>
    <div class="agency-strip">${photo("/films/12.jpg")}${photo("/films/10.jpg")}${photo("/films/project-0.jpg")}</div>
  </section>
  <section class="agency-story"><small>${icon("star")} Our story</small>
    <div><h2>From Alayd Agency<br>to <em>101 Social.</em></h2>
    <p>At Alayd Agency, we filmed the launch of Morley’s and Heinz’s fried chicken sauce. With Boom Battle Bar and Stevenage FC, we turned half-time into a game fans could play.</p>
    <p>Both ideas started with a community that was already there. That’s where we start today. Our new name puts social at the centre of the work, from the first conversation with a customer to the last cut of a film.</p></div>
  </section>
  ${cardDeck(team,"Behind the <em>work</em>")}
  <section class="agency-results"><small>Selected campaigns</small><h2>Our work in <em>numbers</em></h2>
    <div>${[projects[0], projects[1], projects[6]].map(p=>`<a href="/work/${p.slug}/">
      <strong>${p.value}</strong><p>${p.metric}</p><span class="social-pill">${p.name}</span></a>`).join("")}</div>
  </section>${serviceCarousel()}`;
}

function servicePage(service: typeof services[number]) {
  const index = services.indexOf(service);
  const list = offers[service.slug];
  const social = service.slug === "social-media-management";
  const strategy = service.slug === "social-strategy";
  const words = service.name.split(" ");
  const last = words.pop();
  return `<section class="service-hero">
    <div><small><a href="/services/">← Services</a> &nbsp; / &nbsp; 0${index+1}</small>
      <h1>${words.join(" ")} <em>${last}</em></h1>
      <p>${service.description}</p>
      <div class="hero-links"><a class="social-pill" href="/contact/">Start a project</a>
      <a class="social-pill" href="#offers">What we offer</a></div></div>
    <div class="cover">${photo(service.image)}
      <div class="cover-mark">${icon(list[0][0])}</div>
      ${social?`<div class="networks">${socialIcon("instagram")} Instagram ${socialIcon("tiktok")} TikTok</div>`:""}
      ${strategy?`<div class="networks strategy-path">${icon("people")} Audience → ${icon("focus")} Goals → ${icon("growth")} Results</div>`:""}
    </div>
  </section>
  ${cardDeck(list, strategy ? "Your strategy, <em>step by step</em>" : "What we <em>offer</em>")}
  ${strategy ? strategyExample() : ""}
  ${social ? week()+`<a class="result-link" href="/work/watchseeker-uk/">
    ${photo("/films/project-6.png")}<div><small>Organic Instagram growth / WatchSeeker UK</small>
    <h2>12,200 <em>→</em> 23,900</h2><p>Followers in twelve months</p><span class="social-pill">Read the case study</span></div></a>` : ""}
  ${serviceCarousel(service.slug)}`;
}

const number = (n: number) => String(n).padStart(2, "0");

function campaignArt(c: Campaign) {
  const image = c.study?.image || c.film?.image;
  if (image) return `<img src="${image}" alt="" loading="lazy" draggable="false">`;
  return `<div class="campaign-art art-${c.artwork}" aria-hidden="true">
    ${c.logo ? `<img src="/brands/logo-locks${c.logo}.png" alt="" loading="lazy">` : `<span>${c.name}</span>`}
  </div>`;
}

const library: Campaign[] = films.filter(f => !campaigns.some(c => c.film === f))
  .map(film => ({name: String(film.name), category: String(film.caption), film}));
const workItems = [...campaigns, ...library];

function workUrl(item: Campaign) {
  if (item.study) return `/work/${item.study.slug}/`;
  // Include the film title so the two Northern Monk releases have distinct URLs.
  const title = item.film ? item.name + " " + item.film.caption : item.name;
  const slug = title.toLowerCase().replaceAll(".", "").replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
  return `/work/${slug}/`;
}

const playBadge = `<span class="play-badge" aria-hidden="true">
  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor"><path d="M6 4.5a1.5 1.5 0 0 1 2.25-1.3l13 7.5a1.5 1.5 0 0 1 0 2.6l-13 7.5A1.5 1.5 0 0 1 6 19.5z"/></svg>
</span>`;

function workPage() {
  const previews = new Set(["Lamborghini Urus", "Nike", "Samsung", "Heartwood Pub"]);
  return `<div class="work-archive">
    <section class="work-intro">
      <small>101 Social &nbsp; / &nbsp; Selected campaigns</small>
      <h1>Our <span class="work-fan" aria-hidden="true">${["project-0","10","12"].map(id=>
        `<span${id==="12"?preview("/films/12.jpg"):""}><img src="/films/${id}.jpg" alt=""></span>`).join("")}</span> <em>work</em></h1>
      <div class="work-lead"><p>From a sold-out sauce launch to a half-time show at Stevenage FC. See what happened after the first post.</p>
        <a class="social-pill" href="#case-1">Explore campaigns</a></div>
    </section>
    <nav class="work-jumps" aria-label="Work sections">
      <button type="button" class="preview-toggle" hidden>Pause previews</button>
      <a href="#case-1">Campaigns <sup>${campaigns.length}</sup> ↓</a>
      <a href="#films">Film library <sup>${library.length}</sup> ↓</a>
    </nav>
    <div class="work-stage">
      <nav class="work-index" aria-label="Campaign pages">
        <small>Campaigns <span>${campaigns.length}</span></small>
        ${campaigns.map((p,i)=>`<a href="${workUrl(p)}"><span>${number(i+1)}</span>${p.name}</a>`).join("")}
        <div class="work-progress" aria-hidden="true"></div>
      </nav>
      <section class="work-stack" aria-label="Campaigns">
        ${campaigns.map((p,i)=>`<div class="work-anchor" id="case-${i+1}"></div>
        <article class="work-scene">
          <a href="${workUrl(p)}" class="work-poster" aria-label="View ${p.name}">
            <div class="work-art"${p.film ? preview(p.film.image) : ""}>${campaignArt(p)}</div>
            <div class="work-meta"><span>${number(i+1)} / ${campaigns.length}</span>${p.category}</div>
            <div class="work-caption"><h2>${p.name}</h2>
              ${p.study ? `<div class="work-outcome"><div><strong>${p.study.value}</strong> ${p.study.metric}</div>
                <span class="social-pill">View case study</span></div>` : ""}
              ${!p.study ? '<div class="work-outcome"><span class="social-pill">View project</span></div>' : ""}
            </div>
          </a>
        </article>`).join("")}
      </section>
    </div>
    <section class="work-more" id="films">
      <div class="library-heading"><h2>Film <em>library</em></h2><a href="#case-1">Campaigns ↑</a></div>
      <div class="shorts">${library.map(item=>`<article>
        <a href="${workUrl(item)}" aria-label="View ${item.name} · ${item.category}">
          <div class="frame"${previews.has(item.name) && item.film ? preview(item.film.image) : ""}>
            ${campaignArt(item)}
          </div>
          <div class="film-label"><h3>${item.name}</h3><p>${item.category}</p></div></a></article>`).join("")}</div>
    </section>
  </div>`;
}

function moreWork(url: string) {
  const index = workItems.findIndex(item => workUrl(item) === url);
  const ordered = [...workItems.slice(index+1), ...workItems.slice(0, Math.max(0,index))];
  const cards = ordered.flatMap(item => {
    const image = item.study?.image || item.film?.image;
    if (!image || image === "/films/5.jpg") return [];
    return [{href: workUrl(item), name: item.name, line: item.category, image}];
  });
  return carousel("View more <em>work</em>", "project", cards.slice(0, 7));
}

function playButton(source: string) {
  return `<button class="case-open" type="button" data-inline-film="${source}">${playBadge} Play film</button>`;
}

function showcasePage(item: Campaign) {
  const film = item.film;
  const key = item.name === "Northern Monk" ? String(film?.caption) : item.name;
  const [headline, brief, direction] = projectNotes[key] ?? [item.name, item.category, "Project details coming soon."];
  const back = library.includes(item) ? "/work/#films" : "/work/#case-"+(campaigns.indexOf(item)+1);
  return `<article class="portfolio" style="--accent:#acccff">
    <section class="case-cover">
      <div class="case-media"${film ? preview(film.image) : ""}>${campaignArt(item)}</div>
      <div class="case-bar"><a href="${back}">← All work</a><small>${item.category}</small></div>
      <div class="case-title"><h1>${item.name}</h1>
        <div class="case-bar">
          <a href="#story">Explore the project ↓</a>
          ${film?.player ? playButton(film.player) : '<a class="social-pill" href="/contact/">Start a project</a>'}
        </div>
      </div>
    </section>
    <section id="story" class="case-story">
      <div class="case-notes">
        <small>01 &nbsp; / &nbsp; Sample brief</small><h2>${headline}</h2><p>${brief}</p>
        <small>02 &nbsp; / &nbsp; Creative direction</small><p>${direction}</p>
      </div>
      <figure class="case-media-detail">${campaignArt(item)}</figure>
    </section>
    <section class="case-results"><small>03 &nbsp; / &nbsp; Proposed deliverables</small>
      <dl><div><dt>Campaign film</dt><dd>01</dd></div><div><dt>Vertical edits</dt><dd>03</dd></div><div><dt>Social stills</dt><dd>06</dd></div></dl>
      <p>Lead with a 30-second film for ${item.name}. Give each vertical edit a different opening shot and use the stills for a swipe-through post.</p>
    </section>
  </article>${moreWork(workUrl(item))}`;
}


function projectPage(project: typeof projects[number]) {
  const entry = portfolio[project.slug];
  const service = services.find(s => s.slug === entry.service);
  const cover = entry.cover ? "/films/"+entry.cover+".jpg" : project.image;
  const detail = entry.detail ? "/films/"+entry.detail+".jpg" : project.image;
  const stats = [[project.value, project.metric], ...entry.extra];
  const video = entry.reel ? "/films/"+entry.reel+".mp4" : "";
  return `<article class="portfolio" style="--accent:${entry.accent}">
    <section class="case-cover">
      <div class="case-media"${entry.reel ? ` data-reel="${entry.reel}"` : ""}><img src="${cover}" fetchpriority="high" alt=""></div>
      <div class="case-bar"><a href="/work/">← All work</a><small>${entry.category}</small></div>
      <div class="case-title"><h1>${project.name}</h1>
        <div class="case-bar"><a href="#story">Explore the project ↓</a>
          ${video ? playButton(video) : '<button class="case-open" type="button" aria-haspopup="dialog">View image ↗</button>'}
        </div>
      </div>
    </section>
    ${video ? "" : `<dialog class="case-viewer" aria-label="${project.name}">
      <form method="dialog"><button aria-label="Close viewer">×</button></form>
      <img src="${cover}" alt="${project.name} campaign">
    </dialog>`}
    <section id="story" class="case-story">
      <div class="case-notes">
        <small>01 &nbsp; / &nbsp; The brief</small><h2>${entry.headline}</h2><p>${project.brief}</p>
        <small>02 &nbsp; / &nbsp; The creative</small><p>${project.content}</p>
        ${service ? `<a class="social-pill" href="/services/${service.slug}/">${service.name}</a>` : ""}
      </div>
      <figure><img loading="lazy" src="${detail}" alt="${entry.alt}"></figure>
    </section>
    <section class="case-results"><small>03 &nbsp; / &nbsp; Results</small>
      <dl>${stats.map(([value,metric])=>`<div><dt>${metric}</dt><dd>${value}</dd></div>`).join("")}</dl>
      <p>${project.result}</p>
    </section>
  </article>${moreWork("/work/"+project.slug+"/")}`;
}

export function launchPage(path: string) {
  const service = services.find(s => path === "services/"+s.slug);
  const project = projects.find(p => path === "work/"+p.slug);
  const item = workItems.find(c => workUrl(c) === "/"+path+"/");
  let title, body;
  const eyebrow = "101 Social &nbsp; / &nbsp; London, UK";
  if (path === "services") {
    title = "Services";
    body = services.map((s,i) => `<a class="offer" href="/services/${s.slug}/">
      <small>${icon(offers[s.slug][0][0])} 0${i+1}</small>${photo(s.image)}<div><h2>${s.name}</h2><p>${s.description}</p>
      <ul>${offers[s.slug].map(([,name])=>`<li>${name}</li>`).join("")}</ul></div><span>↗</span></a>`).join("");
  } else if (service) {
    title = service.name;
    body = servicePage(service);
  } else if (path === "work") {
    title = "Work";
    body = workPage();
  } else if (project) {
    title = project.name;
    body = projectPage(project);
  } else if (item) {
    title = item.name + " · " + item.category;
    body = showcasePage(item);
  } else if (path === "about") {
    title = "About us";
    body = agencyPage();
  } else if (path === "contact") {
    title = "Let's Talk";
    body = `${email ? "" : '<a class="social-pill" href="https://www.alaydagency.co.uk/contact-us/">Send an enquiry via Alayd</a><h2 class="prepare">Prepare a brief</h2>'}
      <form class="brief"><label>Your name<input required name="name" autocomplete="name"></label>
      <label>Email<input required type="email" name="email" autocomplete="email"></label>
      <label>Tell us about your project<textarea required rows="4" name="project"></textarea></label>
      <button class="social-pill" type="submit" data-email="${email || ""}">${email ? "Open email draft" : "Copy brief"}</button>
      <output aria-live="polite"></output>
      ${email ? "" : '<p>Keep a copy for your first call. Copying your brief doesn’t send it.</p>'}
      </form><div class="channels">${contact}</div>`;
  } else if (path === "privacy-policy") {
    title = "Privacy Policy";
    body = row("Your brief","The brief builder prepares your details in your browser. Copying a brief does not send it to us. If you send an enquiry, we use your contact details and project information to respond.")+
      row("Other websites","Our enquiry and social links open other websites. Their policies apply when you visit them. Embedded video players may receive your IP address and browser details.")+
      row("Your information",'To ask about information you have shared or request a correction or deletion, <a href="/contact/">contact us ↗</a>.');
  } else if (path === "cookie-policy") {
    title = "Cookie Policy";
    body = row("Preferences","Cookies are small files saved by your browser. Our consent banner uses them to remember your choices on pages where the banner appears.")+
      row("Videos","Embedded players such as Vimeo can set cookies or use local storage for playback preferences and usage information.")+
      row("Your controls","You can clear site data or block third-party cookies in your browser settings. This can reset saved choices and affect video playback.");
  } else return null;
  return `<!doctype html><html lang="en-GB"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
    <title>${title} | 101 Social</title><link rel="icon" href="/101-icon.svg">${assets}
    ${path==="work" ? '<link rel="stylesheet" href="/work.css"><script defer src="/work.js"></script>' : ""}
    ${project || item ? '<link rel="stylesheet" href="/portfolio.css">' : ""}
    ${project || item ? '<script defer src="/portfolio.js"></script>' : ""}
    ${project || item || service || path==="services" || path==="about" ? '<link rel="stylesheet" href="/services.css">' : ""}
    <link rel="stylesheet" href="/cursor.css"><script defer src="/cursor.js"></script></head>
    <body class="social-page"><div id="custom-cursor-circle" aria-hidden="true"></div>${header}<main class="launch">${service || project || item || path==="about" || path==="work" ? "" : `<small>${eyebrow}</small><h1>${title}</h1>`}${body}</main>${footer}${player}</body></html>`;
}

export function adaptMirror(html: string, home: boolean) {
  const logos = [
    ["morleys","Morley’s"],["heinz","Heinz"],["boom","Boom Battle Bar"],
    ["steven","Stevenage FC"],["shazans","Shazan’s"],["olyautos","Oly Autos"],
    ["taco","Taco Bell"],["ebay","eBay"],["tough-love","Tough Glove"],["tesco","Tesco"],
  ].map(([id,label]) => `<li><img src="/brands/${["ebay","tesco"].includes(id) ? id+".svg" : "logo-locks"+id+".png"}" alt="${label}"></li>`).join("");
  const page = html.replace("</head>",assets+"</head>")
    .replace(/<ul class="marks">[^]*?<\/ul>/,`<ul class="marks">${logos}</ul>`)
    .replace('<script defer src="/navigation.js"></script>',"")
    .replace('href="/creators/">Join as a creator','href="/contact/">Join as a creator')
    .replace(/<header>[^]*?<\/header>/,header)
    .replace(/<footer>[^]*?<\/footer>/,footer);
  if (!home) return page;
  const cards = services.map((s,i)=>`<a class="sc s${i+1} ghost" href="/services/${s.slug}/" style="--gimg:url(${s.image})">
    <span class="n">(0${i+1})</span><h3>${s.name}</h3><div class="bt"><p class="s">${s.line}</p>
    <p class="d">${s.description}</p><span class="social-pill">Explore</span></div></a>`).join("");
  const slides = campaigns.map((p,i)=>`<article class="feature" ${i?"hidden":""}>
    <a class="screen" ${p.film ? `href="${p.film.href}" data-film="${p.film.player}"` : `href="${workUrl(p)}"`} aria-label="View ${p.name}" draggable="false">
    ${campaignArt(p)}<span class="watch social-pill">${p.film?"Watch film":"View work"}</span></a>
    <div class="score"><div><span class="cap">${p.category}</span><h3>${p.name}</h3></div>
    ${p.study ? `<div class="stat"><strong>${p.study.value}</strong><span>${p.study.metric}</span></div>` : ""}</div></article>`).join("");
  return page.replace(/<div class="stack"><a class="sc [^]*?<\/section>/,`<div class="stack">${cards}</div></div></section>`)
    .replace(/<article class="feature">[^]*?<\/article>\s*<article[^]*?<\/article>\s*<article[^]*?<\/article>/,slides)
    .replace("Best <em>results</em>","Our <em>campaigns</em>")
    .replace('href="/101-influence/">Trusted by','href="/work/">Trusted by')
    .replace('class="count" aria-hidden="true">01 / 03',`class="count" aria-hidden="true">01 / ${campaigns.length}`)
    .replace("Previous film","Previous campaign").replace("Next film","Next campaign")
    .replace('class="lk" href="/creators/">Join us','class="social-pill" href="/101-influence/">101 Talent')
    .replace('class="reel" target="_blank"', 'class="social-pill" target="_blank"')
    .replace('<a class="lk cap" href="/services/" style="color:var(--paper)">All services ↗</a>', '')
    .replace("We help you make your first post, grow an audience and find brands that fit your style.",
      "We plan social campaigns, make films and connect brands with creators across the UK.");
}
