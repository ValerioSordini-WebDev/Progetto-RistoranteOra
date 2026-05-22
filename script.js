/* ============================================================
   ORA Restaurant — script.js
   ============================================================ */

/* ── Translations ───────────────────────────────────────────── */
const translations = {
  en: {
    "nav.about": "About",
    "nav.menu": "Menu",
    "nav.chef": "Chef",
    "nav.gallery": "Gallery",
    "nav.reserve": "Reserve",
    "nav.book": "Book a Table",

    "hero.pretitle": "Milano · Est. 2024",
    "hero.tagline": "Modern cuisine. Timeless experience.",
    "hero.cta.menu": "View Menu",
    "hero.cta.reserve": "Reserve a Table",
    "hero.explore": "Explore",

    "about.label": "Our Story",
    "about.heading": "Where flavour meets <em>intention</em>",
    "about.body1": "ORA is a fine dining experience born at the intersection of seasonal Italian tradition and the minimalist precision of Japanese cuisine. Every plate is a quiet conversation between land and sea, between memory and innovation.",
    "about.body2": "We source only what the season offers — from the truffle hills of Piedmont to the coastal waters of the Ligurian Sea. Our menu changes with the harvest, never against it.",
    "about.badge": "Years of craft",
    "about.val1.name": "Seasonal",
    "about.val1.desc": "Ingredients at peak expression",
    "about.val2.name": "Minimal",
    "about.val2.desc": "Plating as refined restraint",
    "about.val3.name": "Curated",
    "about.val3.desc": "Every detail considered",
    "about.cta": "Meet the Chef",

    "stats.excellence": "Years of Excellence",
    "stats.satisfaction": "Guest Satisfaction",
    "stats.michelin": "Michelin Recognition",
    "stats.ingredients": "Seasonal Ingredients",

    "menu.label": "Culinary Composition",
    "menu.title": "The Menu",
    "menu.subtitle": "Our menu changes with the seasons. All prices include VAT. Allergies and dietary requirements accommodated on request.",
    "menu.tab.starters": "Starters",
    "menu.tab.mains": "Main Courses",
    "menu.tab.desserts": "Desserts",
    "menu.footnote": "A 12.5% service charge will be added to your bill",

    "starters.1.name": "Tuna Tartare with Yuzu Soy",
    "starters.1.desc": "Hand-cut bluefin tuna, yuzu kosho, tobiko, micro shiso, crispy rice",
    "starters.2.name": "Burrata & Heirloom Tomato",
    "starters.2.desc": "Stracciatella di bufala, Sicilian tomatoes, Taggiasca olive, basil oil, aged Modena",
    "starters.3.name": "Wagyu Beef Carpaccio",
    "starters.3.desc": "Thinly sliced A5 wagyu, truffle vinaigrette, Parmigiano shavings, hazelnuts",
    "starters.4.name": "Scallop Crudo",
    "starters.4.desc": "Hokkaido scallop, green apple, dashi gel, jalapeño, lemon zest",

    "mains.1.name": "Squid Ink Tagliolini",
    "mains.1.desc": "Hand-made pasta, Mazara del Vallo prawns, bottarga, sea urchin butter, chilli",
    "mains.2.name": "Black Cod Miso",
    "mains.2.desc": "72-hour marinated Alaskan cod, saikyo miso, pickled daikon, ginger dashi broth",
    "mains.3.name": "Dry-Aged Duck Breast",
    "mains.3.desc": "28-day aged Barbarie duck, Castelvetrano olive jus, celeriac purée, pomegranate",
    "mains.4.name": "Truffle Risotto",
    "mains.4.desc": "Carnaroli rice, 24-month Parmigiano, black truffle shavings, brown butter, chive",
    "mains.5.name": "Wagyu Sirloin MS9",
    "mains.5.desc": "Australian marble score 9 sirloin, bone marrow jus, grilled leek, fermented black garlic",

    "desserts.1.name": "Tiramisù Reinterpreted",
    "desserts.1.desc": "Mascarpone espresso cream, savoiardo soil, cocoa nib tuile, dark rum",
    "desserts.2.name": "Yuzu Tart",
    "desserts.2.desc": "Burnt lemon curd, citrus gel, toasted meringue, freeze-dried yuzu powder",
    "desserts.3.name": "Dark Chocolate Sphere",
    "desserts.3.desc": "70% Valrhona mousse, praline, passion fruit caramel, gold leaf",
    "desserts.4.name": "Seasonal Sorbet Selection",
    "desserts.4.desc": "Three compositions of housemade sorbet, fresh herbs, tuile",

    "signature.label": "Culinary Icons",
    "signature.title": "Signature Dishes",
    "signature.sub1": "Signature",
    "signature.dish1": "Black Cod Miso",
    "signature.sub2": "From the Grill",
    "signature.dish2": "Wagyu Sirloin",
    "signature.sub3": "Chef's Selection",
    "signature.dish3": "Truffle Risotto",
    "signature.sub4": "Sweet Finale",
    "signature.dish4": "Chocolate Sphere",

    "quote.text": "The most honest thing a chef can do is serve the season on a plate, without pretence, without excess — just clarity.",

    "chef.label": "Behind the Stove",
    "chef.quote": "\"I cook with memory and season with curiosity.\"",
    "chef.body1": "Born in Milan and trained across three continents, Chef Alessandro Riva brings a deeply personal vision to every plate. After formative years at two-starred kitchens in Paris and a reverence-building apprenticeship in Kyoto, he returned to Italy with a philosophy as clear as dashi: simplicity is the most demanding discipline.",
    "chef.body2": "At ORA, Alessandro interprets each season as a new chapter — never repeating a menu, always refining the conversation between Italian terroir and Japanese technique.",
    "chef.ach1.label": "Michelin Recognition",
    "chef.ach1.desc": "2 stars · 2019–2024",
    "chef.ach2.label": "International Experience",
    "chef.ach2.desc": "Tokyo, Paris, New York",
    "chef.ach3.label": "Seasonal Philosophy",
    "chef.ach3.desc": "Local & artisan sourcing",
    "chef.badge.role": "Executive Chef",

    "res.label": "Join Us",
    "res.title": "Reserve a Table",
    "res.subtitle": "We welcome reservations for groups of 2 to 12 guests.\nFor larger events, please contact us directly.",
    "res.name": "Full Name",
    "res.email": "Email Address",
    "res.notes": "Dietary requirements or special requests (optional)",
    "res.guest": "Guest",
    "res.guests": "Guests",
    "res.submit": "Request Reservation",
    "res.success.title": "Request Received",
    "res.sending": "Sending…",

    "gallery.label": "Atmosphere",
    "gallery.title": "The Gallery",

    "footer.tagline": "Modern cuisine rooted in Italian tradition and Japanese precision. An experience as much as a meal.",
    "footer.findus": "Find Us",
    "footer.hours.title": "Opening Hours",
    "footer.hours.thu": "Tuesday – Thursday",
    "footer.hours.fri": "Friday – Saturday",
    "footer.hours.sun": "Sunday",
    "footer.hours.mon": "Monday",
    "footer.hours.closed": "Closed",
    "footer.hours.note": "Reservations recommended",
    "footer.navigate": "Navigate",
    "footer.copy": "© 2024 ORA Restaurant. All rights reserved.",
    "footer.disclaimer": "This is a fictional portfolio project created for demonstration purposes only. ORA Restaurant does not exist.",
  },

  it: {
    "nav.about": "Chi Siamo",
    "nav.menu": "Menu",
    "nav.chef": "Chef",
    "nav.gallery": "Galleria",
    "nav.reserve": "Prenota",
    "nav.book": "Prenota un Tavolo",

    "hero.pretitle": "Milano · Est. 2024",
    "hero.tagline": "Cucina moderna. Esperienza senza tempo.",
    "hero.cta.menu": "Scopri il Menu",
    "hero.cta.reserve": "Prenota un Tavolo",
    "hero.explore": "Esplora",

    "about.label": "La Nostra Storia",
    "about.heading": "Dove il sapore incontra l'<em>intenzione</em>",
    "about.body1": "ORA è un'esperienza di alta cucina nata all'incrocio tra la tradizione italiana di stagione e la precisione minimalista della cucina giapponese. Ogni piatto è una conversazione silenziosa tra terra e mare, tra memoria e innovazione.",
    "about.body2": "Selezioniamo solo ciò che la stagione offre — dalle colline tartufigene del Piemonte alle acque costiere del Mar Ligure. Il nostro menu cambia con il raccolto, mai contro di esso.",
    "about.badge": "Anni di esperienza",
    "about.val1.name": "Stagionale",
    "about.val1.desc": "Ingredienti al massimo splendore",
    "about.val2.name": "Minimale",
    "about.val2.desc": "L'impiattamento come raffinata sobrietà",
    "about.val3.name": "Curato",
    "about.val3.desc": "Ogni dettaglio considerato",
    "about.cta": "Conosci lo Chef",

    "stats.excellence": "Anni di Eccellenza",
    "stats.satisfaction": "Soddisfazione Ospiti",
    "stats.michelin": "Riconoscimento Michelin",
    "stats.ingredients": "Ingredienti Stagionali",

    "menu.label": "Composizione Culinaria",
    "menu.title": "Il Menu",
    "menu.subtitle": "Il nostro menu cambia con le stagioni. Tutti i prezzi sono IVA inclusa. Allergie e necessità dietetiche accomodate su richiesta.",
    "menu.tab.starters": "Antipasti",
    "menu.tab.mains": "Secondi",
    "menu.tab.desserts": "Dolci",
    "menu.footnote": "Al conto verrà aggiunto un servizio del 12,5%",

    "starters.1.name": "Tartare di Tonno con Yuzu Soia",
    "starters.1.desc": "Tonno pinna azzurra tagliato a mano, yuzu kosho, tobiko, micro shiso, riso croccante",
    "starters.2.name": "Burrata & Pomodori Cuore di Bue",
    "starters.2.desc": "Stracciatella di bufala, pomodori siciliani, olive Taggiasca, olio al basilico, aceto di Modena invecchiato",
    "starters.3.name": "Carpaccio di Wagyu",
    "starters.3.desc": "Wagyu A5 tagliato sottile, vinaigrette al tartufo, scaglie di Parmigiano, nocciole",
    "starters.4.name": "Crudo di Capesante",
    "starters.4.desc": "Capasanta Hokkaido, mela verde, gel dashi, jalapeño, scorza di limone",

    "mains.1.name": "Tagliolini al Nero di Seppia",
    "mains.1.desc": "Pasta fatta a mano, gamberi di Mazara del Vallo, bottarga, burro di riccio di mare, peperoncino",
    "mains.2.name": "Black Cod al Miso",
    "mains.2.desc": "Merluzzo dell'Alaska marinato 72 ore, miso saikyo, daikon in agrodolce, brodo dashi allo zenzero",
    "mains.3.name": "Petto d'Anatra Frollata",
    "mains.3.desc": "Anatra Barbarie frollata 28 giorni, jus di olive Castelvetrano, purè di sedano rapa, melagrana",
    "mains.4.name": "Risotto al Tartufo",
    "mains.4.desc": "Riso Carnaroli, Parmigiano 24 mesi, scaglie di tartufo nero, burro nocciola, erba cipollina",
    "mains.5.name": "Sirloin di Wagyu MS9",
    "mains.5.desc": "Controfiletto australiano marbling score 9, jus di midollo osseo, porro alla griglia, aglio nero fermentato",

    "desserts.1.name": "Tiramisù Reinterpretato",
    "desserts.1.desc": "Crema mascarpone all'espresso, terra di savoiardo, tuile di granella di cacao, rum scuro",
    "desserts.2.name": "Crostata Yuzu",
    "desserts.2.desc": "Curd di limone bruciato, gel agli agrumi, meringa tostata, polvere di yuzu liofilizzata",
    "desserts.3.name": "Sfera di Cioccolato Fondente",
    "desserts.3.desc": "Mousse Valrhona 70%, pralinato, caramello ai frutti della passione, foglia d'oro",
    "desserts.4.name": "Selezione di Sorbetti di Stagione",
    "desserts.4.desc": "Tre composizioni di sorbetto artigianale, erbe fresche, tuile",

    "signature.label": "Icone Culinarie",
    "signature.title": "Piatti della Casa",
    "signature.sub1": "Signature",
    "signature.dish1": "Black Cod al Miso",
    "signature.sub2": "Dalla Griglia",
    "signature.dish2": "Sirloin di Wagyu",
    "signature.sub3": "Scelta dello Chef",
    "signature.dish3": "Risotto al Tartufo",
    "signature.sub4": "Finale Dolce",
    "signature.dish4": "Sfera di Cioccolato",

    "quote.text": "La cosa più onesta che uno chef possa fare è servire la stagione in un piatto, senza pretese, senza eccessi — solo chiarezza.",

    "chef.label": "Dietro i Fornelli",
    "chef.quote": "\"Cucino con la memoria e condisco con la curiosità.\"",
    "chef.body1": "Nato a Milano e formatosi in tre continenti, lo Chef Alessandro Riva porta una visione profondamente personale in ogni piatto. Dopo anni fondamentali in cucine bistellate a Parigi e un apprendistato reverenziale a Kyoto, è tornato in Italia con una filosofia chiara come il dashi: la semplicità è la disciplina più esigente.",
    "chef.body2": "Da ORA, Alessandro interpreta ogni stagione come un nuovo capitolo — senza mai ripetere un menu, affinando sempre la conversazione tra il terroir italiano e la tecnica giapponese.",
    "chef.ach1.label": "Riconoscimento Michelin",
    "chef.ach1.desc": "2 stelle · 2019–2024",
    "chef.ach2.label": "Esperienza Internazionale",
    "chef.ach2.desc": "Tokyo, Parigi, New York",
    "chef.ach3.label": "Filosofia Stagionale",
    "chef.ach3.desc": "Prodotti locali e artigianali",
    "chef.badge.role": "Executive Chef",

    "res.label": "Vieni da Noi",
    "res.title": "Prenota un Tavolo",
    "res.subtitle": "Accettiamo prenotazioni per gruppi da 2 a 12 ospiti.\nPer eventi più grandi, contattateci direttamente.",
    "res.name": "Nome e Cognome",
    "res.email": "Indirizzo Email",
    "res.notes": "Esigenze dietetiche o richieste speciali (opzionale)",
    "res.guest": "Ospite",
    "res.guests": "Ospiti",
    "res.submit": "Richiedi Prenotazione",
    "res.success.title": "Richiesta Ricevuta",
    "res.sending": "Invio in corso…",

    "gallery.label": "Atmosfera",
    "gallery.title": "La Galleria",

    "footer.tagline": "Cucina moderna radicata nella tradizione italiana e nella precisione giapponese. Un'esperienza prima ancora che un pasto.",
    "footer.findus": "Dove Siamo",
    "footer.hours.title": "Orari di Apertura",
    "footer.hours.thu": "Martedì – Giovedì",
    "footer.hours.fri": "Venerdì – Sabato",
    "footer.hours.sun": "Domenica",
    "footer.hours.mon": "Lunedì",
    "footer.hours.closed": "Chiuso",
    "footer.hours.note": "Prenotazione consigliata",
    "footer.navigate": "Naviga",
    "footer.copy": "© 2024 ORA Restaurant. Tutti i diritti riservati.",
    "footer.disclaimer": "Questo è un progetto portfolio fittizio creato a solo scopo dimostrativo. ORA Restaurant non esiste.",
  }
};

/* ── i18n engine ────────────────────────────────────────────── */
let currentLang = 'en';

function t(key) {
  return (translations[currentLang] && translations[currentLang][key]) ||
         (translations['en'] && translations['en'][key]) ||
         key;
}

function applyTranslations(lang) {
  currentLang = lang;
  document.documentElement.setAttribute('lang', lang);

  // data-i18n: set textContent (supports inline HTML like <em>)
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const val = t(key);
    // Allow safe HTML (only <em> tags used in headings)
    el.innerHTML = val;
  });

  // data-i18n-placeholder: set placeholder attribute
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    el.placeholder = t(key);
  });

  // Update select options for guests
  const guestSelect = document.getElementById('res-guests');
  if (guestSelect) {
    const guestSingular = t('res.guest');
    const guestPlural   = t('res.guests');
    Array.from(guestSelect.options).forEach((opt, i) => {
      const n = i + 1;
      opt.textContent = n + ' ' + (n === 1 ? guestSingular : guestPlural);
    });
  }
}

/* ── Language switcher ──────────────────────────────────────── */
(function () {
  const langBtns = document.querySelectorAll('.lang-btn');

  langBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const lang = btn.dataset.lang;
      if (lang === currentLang) return;

      // Update all buttons
      langBtns.forEach(b => b.classList.toggle('active', b.dataset.lang === lang));

      // Apply translations
      applyTranslations(lang);
    });
  });
})();

/* ── Navbar: scroll behaviour + mobile toggle ──────────────── */
(function () {
  const navbar = document.getElementById('navbar');
  const burger = document.getElementById('burger');
  const mobileMenu = document.getElementById('mobile-menu');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  }, { passive: true });

  burger.addEventListener('click', () => {
    burger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  mobileMenu.querySelectorAll('a').forEach(a => {
    a.addEventListener('click', () => {
      burger.classList.remove('open');
      mobileMenu.classList.remove('open');
    });
  });
})();

/* ── Scroll-reveal (IntersectionObserver) ───────────────────── */
(function () {
  const io = new IntersectionObserver(
    entries => entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    }),
    { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
  );

  const observe = () =>
    document.querySelectorAll('.reveal').forEach(el => io.observe(el));

  observe();

  new MutationObserver(observe).observe(document.body, {
    childList: true, subtree: true
  });
})();

/* ── Menu tabs ──────────────────────────────────────────────── */
(function () {
  const tabs = document.querySelectorAll('.menu-tab');
  const panels = document.querySelectorAll('.menu-panel');

  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;

      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));

      tab.classList.add('active');
      document.getElementById('panel-' + target).classList.add('active');
    });
  });
})();

/* ── Gallery lightbox ───────────────────────────────────────── */
(function () {
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');

  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('click', () => {
      const src = item.dataset.src;
      const alt = item.dataset.alt;
      lightboxImg.src = src;
      lightboxCaption.textContent = alt;
      lightbox.classList.add('show');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightbox.classList.remove('show');
    document.body.style.overflow = '';
  }

  lightboxClose.addEventListener('click', closeLightbox);
  lightbox.addEventListener('click', e => {
    if (e.target === lightbox) closeLightbox();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeLightbox();
  });
})();

/* ── Reservation form ────────────────────────────────────────── */
(function () {
  const form = document.getElementById('res-form');
  const success = document.getElementById('res-success');
  const nameInput = document.getElementById('res-name');
  const emailInput = document.getElementById('res-email');
  const emailSpan = document.getElementById('res-success-email');
  const nameSpan = document.getElementById('res-success-name');
  const submitBtn = document.getElementById('res-submit-btn');

  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    dateInput.min = new Date().toISOString().split('T')[0];
  }

  if (form) {
    form.addEventListener('submit', async e => {
      e.preventDefault();
      submitBtn.disabled = true;
      submitBtn.textContent = t('res.sending');

      await new Promise(r => setTimeout(r, 1000));

      nameSpan.textContent = nameInput.value;
      emailSpan.textContent = emailInput.value;

      // Update success title in current language
      const successTitle = document.querySelector('.res-success-title');
      if (successTitle) successTitle.textContent = t('res.success.title');

      form.style.display = 'none';
      success.classList.add('show');
    });
  }
})();
