"use client";

// ════════════════════════════════════════════════════════════
// ARTEMIS, Interactive Living Canvas
// Phase 1 · Complete Single-File JSX Prototype
// ─ All components · All translations · Simulated routing
// ════════════════════════════════════════════════════════════

import { useState, useEffect, useRef } from "react";

// ── §1  WHATSAPP ─────────────────────────────────────────────
const WA_NUM = "4915772015619";
const CAFE_URL = "https://cafeartists.org"; // Official Cafe Artist website
const wa = (msg) => `https://wa.me/${WA_NUM}?text=${encodeURIComponent(msg)}`;

const WA_MSGS = {
  en: {
    consult:    "Hello Artemis, I'd like to book a free creative consultation.",
    classes:    "Hello Artemis, I'm interested in your painting classes.",
    kids:       "Hello Artemis, I'm interested in children's art classes.",
    artwork:    "Hello Artemis, I'd like to inquire about purchasing an artwork.",
    commission: "Hello Artemis, I'd like to commission a custom painting.",
    logo:       "Hello Artemis, I need a logo design, let's discuss.",
    branding:   "Hello Artemis, I'm interested in branding & identity services.",
    website:    "Hello Artemis, I'd like to discuss a website design project.",
    graphic:    "Hello Artemis, I'm looking for graphic design services.",
    cafe:       "Hello Artemis, I'd like to learn more about Cafe Artist in Düsseldorf.",
  },
  de: {
    consult:    "Hallo Artemis, ich möchte eine kostenlose kreative Beratung buchen.",
    classes:    "Hallo Artemis, ich interessiere mich für Ihre Malkurse.",
    kids:       "Hallo Artemis, ich interessiere mich für Kinderkurse.",
    artwork:    "Hallo Artemis, ich möchte ein Kunstwerk anfragen.",
    commission: "Hallo Artemis, ich möchte ein individuelles Gemälde in Auftrag geben.",
    logo:       "Hallo Artemis, ich benötige ein Logo-Design.",
    branding:   "Hallo Artemis, ich interessiere mich für Branding und Markenidentität.",
    website:    "Hallo Artemis, ich möchte ein Webdesign-Projekt besprechen.",
    graphic:    "Hallo Artemis, ich benötige Grafikdesign-Leistungen.",
    cafe:       "Hallo Artemis, ich möchte mehr über das Cafe Artist in Düsseldorf erfahren.",
  },
  fa: {
    consult:    "سلام آرتمیس، می‌خواهم یک مشاوره خلاقانه رایگان بگیرم.",
    classes:    "سلام آرتمیس، به کلاس‌های نقاشی علاقه دارم.",
    kids:       "سلام آرتمیس، به کلاس‌های هنری کودکان علاقه دارم.",
    artwork:    "سلام آرتمیس، می‌خواهم درباره خرید اثر هنری سؤال کنم.",
    commission: "سلام آرتمیس، می‌خواهم یک نقاشی سفارشی سفارش دهم.",
    logo:       "سلام آرتمیس، برای طراحی لوگو نیاز به کمک دارم.",
    branding:   "سلام آرتمیس، به خدمات برندینگ و هویت بصری علاقه دارم.",
    website:    "سلام آرتمیس، می‌خواهم درباره طراحی وب‌سایت صحبت کنیم.",
    graphic:    "سلام آرتمیس، به خدمات طراحی گرافیک نیاز دارم.",
    cafe:       "سلام آرتمیس، می‌خواهم بیشتر درباره کافه آرتیست در دوسلدورف بدانم.",
  },
};

// ── §2  DESIGN TOKENS ────────────────────────────────────────
const C = {
  violet:   "#7C3AED",
  violetDim:"#5B21B6",
  indigo:   "#4338CA",
  magenta:  "#C026D3",
  cyan:     "#0891B2",
  coral:    "#F43F5E",
  ink:      "#08080F",
  inkLight: "#101020",
  inkMid:   "#1A1A2E",
  cream:    "#F4EFE8",
  creamDim: "#E8E1D8",
  text:     "#EDE8E3",
  textDim:  "#8884A0",
  border:   "rgba(255,255,255,0.07)",
  borderHi: "rgba(124,58,237,0.4)",
};

const F = {
  display: "'Cormorant Garamond', 'Palatino Linotype', Georgia, serif",
  body:    "'DM Sans', 'Inter', system-ui, sans-serif",
  fa:      "'Tahoma', 'Segoe UI', Arial, sans-serif",
};

// ── §3  TRANSLATIONS ─────────────────────────────────────────
const TR = {
  en: {
    dir: "ltr", isRTL: false,
    font: { body: F.body, display: F.display },
    nav: {
      home:"Home", biography:"Biography", services:"Services",
      portfolio:"Portfolio", artworks:"Artworks", classes:"Classes",
      cafe:"Cafe Artist", contact:"Contact",
    },
    hero: {
      eyebrow: "Artist · Designer · Educator · Düsseldorf",
      lines: ["Where Art, Design,", "and Emotion Become", "a Living Brand."],
      sub: "Artemis, painter, graphic designer, art educator, and founder of Cafe Artist in Düsseldorf, Germany.",
      cta1:"Book Consultation", cta2:"View Portfolio", cta3:"Explore Services",
    },
    home: {
      worlds_label:"Creative Universes", worlds_title:"Every work begins with a feeling.",
      worlds_sub:"Six disciplines. One visual language.",
      port_label:"Selected Works", port_cta:"View Full Portfolio →",
      cafe_label:"Cafe Artist · Düsseldorf",
      cafe_sub:"An artistic café in Düsseldorf where the community gathers, creates, and connects.",
      cafe_cta:"Discover the Café →",
      bio_label:"About Artemis",
      bio_pull:"More than fifteen years of painting, teaching, designing, and building creative spaces.",
      bio_cta:"Read her story →",
      classes_label:"Art Education",
      classes_sub:"Private lessons, group workshops, and children's classes, learning as creative act.",
      classes_cta:"View Classes →",
    },
    bio: {
      label:"About Artemis", title:"The Woman Behind the Name",
      intro:"Artemis is the artistic name of Niloofar Ghazanfarnezhad, a Persian artist born in 1993. Her story is one of borders crossed in pursuit of a single, uncompromising vision: to live a life made entirely of art. From Iran to Austria to Germany, every move was a step deeper into that calling.",
      chapters:[
        { period:"Origins, Born 1993", title:"A Persian Beginning",
          text:"Niloofar Ghazanfarnezhad was born in 1993 into a Persian world rich with poetry, pattern, and colour. From an early age, art was not a hobby but a language, the most honest way she knew to understand and answer the world around her. The name Artemis would come later; the artist was there from the start." },
        { period:"Age 21, Austria", title:"Crossing the First Border",
          text:"At twenty-one, Artemis left Iran for Austria to study art and design, carrying with her an ambition that refused to stay small. It was here she committed fully to an international life in art, immersing herself in European visual culture, sharpening her eye, and learning that passion alone is not enough, it must be matched by discipline and craft." },
        { period:"Germany, HBK Essen", title:"Fine Art at the Heart of NRW",
          text:"Following her dream further, Artemis moved to Germany to deepen her training in fine art. She studied Painting and Graphics at the Hochschule der bildenden Künste Essen (HBK Essen), the respected University of Fine Arts in North Rhine-Westphalia, and in September 2022 she graduated with a Bachelor of Fine Arts, a practice that moves fluidly between canvas, brand, and concept." },
        { period:"Since 2023, Educator", title:"Teaching the Next Generation",
          text:"Since 2023, Artemis has worked as an official school art teacher and educator, guiding children aged 6 to 11 through their very first encounters with art. For her, teaching young children is not a side role but a calling: planting curiosity, confidence, and a love of making at the age when it matters most. Alongside the school, she also mentors adults and young creatives in her own studio." },
        { period:"Düsseldorf, May 2025", title:"Cafe Artists, A Living Gallery",
          text:"In May 2025, Artemis founded Cafe Artists in Düsseldorf, now widely regarded as the city's leading art café and gallery. More than a café, it is a living cultural space: original works on every wall, a programme of exhibitions and creative events, and a home for the artistic community of NRW. Her paintings are collected by patrons across Germany and beyond." },
        { period:"2026, Co-Founder", title:"Parnil Studios, Brands That Grow",
          text:"In 2026, Artemis co-founded Parnil Studios (parnil.co), a creative studio and digital agency built to take businesses from zero to one hundred. From logo and brand identity to web design and complete digital presence, Parnil helps companies and brands grow, reach new customers, and turn creative vision into real income. It is the natural extension of her belief that beautiful design is also powerful business, where art and strategy finally meet." },
      ],
      philosophy: `"I crossed three countries to build a life out of art. I don't separate the canvas from the café, the lesson from the brand, they are all the same pursuit: to make beauty visible, and to invite people to live inside it."`,
      tl:[
        { y:"1993", t:"Niloofar Ghazanfarnezhad born in Iran, the artist later known as Artemis." },
        { y:"2014", t:"Moves to Austria at twenty-one to study art and design." },
        { y:"2017", t:"Relocates to Germany to pursue fine art at the highest level." },
        { y:"Sep 2022", t:"Graduates from HBK Essen with a Bachelor of Fine Arts in Painting & Graphics." },
        { y:"2023", t:"Becomes an official school art teacher, guiding children aged 6 to 11." },
        { y:"May 2025", t:"Founds Cafe Artists in Düsseldorf, art, culture, and community." },
        { y:"2026", t:"Co-founds Parnil Studios (parnil.co), a creative & digital agency for growing brands." },
        { y:"Now",  t:"Teaches all ages, curates art events across NRW, and exhibits for collectors." },
      ],
      cta:"Book a conversation →",
    },
    services: {
      label:"Services", title:"Creative Worlds",
      sub:"Each service is a distinct creative world, but they all speak the same language.",
    },
    portfolio: {
      label:"Portfolio", title:"Selected Works",
      sub:"A curated selection across painting, graphic design, branding, and web.",
      filters:["All","Paintings","Graphic Design","Logo & Brand","Web Design","Cafe Artist"],
    },
    artworks: {
      label:"Original Artworks", title:"Available Works",
      sub:"Original paintings, each unique, signed, and accompanied by a certificate of authenticity.",
      inquire:"Inquire via WhatsApp →", sold:"Sold", avail:"Available", on_req:"On Request",
    },
    classes: {
      label:"Art Education", title:"Classes & Workshops",
      sub:"From private mentorship to group discovery, learning that is as much about presence as technique.",
      book:"Book this class →",
    },
    cafe: {
      label:"Cafe Artist · Düsseldorf",
      title:"A Café Painted by Its Founder",
      intro:"In the heart of Düsseldorf, Artemis created more than a café. She created an atmosphere, where art hangs not for decoration, but for dialogue. Where coffee is served with intention.",
      story:"Cafe Artist was born from a simple belief: creativity belongs in everyday life, not only in galleries and studios. When Artemis opened the café in Düsseldorf, she designed every detail, from the art on the walls to the typography on the menu. The result is a space that feels simultaneously intimate and expansive.",
      events:"The café hosts regular artistic events, exhibitions, creative evenings, live performances, and community workshops. It has become a recognised cultural hub in Düsseldorf, known for its atmosphere, curated art, and the visible creative energy of its founder.",
      address:"Düsseldorf, Germany",
      hours:"Open Tuesday – Sunday",
      map_cta:"Get Directions →",
      wa_cta:"Contact via WhatsApp",
      e_label:"Events & Community",
      s_label:"The Story",
      v_label:"Visit",
    },
    contact: {
      label:"Let's Connect", title:"Start a Conversation",
      sub:"Whether you need a painting, a logo, a class, or a complete brand, the first step is a conversation.",
      f_name:"Your name", f_lang:"Preferred language",
      f_svc:"I'm interested in…", f_type:"Describe your project or question",
      f_budget:"Budget range", f_time:"Best time to reach you",
      submit:"Send via WhatsApp →",
      note:"Clicking send opens WhatsApp with a pre-filled message. No data is stored.",
      svc_opts:["Consultation","Painting Classes","Children's Classes","Artwork Purchase",
                "Custom Commission","Logo Design","Branding","Website Design","Graphic Design","Cafe Artist"],
      budget_opts:["Not sure yet","Under €500","€500 – €1,000","€1,000 – €3,000","€3,000+"],
      time_opts:["Morning (9:00–12:00)","Afternoon (12:00–17:00)","Evening (17:00–20:00)"],
    },
    cmn: { back:"← Back", wa:"WhatsApp", book:"Book Now", view:"View", inquire:"Inquire",
           on_req:"On Request", more:"Learn More →", avail:"Available", sold:"Sold",
           detail:"View Details →", philosophy:"Philosophy", journey:"Creative Journey" },
  },

  de: {
    dir: "ltr", isRTL: false,
    font: { body: F.body, display: F.display },
    nav: {
      home:"Start", biography:"Biografie", services:"Leistungen",
      portfolio:"Portfolio", artworks:"Kunstwerke", classes:"Kurse",
      cafe:"Cafe Artist", contact:"Kontakt",
    },
    hero: {
      eyebrow: "Künstlerin · Designerin · Lehrerin · Düsseldorf",
      lines: ["Wo Kunst, Design", "und Gefühl zu einer", "lebendigen Marke werden."],
      sub: "Artemis, Malerin, Grafikdesignerin, Kunstlehrerin und Gründerin des Cafe Artist in Düsseldorf.",
      cta1:"Beratung buchen", cta2:"Portfolio ansehen", cta3:"Leistungen entdecken",
    },
    home: {
      worlds_label:"Kreative Welten", worlds_title:"Jedes Werk beginnt mit einem Gefühl.",
      worlds_sub:"Sechs Disziplinen. Eine visuelle Sprache.",
      port_label:"Ausgewählte Arbeiten", port_cta:"Gesamtes Portfolio →",
      cafe_label:"Cafe Artist · Düsseldorf",
      cafe_sub:"Ein künstlerisches Café in Düsseldorf, wo Gemeinschaft, Kreativität und Kultur aufeinandertreffen.",
      cafe_cta:"Das Café entdecken →",
      bio_label:"Über Artemis",
      bio_pull:"Mehr als fünfzehn Jahre Malen, Unterrichten, Gestalten und kreative Räume aufbauen.",
      bio_cta:"Ihre Geschichte lesen →",
      classes_label:"Kunstunterricht",
      classes_sub:"Private Stunden, Gruppenworkshops und Kinderkurse, Lernen als kreativer Akt.",
      classes_cta:"Kurse ansehen →",
    },
    bio: {
      label:"Über Artemis", title:"Die Frau hinter dem Namen",
      intro:"Artemis ist der Künstlername von Niloofar Ghazanfarnezhad, einer 1993 geborenen persischen Künstlerin. Ihre Geschichte ist eine von überschrittenen Grenzen, getragen von einer einzigen, kompromisslosen Vision: ein Leben ganz aus Kunst zu führen. Vom Iran über Österreich nach Deutschland war jeder Schritt ein tieferes Eintauchen in diese Berufung.",
      chapters:[
        { period:"Ursprung, geboren 1993", title:"Ein persischer Anfang",
          text:"Niloofar Ghazanfarnezhad wurde 1993 in eine persische Welt voller Poesie, Muster und Farbe hineingeboren. Schon früh war Kunst kein Hobby, sondern eine Sprache, die ehrlichste Art, die Welt um sie herum zu verstehen und ihr zu antworten. Der Name Artemis kam später; die Künstlerin war von Anfang an da." },
        { period:"Mit 21, Österreich", title:"Die erste Grenze überschreiten",
          text:"Mit einundzwanzig verließ Artemis den Iran in Richtung Österreich, um Kunst und Design zu studieren, getragen von einem Ehrgeiz, der sich nicht klein halten ließ. Hier verschrieb sie sich vollständig einem internationalen Leben in der Kunst, vertiefte sich in die europäische Bildkultur und lernte, dass Leidenschaft allein nicht genügt, sie braucht Disziplin und Handwerk." },
        { period:"Deutschland, HBK Essen", title:"Bildende Kunst im Herzen von NRW",
          text:"Ihrem Traum weiter folgend, zog Artemis nach Deutschland, um ihre künstlerische Ausbildung zu vertiefen. Sie studierte Malerei und Grafik an der Hochschule der bildenden Künste Essen (HBK Essen) in Nordrhein-Westfalen und schloss im September 2022 mit dem Bachelor of Fine Arts ab, eine Praxis, die sich fließend zwischen Leinwand, Marke und Konzept bewegt." },
        { period:"Seit 2023, Pädagogin", title:"Die nächste Generation lehren",
          text:"Seit 2023 arbeitet Artemis als offizielle Kunstlehrerin und Pädagogin an einer Schule und begleitet Kinder im Alter von 6 bis 11 Jahren bei ihren allerersten Begegnungen mit der Kunst. Das Unterrichten junger Kinder ist für sie keine Nebenrolle, sondern Berufung: Neugier, Selbstvertrauen und Freude am Gestalten zu wecken, in dem Alter, in dem es am meisten zählt. Daneben begleitet sie Erwachsene und junge Kreative in ihrem eigenen Atelier." },
        { period:"Düsseldorf, Mai 2025", title:"Cafe Artists, Eine lebendige Galerie",
          text:"Im Mai 2025 gründete Artemis das Cafe Artists in Düsseldorf, heute weithin als das führende Kunst-Café und die führende Galerie der Stadt anerkannt. Mehr als ein Café ist es ein lebendiger Kulturraum: Originalwerke an jeder Wand, ein Programm aus Ausstellungen und kreativen Veranstaltungen und eine Heimat für die Kunstgemeinschaft in NRW. Ihre Gemälde werden von Sammlern in ganz Deutschland und darüber hinaus gesammelt." },
        { period:"2026, Mitgründerin", title:"Parnil Studios, Marken, die wachsen",
          text:"2026 war Artemis Mitgründerin von Parnil Studios (parnil.co), einem Kreativstudio und einer Digitalagentur, die Unternehmen von null auf hundert bringt. Von Logo und Markenidentität über Webdesign bis zur kompletten digitalen Präsenz hilft Parnil Unternehmen und Marken zu wachsen, neue Kunden zu gewinnen und kreative Vision in echten Umsatz zu verwandeln. Es ist die natürliche Erweiterung ihrer Überzeugung, dass schönes Design auch starkes Geschäft ist, wo Kunst und Strategie endlich zusammentreffen." },
      ],
      philosophy: `„Ich habe drei Länder durchquert, um ein Leben aus Kunst zu erschaffen. Ich trenne die Leinwand nicht vom Café, die Lektion nicht von der Marke, sie alle sind dasselbe Streben: Schönheit sichtbar zu machen und Menschen einzuladen, in ihr zu leben."`,
      tl:[
        { y:"1993", t:"Niloofar Ghazanfarnezhad im Iran geboren, später bekannt als Artemis." },
        { y:"2014", t:"Zieht mit einundzwanzig nach Österreich, um Kunst und Design zu studieren." },
        { y:"2017", t:"Übersiedelt nach Deutschland, um bildende Kunst auf höchstem Niveau zu verfolgen." },
        { y:"Sep 2022", t:"Schließt die HBK Essen mit dem Bachelor of Fine Arts in Malerei & Grafik ab." },
        { y:"2023", t:"Wird offizielle Kunstlehrerin und begleitet Kinder von 6 bis 11 Jahren." },
        { y:"Mai 2025", t:"Gründet das Cafe Artists in Düsseldorf, Kunst, Kultur und Gemeinschaft." },
        { y:"2026", t:"Mitgründerin von Parnil Studios (parnil.co), Kreativ- & Digitalagentur für wachsende Marken." },
        { y:"Heute", t:"Unterrichtet alle Altersgruppen, kuratiert Kunstevents in ganz NRW und stellt für Sammler aus." },
      ],
      cta:"Ein Gespräch buchen →",
    },
    services: {
      label:"Leistungen", title:"Kreative Welten",
      sub:"Jede Leistung ist eine eigene kreative Welt, aber alle sprechen dieselbe Sprache.",
    },
    portfolio: {
      label:"Portfolio", title:"Ausgewählte Arbeiten",
      sub:"Eine kuratierte Auswahl aus Malerei, Grafikdesign, Branding und Webdesign.",
      filters:["Alle","Gemälde","Grafikdesign","Logo & Marke","Webdesign","Cafe Artist"],
    },
    artworks: {
      label:"Originale Kunstwerke", title:"Verfügbare Werke",
      sub:"Originalgemälde, einzigartig, signiert und mit Echtheitszertifikat.",
      inquire:"Per WhatsApp anfragen →", sold:"Verkauft", avail:"Verfügbar", on_req:"Auf Anfrage",
    },
    classes: {
      label:"Kunstunterricht", title:"Kurse & Workshops",
      sub:"Von privatem Mentoring bis zur Gruppenentdeckung, Unterricht als kreativer Akt.",
      book:"Diesen Kurs buchen →",
    },
    cafe: {
      label:"Cafe Artist · Düsseldorf",
      title:"Ein Café, das von seiner Gründerin gemalt wurde",
      intro:"Im Herzen von Düsseldorf schuf Artemis mehr als ein Café, eine Atmosphäre, in der Kunst nicht zur Dekoration hängt, sondern zum Dialog einlädt.",
      story:"Das Cafe Artist entstand aus einem einfachen Glauben: Kreativität gehört ins Alltagsleben. Als Artemis das Café eröffnete, gestaltete sie jedes Detail selbst, von der Kunst an den Wänden bis zur Typografie der Karte.",
      events:"Das Café veranstaltet regelmäßig Ausstellungen, kreative Abende und Community-Workshops. Es ist zum kulturellen Treffpunkt Düsseldorfs geworden.",
      address:"Düsseldorf, Deutschland",
      hours:"Geöffnet Dienstag – Sonntag",
      map_cta:"Route anzeigen →",
      wa_cta:"Per WhatsApp kontaktieren",
      e_label:"Events & Gemeinschaft",
      s_label:"Die Geschichte",
      v_label:"Besuchen",
    },
    contact: {
      label:"Kontakt aufnehmen", title:"Ein Gespräch beginnen",
      sub:"Ob Gemälde, Logo, Kurs oder Marke, der erste Schritt ist ein Gespräch.",
      f_name:"Ihr Name", f_lang:"Bevorzugte Sprache",
      f_svc:"Ich interessiere mich für…", f_type:"Beschreiben Sie Ihr Projekt",
      f_budget:"Budgetrahmen", f_time:"Beste Erreichbarkeit",
      submit:"Über WhatsApp senden →",
      note:"Durch Klicken wird WhatsApp mit einer vorausgefüllten Nachricht geöffnet. Keine Daten werden gespeichert.",
      svc_opts:["Beratung","Malkurse","Kinderkurse","Kunstwerk kaufen","Auftragsarbeit",
                "Logo-Design","Branding","Webdesign","Grafikdesign","Cafe Artist"],
      budget_opts:["Noch nicht sicher","Unter 500 €","500 – 1.000 €","1.000 – 3.000 €","3.000 €+"],
      time_opts:["Morgens (9–12 Uhr)","Nachmittags (12–17 Uhr)","Abends (17–20 Uhr)"],
    },
    cmn: { back:"← Zurück", wa:"WhatsApp", book:"Jetzt buchen", view:"Ansehen", inquire:"Anfragen",
           on_req:"Auf Anfrage", more:"Mehr erfahren →", avail:"Verfügbar", sold:"Verkauft",
           detail:"Details ansehen →", philosophy:"Philosophie", journey:"Kreativer Werdegang" },
  },

  fa: {
    dir: "rtl", isRTL: true,
    font: { body: F.fa, display: F.fa },
    nav: {
      home:"خانه", biography:"بیوگرافی", services:"خدمات",
      portfolio:"پورتفولیو", artworks:"آثار هنری", classes:"کلاس‌ها",
      cafe:"کافه آرتیست", contact:"تماس",
    },
    hero: {
      eyebrow: "هنرمند · طراح · مدرس · دوسلدورف",
      lines: ["جایی که هنر، طراحی", "و احساس به یک", "برند زنده تبدیل می‌شوند."],
      sub: "آرتمیس, نقاش، طراح گرافیک، مدرس هنر و بنیان‌گذار کافه آرتیست در دوسلدورف، آلمان.",
      cta1:"رزرو مشاوره", cta2:"مشاهده آثار", cta3:"خدمات",
    },
    home: {
      worlds_label:"جهان‌های خلاقانه", worlds_title:"هر اثر با یک احساس آغاز می‌شود.",
      worlds_sub:"شش رشته. یک زبان بصری.",
      port_label:"آثار منتخب", port_cta:"← مشاهده کامل پورتفولیو",
      cafe_label:"کافه آرتیست · دوسلدورف",
      cafe_sub:"کافه‌ای هنری در دوسلدورف که جامعه در آن گرد می‌آید، خلق می‌کند و ارتباط می‌گیرد.",
      cafe_cta:"← کشف کافه",
      bio_label:"درباره آرتمیس",
      bio_pull:"بیش از پانزده سال نقاشی، تدریس، طراحی و ساختن فضاهای خلاقانه.",
      bio_cta:"← بخوانید داستانش را",
      classes_label:"آموزش هنر",
      classes_sub:"کلاس‌های خصوصی، کارگاه‌های گروهی و کلاس‌های کودکان.",
      classes_cta:"← مشاهده کلاس‌ها",
    },
    bio: {
      label:"درباره آرتمیس", title:"زنی پشت این نام",
      intro:"آرتمیس نام هنری نیلوفر غضنفرنژاد است، هنرمندی ایرانی متولد ۱۹۹۳. داستان او داستان عبور از مرزهاست در پی یک رؤیای بی‌مصالحه: زندگی‌ای که تماماً از هنر ساخته شده باشد. از ایران به اتریش و سپس به آلمان، هر حرکت گامی عمیق‌تر در دل همین رسالت بود.",
      chapters:[
        { period:"ریشه‌ها، متولد ۱۹۹۳", title:"آغازی ایرانی",
          text:"نیلوفر غضنفرنژاد در سال ۱۹۹۳ در جهانی ایرانی، سرشار از شعر، نقش و رنگ، به دنیا آمد. از همان کودکی، هنر برای او سرگرمی نبود بلکه یک زبان بود؛ صادقانه‌ترین راهی که برای فهم جهان و پاسخ به آن می‌شناخت. نام آرتمیس بعدها آمد؛ اما هنرمند از همان آغاز آنجا بود." },
        { period:"در ۲۱ سالگی، اتریش", title:"عبور از نخستین مرز",
          text:"در بیست‌ویک سالگی، آرتمیس ایران را به مقصد اتریش ترک کرد تا هنر و طراحی بخواند، با جاه‌طلبی‌ای که حاضر نبود کوچک بماند. اینجا بود که به‌طور کامل خود را وقف یک زندگی بین‌المللی در هنر کرد، در فرهنگ بصری اروپا غرق شد، نگاهش را تیزتر کرد و آموخت که اشتیاق به‌تنهایی کافی نیست؛ باید با انضباط و مهارت همراه شود." },
        { period:"آلمان، HBK Essen", title:"هنرهای زیبا در قلب NRW",
          text:"در پی رؤیایش، آرتمیس به آلمان نقل مکان کرد تا آموزش هنری‌اش را عمیق‌تر کند. او در رشته نقاشی و گرافیک در هوخ‌شوله هنرهای زیبای اسن (HBK Essen)، دانشگاه معتبر هنرهای زیبا در ایالت نوردراین وستفالن تحصیل کرد و در سپتامبر ۲۰۲۲ با مدرک کارشناسی هنرهای زیبا فارغ‌التحصیل شد؛ تمرینی که به‌روانی میان بوم، برند و مفهوم حرکت می‌کند." },
        { period:"از ۲۰۲۳، مربی", title:"آموزش نسل آینده",
          text:"از سال ۲۰۲۳، آرتمیس به‌عنوان معلم رسمی هنر و مربی در مدرسه فعالیت می‌کند و کودکان ۶ تا ۱۱ ساله را در نخستین رویارویی‌هایشان با هنر همراهی می‌کند. برای او آموزش کودکان یک نقش فرعی نیست، بلکه یک رسالت است: کاشتن کنجکاوی، اعتمادبه‌نفس و عشق به آفریدن، درست در سنی که بیش از همه اهمیت دارد. در کنار مدرسه، او بزرگسالان و جوانان خلاق را نیز در استودیوی خود راهنمایی می‌کند." },
        { period:"دوسلدورف، مه ۲۰۲۵", title:"کافه آرتیست، گالری‌ای زنده",
          text:"در مه ۲۰۲۵، آرتمیس کافه آرتیست را در دوسلدورف بنیان گذاشت؛ کافه و گالری‌ای که اکنون به‌طور گسترده پیشروترین کافه‌هنری شهر شناخته می‌شود. این مکان بیش از یک کافه است: فضایی فرهنگی و زنده با آثار اصیل روی هر دیوار، برنامه‌ای از نمایشگاه‌ها و رویدادهای خلاقانه، و خانه‌ای برای جامعه هنری NRW. نقاشی‌هایش توسط مجموعه‌داران در سراسر آلمان و فراتر از آن گردآوری می‌شوند." },
        { period:"۲۰۲۶، هم‌بنیان‌گذار", title:"پارنیل استودیو، برندهایی که رشد می‌کنند",
          text:"در سال ۲۰۲۶، آرتمیس هم‌بنیان‌گذار پارنیل استودیو (parnil.co) شد؛ یک استودیوی خلاق و آژانس دیجیتال که کسب‌وکارها را از صفر تا صد می‌رساند. از لوگو و هویت برند گرفته تا طراحی وب و حضور دیجیتال کامل، پارنیل به شرکت‌ها و برندها کمک می‌کند رشد کنند، مشتریان تازه جذب کنند و چشم‌انداز خلاقانه را به درآمد واقعی تبدیل کنند. این امتداد طبیعی این باور اوست که طراحی زیبا، تجارتی قدرتمند نیز هست؛ جایی که هنر و استراتژی سرانجام به هم می‌رسند." },
      ],
      philosophy: "«من سه کشور را پشت سر گذاشتم تا زندگی‌ای از جنس هنر بسازم. بوم را از کافه جدا نمی‌کنم، درس را از برند؛ همه یک جست‌وجوی واحدند: آشکار کردن زیبایی، و دعوت مردم به زندگی در دل آن.»",
      tl:[
        { y:"۱۹۹۳", t:"نیلوفر غضنفرنژاد در ایران متولد شد؛ هنرمندی که بعدها آرتمیس نام گرفت." },
        { y:"۲۰۱۴", t:"در بیست‌ویک سالگی برای تحصیل هنر و طراحی به اتریش رفت." },
        { y:"۲۰۱۷", t:"برای دنبال کردن هنرهای زیبا در بالاترین سطح به آلمان نقل مکان کرد." },
        { y:"سپتامبر ۲۰۲۲", t:"فارغ‌التحصیلی از HBK Essen با مدرک کارشناسی هنرهای زیبا در نقاشی و گرافیک." },
        { y:"۲۰۲۳", t:"معلم رسمی هنر؛ همراهی کودکان ۶ تا ۱۱ ساله در مدرسه." },
        { y:"مه ۲۰۲۵", t:"تأسیس کافه آرتیست در دوسلدورف؛ هنر، فرهنگ و جامعه." },
        { y:"۲۰۲۶", t:"هم‌بنیان‌گذار پارنیل استودیو (parnil.co)؛ استودیوی خلاق و آژانس دیجیتال برای رشد برندها." },
        { y:"اکنون", t:"تدریس برای همه سنین، تنظیم رویدادهای هنری در سراسر NRW و نمایش آثار برای مجموعه‌داران." },
      ],
      cta:"← رزرو گفتگو",
    },
    services: {
      label:"خدمات", title:"جهان‌های خلاقانه",
      sub:"هر خدمت یک جهان خلاقانه مجزاست, اما همه یک زبان صحبت می‌کنند.",
    },
    portfolio: {
      label:"پورتفولیو", title:"آثار منتخب",
      sub:"مجموعه‌ای از نقاشی، طراحی گرافیک، برندینگ و وب.",
      filters:["همه","نقاشی","طراحی گرافیک","لوگو و برند","طراحی وب","کافه آرتیست"],
    },
    artworks: {
      label:"آثار هنری اصیل", title:"آثار موجود",
      sub:"نقاشی‌های اصیل, هر کدام منحصربه‌فرد، امضا شده و با گواهی اصالت.",
      inquire:"← استعلام از طریق واتساپ", sold:"فروخته شده", avail:"موجود", on_req:"با استعلام",
    },
    classes: {
      label:"آموزش هنر", title:"کلاس‌ها و کارگاه‌ها",
      sub:"از راهنمایی خصوصی تا کشف گروهی, آموزشی که درباره حضور و تکنیک است.",
      book:"← رزرو این کلاس",
    },
    cafe: {
      label:"کافه آرتیست · دوسلدورف",
      title:"کافه‌ای که بنیان‌گذارش نقاشی‌اش کرد",
      intro:"در قلب دوسلدورف، آرتمیس بیش از یک کافه ساخت, یک اتمسفر ساخت: جایی که هنر برای دیالوگ آویخته می‌شود، نه تزئین.",
      story:"کافه آرتیست از یک باور ساده متولد شد: خلاقیت به زندگی روزمره تعلق دارد، نه فقط به گالری‌ها. آرتمیس هر جزئیات را خودش طراحی کرد, از هنر روی دیوارها تا تایپوگرافی منو.",
      events:"کافه به‌طور منظم رویدادهای هنری برگزار می‌کند, نمایشگاه‌ها، شب‌های خلاقانه، اجراهای زنده و کارگاه‌های جامعه.",
      address:"دوسلدورف، آلمان",
      hours:"سه‌شنبه تا یکشنبه باز است",
      map_cta:"← مسیر",
      wa_cta:"تماس از طریق واتساپ",
      e_label:"رویدادها و جامعه",
      s_label:"داستان",
      v_label:"بازدید",
    },
    contact: {
      label:"ارتباط با ما", title:"شروع یک گفتگو",
      sub:"چه نقاشی، چه لوگو، چه کلاس یا برند کامل, اولین قدم یک گفتگوست.",
      f_name:"نام شما", f_lang:"زبان ترجیحی",
      f_svc:"به چه چیزی علاقه دارید…", f_type:"پروژه یا سؤال خود را توضیح دهید",
      f_budget:"محدوده بودجه", f_time:"بهترین زمان برای تماس",
      submit:"← ارسال از طریق واتساپ",
      note:"با کلیک، واتساپ با پیام پیش‌پر شده باز می‌شود. هیچ داده‌ای ذخیره نمی‌شود.",
      svc_opts:["مشاوره","کلاس‌های نقاشی","کلاس کودکان","خرید اثر هنری","سفارش نقاشی",
                "طراحی لوگو","برندینگ","طراحی وب‌سایت","طراحی گرافیک","کافه آرتیست"],
      budget_opts:["هنوز مطمئن نیستم","زیر ۵۰۰ یورو","۵۰۰ تا ۱۰۰۰ یورو","۱۰۰۰ تا ۳۰۰۰ یورو","بیش از ۳۰۰۰ یورو"],
      time_opts:["صبح (۹–۱۲)","بعدازظهر (۱۲–۱۷)","عصر (۱۷–۲۰)"],
    },
    cmn: { back:"→ بازگشت", wa:"واتساپ", book:"رزرو کنید", view:"مشاهده", inquire:"استعلام",
           on_req:"با استعلام", more:"← بیشتر بدانید", avail:"موجود", sold:"فروخته شده",
           detail:"← جزئیات", philosophy:"فلسفه", journey:"مسیر خلاقانه" },
  },
};

// ── §4  DATA ARRAYS ──────────────────────────────────────────

const SERVICES = [
  { id:"paintings",   icon:"🎨", color: C.violet,   en:"Original Paintings",    de:"Originale Gemälde",      fa:"نقاشی‌های اصیل",
    en_desc:"Unique canvases born from years of artistic practice, oil, acrylic, mixed media.",
    de_desc:"Einzigartige Leinwände aus jahrelanger künstlerischer Praxis.",
    fa_desc:"بوم‌های منحصربه‌فرد از سال‌ها تمرین هنری.",
    en_for:"Collectors, interior designers, and anyone seeking original art with soul.",
    de_for:"Sammler, Innenarchitekten und alle, die originale Kunst mit Seele suchen.",
    fa_for:"کلکتورها، طراحان داخلی و هر کسی که به دنبال هنر اصیل با روح است.",
    en_inc:["Original signed artwork","Certificate of authenticity","Artist's statement","Shipping guidance"],
    de_inc:["Originales signiertes Kunstwerk","Echtheitszertifikat","Künstlerstatement","Versandberatung"],
    fa_inc:["اثر هنری اصیل امضا شده","گواهی اصالت","بیانیه هنرمند","راهنمای حمل‌ونقل"],
    wa:"artwork" },
  { id:"commission",  icon:"✍️", color: C.magenta,  en:"Custom Commissions",     de:"Auftragsarbeiten",        fa:"سفارشات سفارشی",
    en_desc:"A painting created entirely around you, your story, your space, your feeling.",
    de_desc:"Ein Gemälde, das ganz um Sie herum geschaffen wird, Ihre Geschichte, Ihr Raum.",
    fa_desc:"نقاشی‌ای که کاملاً حول شما ساخته می‌شود, داستان، فضا و احساس شما.",
    en_for:"Those who want a deeply personal, one-of-a-kind artwork made for their life.",
    de_for:"Menschen, die ein zutiefst persönliches, einzigartiges Kunstwerk möchten.",
    fa_for:"کسانی که اثری بسیار شخصی و یکتا می‌خواهند.",
    en_inc:["Initial consultation","Concept sketches","Progress updates","Final signed work","Authenticity certificate"],
    de_inc:["Erstberatung","Konzeptskizzen","Fortschrittsupdates","Finales signiertes Werk","Echtheitszertifikat"],
    fa_inc:["مشاوره اولیه","طرح‌های مفهومی","به‌روزرسانی پیشرفت","اثر نهایی امضا شده","گواهی اصالت"],
    wa:"commission" },
  { id:"classes",     icon:"🖌️", color: C.cyan,     en:"Painting Classes",       de:"Malkurse",                fa:"کلاس‌های نقاشی",
    en_desc:"Private and group painting sessions for adults of all levels, from first brushstroke to advanced technique.",
    de_desc:"Private und Gruppenmalstunden für Erwachsene aller Niveaus.",
    fa_desc:"جلسات نقاشی خصوصی و گروهی برای بزرگسالان در تمام سطوح.",
    en_for:"Adults seeking creative expression, beginners and experienced painters alike.",
    de_for:"Erwachsene, die kreativen Ausdruck suchen, Anfänger und Fortgeschrittene.",
    fa_for:"بزرگسالانی که به دنبال بیان خلاقانه هستند.",
    en_inc:["All materials provided","Personalised guidance","Small group or 1-on-1","Flexible scheduling"],
    de_inc:["Alle Materialien inklusive","Persönliche Begleitung","Klein- oder Einzelunterricht","Flexible Zeiten"],
    fa_inc:["تمام مواد فراهم شده","راهنمایی شخصی","گروه کوچک یا فردی","برنامه‌ریزی انعطاف‌پذیر"],
    wa:"classes" },
  { id:"kids",        icon:"🌈", color:"#10B981",   en:"Children's Art Classes",  de:"Kinderkurse",             fa:"کلاس‌های هنری کودکان",
    en_desc:"Playful, structured art sessions for children, building creativity, confidence, and visual thinking.",
    de_desc:"Spielerische, strukturierte Kunstkurse für Kinder, Kreativität und Vertrauen aufbauen.",
    fa_desc:"جلسات هنری پربازی و ساختاریافته برای کودکان, خلاقیت و اعتماد به نفس.",
    en_for:"Children ages 5–14 who love to create, draw, paint, and explore.",
    de_for:"Kinder von 5–14 Jahren, die gerne erschaffen, zeichnen und malen.",
    fa_for:"کودکان ۵ تا ۱۴ ساله که عاشق خلق کردن، نقاشی و کاوش هستند.",
    en_inc:["Age-appropriate curriculum","All materials included","Small groups","Certificate of participation"],
    de_inc:["Altersgerechter Lehrplan","Alle Materialien","Kleingruppen","Teilnahmeurkunde"],
    fa_inc:["برنامه درسی متناسب با سن","تمام مواد","گروه‌های کوچک","گواهی شرکت"],
    wa:"kids" },
  { id:"logo",        icon:"◈",  color: C.violet,   en:"Logo Design",            de:"Logo-Design",             fa:"طراحی لوگو",
    en_desc:"Marks that mean something. Logo design rooted in visual intelligence and artistic precision.",
    de_desc:"Zeichen, die bedeuten. Logo-Design verankert in visueller Intelligenz.",
    fa_desc:"نشان‌هایی که معنا دارند. طراحی لوگو با ریشه در هوش بصری.",
    en_for:"Businesses, personal brands, studios, and organisations needing a timeless identity mark.",
    de_for:"Unternehmen, persönliche Marken und Organisationen, die ein zeitloses Zeichen brauchen.",
    fa_for:"کسب‌وکارها، برندهای شخصی و سازمان‌هایی که به نشان هویت ماندگار نیاز دارند.",
    en_inc:["Brand discovery session","3 logo concepts","2 revision rounds","Full file package (SVG, PNG, PDF)","Mini brand guide"],
    de_inc:["Marken-Discovery","3 Logo-Konzepte","2 Revisionsrunden","Vollständiges Dateipaket","Mini-Markenguide"],
    fa_inc:["جلسه کشف برند","۳ مفهوم لوگو","۲ دور بازبینی","پکیج کامل فایل","راهنمای کوچک برند"],
    wa:"logo" },
  { id:"branding",    icon:"◎",  color: C.indigo,   en:"Branding & Identity",    de:"Branding & Identität",    fa:"برندینگ و هویت",
    en_desc:"Complete visual identity systems, from colour and typography to tone, texture, and application.",
    de_desc:"Vollständige visuelle Identitätssysteme, Farbe, Typografie, Ton und Anwendung.",
    fa_desc:"سیستم‌های کامل هویت بصری, رنگ، تایپوگرافی، لحن و کاربرد.",
    en_for:"Brands ready to invest in a coherent, professional visual language.",
    de_for:"Marken, die in eine kohärente, professionelle visuelle Sprache investieren möchten.",
    fa_for:"برندهایی آماده سرمایه‌گذاری در یک زبان بصری منسجم.",
    en_inc:["Logo & visual mark","Colour system","Typography system","Brand guidelines","Stationery design","Social media kit"],
    de_inc:["Logo & visuelles Zeichen","Farbsystem","Typografiesystem","Markenrichtlinien","Briefpapier","Social-Media-Kit"],
    fa_inc:["لوگو و نشان بصری","سیستم رنگ","سیستم تایپوگرافی","دستورالعمل‌های برند","طراحی ملزومات","کیت شبکه اجتماعی"],
    wa:"branding" },
  { id:"website",     icon:"◉",  color: C.cyan,     en:"Website Design",         de:"Webdesign",               fa:"طراحی وب‌سایت",
    en_desc:"Websites designed as experiences. Visual storytelling, clean architecture, and emotional precision.",
    de_desc:"Webseiten als Erlebnisse gestaltet. Visuelles Storytelling und emotionale Präzision.",
    fa_desc:"وب‌سایت‌هایی طراحی شده به عنوان تجربه. روایت بصری و دقت احساسی.",
    en_for:"Artists, creatives, studios, small businesses, and personal brands.",
    de_for:"Künstler, Kreative, Studios und kleine Unternehmen.",
    fa_for:"هنرمندان، خلاقان، استودیوها و کسب‌وکارهای کوچک.",
    en_inc:["UX strategy","Visual design (desktop & mobile)","Content structure","Delivery ready for development","Optional: full build"],
    de_inc:["UX-Strategie","Visuelles Design","Inhaltsstruktur","Entwicklungsfertige Lieferung","Optional: Vollentwicklung"],
    fa_inc:["استراتژی UX","طراحی بصری","ساختار محتوا","آماده برای توسعه","اختیاری: ساخت کامل"],
    wa:"website" },
  { id:"graphic",     icon:"◐",  color: C.magenta,  en:"Graphic Design",         de:"Grafikdesign",            fa:"طراحی گرافیک",
    en_desc:"Visual communication at every scale, print, digital, editorial, campaign, or social.",
    de_desc:"Visuelle Kommunikation auf jeder Ebene, Print, Digital, Editorial, Kampagne.",
    fa_desc:"ارتباط بصری در هر مقیاس, چاپ، دیجیتال، ادیتوریال، کمپین.",
    en_for:"Businesses, events, publications, and anyone who communicates visually.",
    de_for:"Unternehmen, Veranstaltungen und alle, die visuell kommunizieren.",
    fa_for:"کسب‌وکارها، رویدادها و هر کسی که به صورت بصری ارتباط برقرار می‌کند.",
    en_inc:["Posters & flyers","Social media graphics","Editorial layouts","Presentation design","Print-ready files"],
    de_inc:["Poster & Flyer","Social-Media-Grafiken","Editoriallayouts","Präsentationsdesign","Druckfertige Dateien"],
    fa_inc:["پوستر و تراکت","گرافیک شبکه اجتماعی","طرح‌بندی ادیتوریال","طراحی ارائه","فایل‌های آماده چاپ"],
    wa:"graphic" },
];

// ═══════════════════════════════════════════════════════════════════════
// SANITY CMS DATA LAYER
// Only ArtworksPage and PortfolioPage connect to Sanity CMS.
// All other pages remain static JSX / Next.js content.
//
// HOW TO CONNECT IN NEXT.JS:
//   1. npm install @sanity/client next-sanity
//   2. Create /sanity/client.js with your projectId + dataset
//   3. Replace sanityLikeArtworks with:
//        const artworks = await client.fetch(`
//          *[_type == "artwork"] | order(featured desc, _createdAt desc) {
//            _id, title, title_de, title_fa,
//            "imageUrl": image.asset->url,
//            medium, medium_de, medium_fa, size, year, price,
//            availability, featured, description, description_de, description_fa
//          }
//        `)
//   4. Replace sanityLikePortfolioProjects with:
//        const projects = await client.fetch(`
//          *[_type == "portfolioProject"] | order(featured desc, order asc) {
//            _id, title, category,
//            "imageUrl": image.asset->url,
//            description, year, featured, order
//          }
//        `)
//
// SANITY SCHEMA, artwork.js  (create in /sanity/schemas/)
//   Fields: title (string), title_de, title_fa,
//     image (image, hotspot:true),
//     medium (string), medium_de, medium_fa,
//     size (string, e.g. "80 × 100 cm"),
//     year (number), price (string, e.g. "€ 1.200"),
//     availability (string, list: available/sold/reserved/on_request),
//     featured (boolean), description (text),
//     description_de (text), description_fa (text)
//
// SANITY SCHEMA, portfolioProject.js  (create in /sanity/schemas/)
//   Fields: title (string), slug (slug, source:title),
//     image (image, hotspot:true),
//     category (string, list: Paintings / Graphic Design / Logo & Brand /
//               Web Design / Branding / Cafe Artist / Classes & Workshops),
//     description (text), year (number),
//     featured (boolean), order (number)
// ═══════════════════════════════════════════════════════════════════════

// ── Artworks ─────────────────────────────────────────────────────────────────
// Structured exactly like Sanity documents returned by GROQ.
// image.asset.url = null while in prototype; will be Sanity CDN URL in production.
// image.placeholder = gradient shown until real image is uploaded.
const sanityLikeArtworks = [
  {
    _id: "aw-001", _type: "artwork",
    title: "Violet Field",    title_de: "Violettes Feld",         title_fa: "دشت بنفش",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg, ${C.violet} 0%, ${C.indigo} 60%, ${C.ink} 100%)` },
    medium: "Oil on canvas",  medium_de: "Öl auf Leinwand",        medium_fa: "رنگ روغن روی بوم",
    size: "80 × 100 cm",      year: 2024,    price: "€ 1.200",
    availability: "available", // "available" | "sold" | "reserved" | "on_request"
    featured: true,
    description:    "A luminous study in violet, painted in a single sustained session. The field breathes beyond its frame.",
    description_de: "Eine leuchtende Studie in Violett, in einer einzigen Sitzung gemalt.",
    description_fa: "مطالعه‌ای درخشان در بنفش, در یک جلسه پیوسته نقاشی شده.",
  },
  {
    _id: "aw-002", _type: "artwork",
    title: "Signal Red",      title_de: "Signalrot",              title_fa: "قرمز سیگنال",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg, ${C.coral} 0%, #9D174D 100%)` },
    medium: "Acrylic on canvas", medium_de: "Acryl auf Leinwand", medium_fa: "اکریلیک روی بوم",
    size: "60 × 80 cm",       year: 2024,    price: "€ 850",
    availability: "available",
    featured: false,
    description:    "Red as an emotional signal, urgent, alive, impossible to ignore.",
    description_de: "Rot als emotionales Signal, dringend, lebendig, unmöglich zu ignorieren.",
    description_fa: "قرمز به عنوان یک سیگنال عاطفی, فوری، زنده، غیرقابل نادیده گرفتن.",
  },
  {
    _id: "aw-003", _type: "artwork",
    title: "Deep Cyan Study",  title_de: "Tiefcyan-Studie",       title_fa: "مطالعه سیان عمیق",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg, ${C.cyan} 0%, #164E63 100%)` },
    medium: "Watercolour",     medium_de: "Aquarell",              medium_fa: "آبرنگ",
    size: "40 × 50 cm",        year: 2023,    price: "€ 480",
    availability: "available",
    featured: false,
    description:    "Watercolour on cold-press paper. The cyan deepens toward the centre like water finding silence.",
    description_de: "Aquarell auf Kaltpressepapier. Das Cyan vertieft sich zur Mitte.",
    description_fa: "آبرنگ روی کاغذ سرد. سیان به سمت مرکز عمیق‌تر می‌شود.",
  },
  {
    _id: "aw-004", _type: "artwork",
    title: "Magenta Bloom",    title_de: "Magentablüte",           title_fa: "شکوفه ماژنتا",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg, ${C.magenta} 0%, ${C.violet} 100%)` },
    medium: "Mixed media",     medium_de: "Mischtechnik",          medium_fa: "رسانه ترکیبی",
    size: "70 × 90 cm",        year: 2023,    price: null,
    availability: "on_request",
    featured: true,
    description:    "Mixed media on stretched canvas. Layers of pigment, ink, and fabric thread.",
    description_de: "Mischtechnik auf Leinwand. Schichten aus Pigment, Tinte und Stoff.",
    description_fa: "رسانه ترکیبی روی بوم. لایه‌هایی از رنگدانه، جوهر و نخ پارچه.",
  },
  {
    _id: "aw-005", _type: "artwork",
    title: "Ink Silence",      title_de: "Tintenstille",           title_fa: "سکوت جوهری",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg, #1E1B4B 0%, ${C.ink} 100%)` },
    medium: "Oil on linen",    medium_de: "Öl auf Leinen",         medium_fa: "رنگ روغن روی کتان",
    size: "100 × 120 cm",      year: 2024,    price: "€ 2.100",
    availability: "sold",
    featured: false,
    description:    "Large-format oil on natural linen. Darkness as subject, not absence, but presence.",
    description_de: "Großformat-Öl auf Naturleinen. Dunkelheit als Thema.",
    description_fa: "روغن بزرگ روی کتان طبیعی. تاریکی به عنوان موضوع.",
  },
  {
    _id: "aw-006", _type: "artwork",
    title: "Warm Frequency",   title_de: "Warme Frequenz",         title_fa: "فرکانس گرم",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg, #F59E0B 0%, ${C.coral} 60%, ${C.violet} 100%)` },
    medium: "Acrylic on canvas", medium_de: "Acryl auf Leinwand", medium_fa: "اکریلیک روی بوم",
    size: "50 × 70 cm",        year: 2022,    price: "€ 720",
    availability: "available",
    featured: false,
    description:    "Warm amber meets coral in a composition that radiates energy outward.",
    description_de: "Warmes Bernstein trifft auf Koralle in einer Komposition, die Energie ausstrahlt.",
    description_fa: "کهربای گرم با مرجانی در ترکیبی ملاقات می‌کند که انرژی را به بیرون تابش می‌دهد.",
  },
];

// ── Portfolio Projects ────────────────────────────────────────────────────────
// Structured exactly like Sanity documents returned by GROQ.
// category must match one of: "Paintings" | "Graphic Design" | "Logo & Brand" |
//   "Web Design" | "Branding" | "Cafe Artist" | "Classes & Workshops"
const sanityLikePortfolioProjects = [
  {
    _id: "pp-001", _type: "portfolioProject",
    title: "Violet Field",
    category: "Paintings",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg,${C.violet},${C.indigo})` },
    description: "Original oil painting, part of the Colour Studies series. Large-format, framed.",
    year: 2024, featured: true, order: 1,
  },
  {
    _id: "pp-002", _type: "portfolioProject",
    title: "Studio Verve",
    category: "Logo & Brand",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg,${C.magenta},${C.violet})` },
    description: "Complete visual identity for a creative studio, logo, type, colour, and guidelines.",
    year: 2024, featured: true, order: 2,
  },
  {
    _id: "pp-003", _type: "portfolioProject",
    title: "Maisons Noires",
    category: "Web Design",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg,${C.indigo},${C.cyan})` },
    description: "Website design for a luxury real estate brand. Editorial layout, full-screen imagery.",
    year: 2024, featured: false, order: 3,
  },
  {
    _id: "pp-004", _type: "portfolioProject",
    title: "Signal Red",
    category: "Paintings",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg,${C.coral},#9D174D)` },
    description: "Acrylic painting, sold privately. Part of the Emotion Series.",
    year: 2024, featured: false, order: 4,
  },
  {
    _id: "pp-005", _type: "portfolioProject",
    title: "Düsseldorf Festival",
    category: "Graphic Design",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg,${C.cyan},${C.indigo})` },
    description: "Poster and campaign design for a local cultural festival in Düsseldorf.",
    year: 2023, featured: false, order: 5,
  },
  {
    _id: "pp-006", _type: "portfolioProject",
    title: "Lune Atelier",
    category: "Logo & Brand",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg,${C.violet},#1E1B4B)` },
    description: "Minimal brand identity for an artisan jewellery studio. Monogram mark + system.",
    year: 2023, featured: true, order: 6,
  },
  {
    _id: "pp-007", _type: "portfolioProject",
    title: "Cafe Artist Identity",
    category: "Cafe Artist",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg,#F59E0B,${C.coral})` },
    description: "Full brand identity, interior graphics, menu design, and signage for Cafe Artist.",
    year: 2022, featured: true, order: 7,
  },
  {
    _id: "pp-008", _type: "portfolioProject",
    title: "Reiter Architecture",
    category: "Web Design",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg,#374151,${C.ink})` },
    description: "Website design for an architecture firm. Asymmetric grid, slow scroll, minimal UI.",
    year: 2023, featured: false, order: 8,
  },
  {
    _id: "pp-009", _type: "portfolioProject",
    title: "Deep Cyan Study",
    category: "Paintings",
    image: { asset: { url: null },
      placeholder: `linear-gradient(135deg,${C.cyan},#164E63)` },
    description: "Watercolour study on cold-press paper. Part of the Düsseldorf studio collection.",
    year: 2023, featured: false, order: 9,
  },
];

const CLASSES_DATA = [
  { id:"private", icon:"🖌️", color: C.violet,
    en:"Private Painting Lessons", de:"Private Malstunden", fa:"کلاس‌های خصوصی نقاشی",
    en_desc:"One-on-one sessions tailored entirely to your pace, your interests, and your artistic goals. Beginners are as welcome as those with years of practice.", 
    de_desc:"Einzelsitzungen, vollständig auf Ihr Tempo und Ihre künstlerischen Ziele zugeschnitten.",
    fa_desc:"جلسات فردی کاملاً متناسب با سرعت، علایق و اهداف هنری شما.",
    en_details:["1-on-1 with Artemis","All levels welcome","All materials provided","Flexible scheduling","Oil, acrylic, watercolour, or mixed media"],
    de_details:["1-zu-1 mit Artemis","Alle Niveaus willkommen","Alle Materialien inklusive","Flexible Zeiten","Öl, Acryl, Aquarell oder Mischtechnik"],
    fa_details:["فردی با آرتمیس","تمام سطوح خوش‌آمدند","تمام مواد فراهم","برنامه انعطاف‌پذیر","روغن، اکریلیک، آبرنگ یا ترکیبی"],
    wa:"classes" },
  { id:"group", icon:"👥", color: C.cyan,
    en:"Group Workshops", de:"Gruppen-Workshops", fa:"کارگاه‌های گروهی",
    en_desc:"Creative sessions in a small group, guided, social, and energising. A space where beginners and experienced painters learn alongside each other.",
    de_desc:"Kreative Sitzungen in Kleingruppen, geführt, gesellig und energiegeladen.",
    fa_desc:"جلسات خلاقانه در گروه کوچک, هدایت شده، اجتماعی و پرانرژی.",
    en_details:["Max 8 participants","Regular weekly sessions","Themed seasonal workshops","All materials included","Social, supportive atmosphere"],
    de_details:["Max. 8 Teilnehmer","Wöchentliche Sitzungen","Thematische Saisonworkshops","Materialien inklusive","Soziale Atmosphäre"],
    fa_details:["حداکثر ۸ نفر","جلسات منظم هفتگی","کارگاه‌های فصلی موضوعی","مواد فراهم","فضای اجتماعی"],
    wa:"classes" },
  { id:"kids", icon:"🌈", color:"#10B981",
    en:"Children's Art Classes", de:"Kinderkurse", fa:"کلاس‌های هنری کودکان",
    en_desc:"Playful, age-appropriate art sessions for children ages 5–14. Building creative confidence, visual thinking, and a lifelong love of making.",
    de_desc:"Spielerische, altersgerechte Kunstkurse für Kinder von 5–14 Jahren.",
    fa_desc:"جلسات هنری پربازی برای کودکان ۵ تا ۱۴ ساله. ساختن اعتماد خلاقانه.",
    en_details:["Ages 5–14","Small groups for individual attention","All materials provided","Certificate of participation","Safe, encouraging environment"],
    de_details:["Alter 5–14","Kleingruppen für individuelle Aufmerksamkeit","Alle Materialien","Teilnahmeurkunde","Sicheres Umfeld"],
    fa_details:["سنین ۵ تا ۱۴","گروه‌های کوچک","تمام مواد فراهم","گواهی شرکت","محیط امن"],
    wa:"kids" },
  { id:"seasonal", icon:"🍂", color: C.magenta,
    en:"Seasonal Workshops", de:"Saisonale Workshops", fa:"کارگاه‌های فصلی",
    en_desc:"Special themed workshops throughout the year, spring colour studies, winter still life, summer plein air, and more. Open to all levels.",
    de_desc:"Besondere Themen-Workshops das ganze Jahr über, Frühling, Winter, Sommer und mehr.",
    fa_desc:"کارگاه‌های موضوعی ویژه در طول سال, مطالعات رنگ بهار، طبیعت بی‌جان زمستان و بیشتر.",
    en_details:["Quarterly themed sessions","All levels welcome","Materials included","Often held at Cafe Artist","Limited places"],
    de_details:["Vierteljährliche Themensitzungen","Alle Niveaus","Materialien inklusive","Oft im Cafe Artist","Begrenzte Plätze"],
    fa_details:["جلسات فصلی","همه سطوح","مواد فراهم","اغلب در کافه آرتیست","جای محدود"],
    wa:"classes" },
];

// ── §5  GLOBAL STYLES ────────────────────────────────────────
const GlobalStyles = ({ lang }) => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,600;1,300;1,400;1,600&family=DM+Sans:wght@300;400;500;600&display=swap');

    *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }

    html { scroll-behavior: smooth; }

    body {
      background: #08080F;
      color: #EDE8E3;
      font-family: ${lang === "fa" ? "'Tahoma','Segoe UI',Arial,sans-serif" : "'DM Sans','Inter',system-ui,sans-serif"};
      -webkit-font-smoothing: antialiased;
      overflow-x: hidden;
    }

    ::selection { background: #7C3AED40; color: #EDE8E3; }
    ::-webkit-scrollbar { width: 3px; }
    ::-webkit-scrollbar-track { background: #08080F; }
    ::-webkit-scrollbar-thumb { background: #7C3AED; border-radius: 2px; }

    .display-font {
      font-family: ${lang === "fa" ? "'Tahoma','Segoe UI',Arial,sans-serif" : "'Cormorant Garamond',Georgia,serif"};
    }

    /* ── Animations ── */
    @keyframes fadeUp {
      from { opacity: 0; transform: translateY(28px); }
      to   { opacity: 1; transform: translateY(0); }
    }
    @keyframes fadeIn {
      from { opacity: 0; }
      to   { opacity: 1; }
    }
    @keyframes morphBlob {
      0%,100% { border-radius: 60% 40% 55% 45% / 55% 45% 60% 40%; }
      33%      { border-radius: 40% 60% 45% 55% / 60% 40% 55% 45%; }
      66%      { border-radius: 55% 45% 60% 40% / 45% 55% 40% 60%; }
    }
    @keyframes slowDrift {
      0%,100% { transform: translate(0,0) rotate(0deg); }
      50%      { transform: translate(20px,-20px) rotate(3deg); }
    }
    @keyframes pulseGlow {
      0%,100% { box-shadow: 0 0 20px #7C3AED40; }
      50%      { box-shadow: 0 0 40px #7C3AED80, 0 0 80px #7C3AED20; }
    }
    @keyframes shimmer {
      from { background-position: -200% center; }
      to   { background-position: 200% center; }
    }
    @keyframes slideInLeft  { from { opacity:0; transform:translateX(-30px); } to { opacity:1; transform:translateX(0); } }
    @keyframes slideInRight { from { opacity:0; transform:translateX(30px);  } to { opacity:1; transform:translateX(0); } }
    @keyframes revealUp {
      from { clip-path: inset(100% 0 0 0); }
      to   { clip-path: inset(0% 0 0 0); }
    }
    @keyframes artSpin {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }
    @keyframes artFloat {
      0%,100% { transform: translateY(0) rotate(0deg); }
      50%      { transform: translateY(-18px) rotate(4deg); }
    }
    /* Gentle breathing scale */
    @keyframes artBreathe {
      0%,100% { transform: scale(1); }
      50%      { transform: scale(1.13); }
    }
    /* Wandering drift paths (two variants, opposite directions) */
    @keyframes artDriftA {
      0%   { transform: translate(0,0) rotate(0deg); }
      50%  { transform: translate(26px,-32px) rotate(7deg); }
      100% { transform: translate(0,0) rotate(0deg); }
    }
    @keyframes artDriftB {
      0%   { transform: translate(0,0) rotate(0deg); }
      50%  { transform: translate(-30px,26px) rotate(-6deg); }
      100% { transform: translate(0,0) rotate(0deg); }
    }
    /* Eye blink — quick lid close, long open */
    @keyframes artBlink {
      0%, 91%, 100% { transform: scaleY(1); }
      94%            { transform: scaleY(0.07); }
      97%            { transform: scaleY(1); }
    }
    /* Pupil looks around the room */
    @keyframes artPupil {
      0%,100% { transform: translate(0,0); }
      20%      { transform: translate(4px,-2px); }
      45%      { transform: translate(-3px,3px); }
      70%      { transform: translate(3px,4px); }
    }
    /* Soft opacity glow */
    @keyframes artGlow {
      0%,100% { opacity: 0.45; }
      50%      { opacity: 1; }
    }
    /* Self-drawing stroke */
    @keyframes artDraw {
      from { stroke-dashoffset: 400; }
      to   { stroke-dashoffset: 0; }
    }

    .anim-fade-up   { animation: fadeUp 0.7s cubic-bezier(.22,1,.36,1) both; }
    .anim-fade-in   { animation: fadeIn 0.6s ease both; }
    .anim-slide-l   { animation: slideInLeft 0.7s cubic-bezier(.22,1,.36,1) both; }
    .anim-slide-r   { animation: slideInRight 0.7s cubic-bezier(.22,1,.36,1) both; }
    .anim-reveal-up { animation: revealUp 0.8s cubic-bezier(.22,1,.36,1) both; }

    .d1 { animation-delay: 0.1s; }
    .d2 { animation-delay: 0.2s; }
    .d3 { animation-delay: 0.3s; }
    .d4 { animation-delay: 0.4s; }
    .d5 { animation-delay: 0.5s; }
    .d6 { animation-delay: 0.6s; }

    /* ── Blob decorations ── */
    .blob {
      position: absolute; border-radius: 60% 40% 55% 45% / 55% 45% 60% 40%;
      filter: blur(80px); pointer-events: none; z-index: 0;
      animation: morphBlob 12s ease-in-out infinite, slowDrift 18s ease-in-out infinite;
    }

    /* ── Buttons ── */
    .btn-primary {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 14px 28px; border-radius: 4px; border: none; cursor: pointer;
      font-size: 14px; font-weight: 500; letter-spacing: 0.05em;
      background: #7C3AED; color: #F4EFE8;
      transition: background 0.25s, transform 0.2s, box-shadow 0.25s;
      text-decoration: none;
    }
    .btn-primary:hover {
      background: #5B21B6; transform: translateY(-2px);
      box-shadow: 0 8px 30px #7C3AED50;
    }
    .btn-ghost {
      display: inline-flex; align-items: center; gap: 8px;
      padding: 13px 27px; border-radius: 4px; cursor: pointer;
      font-size: 14px; font-weight: 500; letter-spacing: 0.05em;
      background: transparent; color: #EDE8E3;
      border: 1px solid rgba(255,255,255,0.15);
      transition: border-color 0.25s, color 0.25s, transform 0.2s;
      text-decoration: none;
    }
    .btn-ghost:hover { border-color: #7C3AED; color: #C4B5FD; transform: translateY(-2px); }
    .btn-wa {
      display: inline-flex; align-items: center; gap: 10px;
      padding: 14px 28px; border-radius: 4px; border: none; cursor: pointer;
      font-size: 14px; font-weight: 500;
      background: #25D366; color: #fff;
      transition: background 0.25s, transform 0.2s, box-shadow 0.25s;
      text-decoration: none;
    }
    .btn-wa:hover { background: #128C7E; transform: translateY(-2px); box-shadow: 0 8px 30px #25D36650; }

    /* ── Nav ── */
    .nav-link {
      font-size: 13px; letter-spacing: 0.06em; font-weight: 500;
      color: #8884A0; cursor: pointer; padding: 6px 0;
      border-bottom: 1px solid transparent;
      transition: color 0.2s, border-color 0.2s;
      background: none; border-top: none; border-left: none; border-right: none;
      text-transform: uppercase;
    }
    .nav-link:hover  { color: #EDE8E3; border-bottom-color: #7C3AED; }
    .nav-link.active { color: #EDE8E3; border-bottom-color: #7C3AED; }

    /* ── Cards ── */
    .card-ink {
      background: #101020; border: 1px solid rgba(255,255,255,0.07);
      border-radius: 4px; transition: border-color 0.3s, transform 0.3s, box-shadow 0.3s;
    }
    .card-ink:hover {
      border-color: rgba(124,58,237,0.4); transform: translateY(-4px);
      box-shadow: 0 16px 40px rgba(0,0,0,0.4);
    }

    /* ── Section label ── */
    .section-label {
      display: inline-block; font-size: 11px; letter-spacing: 0.15em; font-weight: 600;
      text-transform: uppercase; color: #7C3AED; margin-bottom: 20px;
    }

    /* ── Timeline ── */
    .timeline-item { display: flex; gap: 32px; position: relative; padding-bottom: 40px; }
    .timeline-item::before {
      content:''; position: absolute; left: 46px; top: 40px; bottom: 0;
      width: 1px; background: rgba(255,255,255,0.08);
    }
    [dir="rtl"] .timeline-item::before { left: auto; right: 46px; }
    .timeline-item:last-child::before { display: none; }

    /* ── Gallery grid ── */
    .masonry {
      columns: 3; column-gap: 16px;
    }
    @media (max-width: 900px) { .masonry { columns: 2; } }
    @media (max-width: 600px) { .masonry { columns: 1; } }
    .masonry-item { break-inside: avoid; margin-bottom: 16px; border-radius: 4px; overflow: hidden; }

    /* ── RTL (Persian) title normalisation ────────────────────
       Tahoma/system fonts at bold weight appear larger than light-italic
       Cormorant Garamond at the same pixel size. A gentle 10% scale
       brings Farsi headings visually in line with EN/DE equivalents. */
    [dir="rtl"] h1, [dir="rtl"] h2, [dir="rtl"] h3 { font-size: 92%; }

    /* ── Responsive ── */
    @media (max-width: 768px) {
      .hide-mobile { display: none !important; }
      .hero-h1 { font-size: clamp(28px, 8vw, 54px) !important; }
    }
    @media (min-width: 769px) {
      .show-mobile { display: none !important; }
    }

    /* ── Two-column grid helper (collapses to one column on mobile) ── */
    .g2 { grid-template-columns: 1fr 1fr; gap: 48px; }
    @media (max-width: 768px) {
      .g2 { grid-template-columns: 1fr !important; gap: 32px; }
    }

    /* ── Prose ── */
    .prose { line-height: 1.8; color: #9896A4; font-size: 15px; }
    .prose p { margin-bottom: 20px; }

    /* ── Filter buttons ── */
    .filter-btn {
      padding: 8px 20px; border-radius: 40px; cursor: pointer;
      font-size: 12px; letter-spacing: 0.06em; font-weight: 500;
      border: 1px solid rgba(255,255,255,0.1); background: transparent; color: #8884A0;
      transition: all 0.2s;
    }
    .filter-btn:hover  { border-color: #7C3AED60; color: #EDE8E3; }
    .filter-btn.active { background: #7C3AED; border-color: #7C3AED; color: #fff; }

    /* ── Page wrapper ── */
    .page-enter { animation: fadeIn 0.5s ease both; }
  `}</style>
);

// ── §6  SHARED COMPONENTS ────────────────────────────────────

const Blob = ({ style = {} }) => (
  <div className="blob" style={{ opacity: 0.18, width: 500, height: 500, ...style }} />
);

// ── §6c  ARTEMIS ART MOTIFS ──────────────────────────────────
// Subtle decorative SVGs inspired by Artemis's own work:
// surreal eyes, dot fields, op-art waves, and radiating linework.
// Purely decorative, drawn with the existing palette. They sit
// behind / around content at low opacity and never alter the theme.

// Surreal eye — her signature motif: almond lid, concentric iris,
// radiating lashes, and orbiting dots. With `alive`, the lid blinks and
// the pupil quietly looks around the room.
const ArtEye = ({ size = 120, color = C.violet, opacity = 0.5, alive = false, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 120 120" fill="none"
    stroke={color} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round"
    style={{ opacity, ...style }}>
    {/* radiating rays / lashes */}
    <path d="M60 36 L60 18 M44 39 L38 24 M76 39 L82 24 M31 49 L17 41 M89 49 L103 41"/>
    <path d="M60 84 L60 98 M44 81 L38 94 M76 81 L82 94"/>
    {/* eye body — blinks as a group */}
    <g style={alive ? { animation: "artBlink 7s ease-in-out infinite",
      transformBox: "fill-box", transformOrigin: "center" } : undefined}>
      <path d="M6 60 C30 28 90 28 114 60 C90 92 30 92 6 60 Z"/>
      <circle cx="60" cy="60" r="24"/>
      <circle cx="60" cy="60" r="15" strokeDasharray="2 4"/>
      {/* pupil — looks around */}
      <circle cx="60" cy="60" r="6" fill={color} stroke="none"
        style={alive ? { animation: "artPupil 9s ease-in-out infinite",
          transformBox: "fill-box", transformOrigin: "center" } : undefined}/>
    </g>
    {/* orbiting dots */}
    <circle cx="60" cy="13" r="2" fill={color} stroke="none"/>
    <circle cx="30" cy="19" r="1.5" fill={color} stroke="none"/>
    <circle cx="90" cy="19" r="1.5" fill={color} stroke="none"/>
    <circle cx="13" cy="38" r="1.5" fill={color} stroke="none"/>
    <circle cx="107" cy="38" r="1.5" fill={color} stroke="none"/>
  </svg>
);

// Op-art concentric waves — psychedelic ripple of rings.
const OpWaves = ({ size = 200, color = C.cyan, opacity = 0.4, rings = 8, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 200 200" fill="none"
    stroke={color} strokeWidth="1" style={{ opacity, ...style }}>
    {Array.from({ length: rings }).map((_, i) => (
      <circle key={i} cx="100" cy="100" r={10 + i * (90 / rings)}
        strokeOpacity={1 - i * (0.85 / rings)} />
    ))}
    <circle cx="100" cy="100" r="4" fill={color} stroke="none" />
  </svg>
);

// Radiating ray-burst — fine lines fanning from a center point.
const RayBurst = ({ size = 160, color = C.magenta, opacity = 0.4, rays = 28, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 160 160" fill="none"
    stroke={color} strokeWidth="0.8" strokeLinecap="round"
    style={{ opacity, ...style }}>
    {Array.from({ length: rays }).map((_, i) => {
      const a = (i / rays) * Math.PI * 2;
      const r1 = 22, r2 = 76;
      return (
        <line key={i}
          x1={80 + Math.cos(a) * r1} y1={80 + Math.sin(a) * r1}
          x2={80 + Math.cos(a) * r2} y2={80 + Math.sin(a) * r2}
          strokeOpacity={i % 2 ? 0.5 : 1} />
      );
    })}
    <circle cx="80" cy="80" r="16" />
    <circle cx="80" cy="80" r="3" fill={color} stroke="none" />
  </svg>
);

// Dot field — scattered stippling grid, fading outward.
const DotField = ({ size = 180, color = C.violet, opacity = 0.35, cols = 9, style = {} }) => (
  <svg width={size} height={size} viewBox="0 0 180 180" fill="none"
    style={{ opacity, ...style }}>
    {Array.from({ length: cols }).map((_, r) =>
      Array.from({ length: cols }).map((__, c) => {
        const x = 10 + c * (160 / (cols - 1));
        const y = 10 + r * (160 / (cols - 1));
        const dx = (c - (cols - 1) / 2), dy = (r - (cols - 1) / 2);
        const dist = Math.sqrt(dx * dx + dy * dy);
        const rad = Math.max(0.4, 2.4 - dist * 0.32);
        return <circle key={`${r}-${c}`} cx={x} cy={y} r={rad} fill={color} />;
      })
    )}
  </svg>
);

// Site-wide ambient art layer — a fixed "living canvas" of Artemis's
// surreal eyes, dot fields, op-art waves, and radiating lines that sits
// behind ALL content on every page. Each piece is layered: an outer
// wrapper drifts/breathes while the inner motif spins or glows, so the
// motion feels organic rather than mechanical. Purely decorative.
const ArtBackdrop = () => (
  <div aria-hidden className="art-backdrop" style={{
    position: "fixed", inset: 0, pointerEvents: "none",
    zIndex: 0, overflow: "hidden",
  }}>
    {/* Big op-art rings — breathe (wrapper) + spin (inner) */}
    <div style={{ position: "absolute", top: "-12%", right: "-9%",
      animation: "artBreathe 16s ease-in-out infinite" }}>
      <OpWaves size={480} color={C.violet} opacity={0.1} rings={12}
        style={{ animation: "artSpin 150s linear infinite" }} />
    </div>
    <div style={{ position: "absolute", bottom: "-10%", left: "-8%",
      animation: "artBreathe 19s ease-in-out infinite", animationDelay: "-6s" }}>
      <OpWaves size={320} color={C.cyan} opacity={0.09} rings={9}
        style={{ animation: "artSpin 120s linear infinite reverse" }} />
    </div>

    {/* Ray-bursts — drift (wrapper) + spin (inner) */}
    <div style={{ position: "absolute", top: "6%", left: "-7%",
      animation: "artDriftA 26s ease-in-out infinite" }}>
      <RayBurst size={300} color={C.magenta} opacity={0.09} rays={36}
        style={{ animation: "artSpin 180s linear infinite" }} />
    </div>
    <div style={{ position: "absolute", bottom: "10%", right: "3%",
      animation: "artDriftB 30s ease-in-out infinite" }}>
      <RayBurst size={220} color={C.coral} opacity={0.08} rays={28}
        style={{ animation: "artSpin 160s linear infinite reverse" }} />
    </div>

    {/* Living eyes — drift (wrapper) + blink & pupil (inner alive) */}
    <div style={{ position: "absolute", top: "16%", left: "9%",
      animation: "artFloat 17s ease-in-out infinite" }}>
      <ArtEye size={150} color={C.violet} opacity={0.16} alive />
    </div>
    <div style={{ position: "absolute", top: "62%", left: "14%",
      animation: "artFloat 14s ease-in-out infinite", animationDelay: "-5s" }}>
      <ArtEye size={96} color={C.magenta} opacity={0.14} alive />
    </div>
    <div style={{ position: "absolute", top: "38%", right: "11%",
      animation: "artFloat 20s ease-in-out infinite", animationDelay: "-9s" }}>
      <ArtEye size={80} color={C.cyan} opacity={0.14} alive />
    </div>

    {/* Dot fields — gentle breathing */}
    <DotField size={170} color={C.cyan} cols={8} opacity={0.13}
      style={{ position: "absolute", top: "30%", left: "44%",
        animation: "artBreathe 12s ease-in-out infinite" }} />
    <DotField size={130} color={C.magenta} cols={7} opacity={0.12}
      style={{ position: "absolute", top: "74%", right: "24%",
        animation: "artBreathe 15s ease-in-out infinite", animationDelay: "-3s" }} />
    <DotField size={120} color={C.violet} cols={6} opacity={0.12}
      style={{ position: "absolute", top: "5%", right: "32%",
        animation: "artBreathe 14s ease-in-out infinite", animationDelay: "-6s" }} />
  </div>
);

// WhatsApp Button
const WaBtn = ({ msg, label, style = {}, className = "" }) => (
  <a href={wa(msg)} target="_blank" rel="noopener noreferrer"
     className={`btn-wa ${className}`} style={style}>
    <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
      <path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.89.524 3.657 1.436 5.17L2 22l4.897-1.41A9.953 9.953 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 11.999 2zm.001 18.167a8.15 8.15 0 0 1-4.163-1.14l-.298-.178-3.09.888.929-3.01-.195-.31A8.164 8.164 0 1 1 12 20.167z"/>
    </svg>
    {label}
  </a>
);

// Language data, flags + native names
const LANG_OPTIONS = [
  { code: "en", label: "English",  short: "EN" },
  { code: "de", label: "Deutsch",  short: "DE" },
  { code: "fa", label: "فارسی",    short: "FA" },
];

// Globe SVG icon
const GlobeIcon = ({ size = 18, color = "currentColor" }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
    stroke={color} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"/>
    <line x1="2" y1="12" x2="22" y2="12"/>
    <path d="M12 2a15.3 15.3 0 014 10 15.3 15.3 0 01-4 10 15.3 15.3 0 01-4-10 15.3 15.3 0 014-10z"/>
  </svg>
);

// Nav Component
const Nav = ({ t, currentPage, navigate, lang, setLang }) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);
  const langRef   = useRef(null);
  const isRTL = t.isRTL;
  const navKeys = ["home","biography","services","portfolio","artworks","classes","cafe","contact"];

  const currentLang = LANG_OPTIONS.find(l => l.code === lang) || LANG_OPTIONS[0];

  // Close language dropdown when clicking outside
  useEffect(() => {
    if (!langOpen) return;
    const handler = (e) => {
      if (langRef.current && !langRef.current.contains(e.target)) {
        setLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [langOpen]);

  const handleLangSelect = (code) => {
    setLang(code);
    setLangOpen(false);
    setMenuOpen(false);
  };

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 1000,
      background: "rgba(8,8,15,0.92)", backdropFilter: "blur(24px)",
      borderBottom: `1px solid ${C.border}`,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 clamp(16px,4vw,40px)", height: 64,
      direction: isRTL ? "rtl" : "ltr",
      overflow: "visible",
    }}>

      {/* ── Logo ── */}
      <button onClick={() => navigate("home")} style={{
        background: "none", border: "none", cursor: "pointer",
        fontFamily: isRTL ? F.fa : F.display,
        fontSize: isRTL ? 18 : 22, fontWeight: isRTL ? 700 : 400,
        fontStyle: isRTL ? "normal" : "italic",
        color: C.cream, letterSpacing: "0.02em", flexShrink: 0,
      }}>
        {isRTL ? "آرتمیس" : "Artemis"}
      </button>

      {/* ── Desktop nav links ── */}
      <div className="hide-mobile" style={{ display: "flex", gap: 28, alignItems: "center" }}>
        {navKeys.map(k => (
          <button key={k}
            onClick={() => k === "cafe" ? window.open(CAFE_URL, "_blank") : navigate(k)}
            className={`nav-link ${currentPage === k ? "active" : ""}`}>
            {t.nav[k]}
            {k === "cafe" && (
              <svg width="9" height="9" viewBox="0 0 10 10" fill="none"
                stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
                style={{ marginLeft: 4, opacity: 0.6, verticalAlign: "middle" }}>
                <path d="M1 9L9 1M9 1H4M9 1V6"/>
              </svg>
            )}
          </button>
        ))}
      </div>

      {/* ── Right side: Language globe + mobile menu button ── */}
      <div style={{ display: "flex", alignItems: "center",
        gap: 8, flexShrink: 0,
        flexDirection: isRTL ? "row-reverse" : "row" }}>

        {/* ── Language globe button + dropdown ── */}
        <div ref={langRef} style={{ position: "relative" }}>

          {/* Globe trigger button */}
          <button
            onClick={() => setLangOpen(o => !o)}
            title="Change language"
            style={{
              display: "flex", alignItems: "center", gap: 6,
              background: langOpen ? `${C.violet}25` : "transparent",
              border: `1px solid ${langOpen ? C.violet : C.border}`,
              color: langOpen ? C.cream : C.textDim,
              padding: "6px 12px", borderRadius: 6, cursor: "pointer",
              fontSize: 12, fontWeight: 600, transition: "all 0.2s",
              letterSpacing: "0.04em",
            }}
            onMouseEnter={e => { if (!langOpen) { e.currentTarget.style.borderColor = C.violet+"80"; e.currentTarget.style.color = C.cream; }}}
            onMouseLeave={e => { if (!langOpen) { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textDim; }}}>
            <span style={{ fontSize: 11, letterSpacing: "0.06em" }}>{currentLang.short}</span>
            {/* Chevron */}
            <svg width="10" height="10" viewBox="0 0 10 10" fill="none"
              stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
              style={{ transform: langOpen ? "rotate(180deg)" : "rotate(0)", transition: "transform 0.2s" }}>
              <polyline points="2,3 5,7 8,3"/>
            </svg>
          </button>

          {/* ── Dropdown panel ── */}
          {langOpen && (
            <div style={{
              position: "absolute",
              top: "calc(100% + 10px)",
              [isRTL ? "left" : "right"]: 0,
              minWidth: 180,
              background: "#12121F",
              border: `1px solid ${C.borderHi}`,
              borderRadius: 8,
              overflow: "hidden",
              boxShadow: "0 16px 40px rgba(0,0,0,0.6), 0 0 0 1px rgba(124,58,237,0.1)",
              zIndex: 2000,
              animation: "fadeUp 0.18s ease both",
            }}>
              {/* Header */}
              <div style={{
                padding: "10px 16px 8px",
                fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase",
                color: C.textDim, fontWeight: 700,
                borderBottom: `1px solid ${C.border}`,
              }}>
                {lang === "fa" ? "انتخاب زبان" : lang === "de" ? "Sprache wählen" : "Select Language"}
              </div>

              {/* Language options */}
              {LANG_OPTIONS.map(opt => {
                const isActive = lang === opt.code;
                return (
                  <button key={opt.code}
                    onClick={() => handleLangSelect(opt.code)}
                    style={{
                      width: "100%", display: "flex", alignItems: "center",
                      gap: 12, padding: "12px 16px", background: "none", border: "none",
                      cursor: "pointer", textAlign: "left",
                      backgroundColor: isActive ? `${C.violet}18` : "transparent",
                      transition: "background 0.15s",
                      direction: "ltr",
                    }}
                    onMouseEnter={e => { if (!isActive) e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.04)"; }}
                    onMouseLeave={e => { if (!isActive) e.currentTarget.style.backgroundColor = "transparent"; }}>

                    {/* Flag */}
                    {/* Language name */}
                    <span style={{
                      fontSize: 14, fontWeight: isActive ? 600 : 400,
                      color: isActive ? C.cream : C.textDim, flex: 1,
                      fontFamily: opt.code === "fa" ? F.fa : F.body,
                    }}>{opt.label}</span>

                    {/* Active checkmark */}
                    {isActive && (
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none"
                        stroke={C.violet} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
                        style={{ flexShrink: 0 }}>
                        <polyline points="2,7 6,11 12,3"/>
                      </svg>
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* ── Mobile hamburger ── */}
        <button className="show-mobile"
          onClick={() => { setMenuOpen(o => !o); setLangOpen(false); }}
          style={{
            background: menuOpen ? `${C.violet}25` : "none",
            border: `1px solid ${menuOpen ? C.violet : "transparent"}`,
            color: C.text, cursor: "pointer", fontSize: 18,
            padding: "6px 10px", borderRadius: 6, transition: "all 0.2s",
          }}>
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {/* ── Mobile Menu ── */}
      {menuOpen && (
        <div style={{
          position: "absolute", top: 64, left: 0, right: 0,
          background: "#10101C",
          borderBottom: `1px solid ${C.border}`,
          boxShadow: "0 8px 30px rgba(0,0,0,0.5)",
          display: "flex", flexDirection: "column",
          maxHeight: "calc(100vh - 64px)",
          overflowY: "auto",
          zIndex: 999,
        }}>
          {/* Nav links */}
          <div style={{ padding: "16px 24px 8px", display: "flex", flexDirection: "column", gap: 4 }}>
            {navKeys.map(k => (
              <button key={k}
                onClick={() => {
                  if (k === "cafe") { window.open(CAFE_URL, "_blank"); setMenuOpen(false); }
                  else { navigate(k); setMenuOpen(false); }
                }}
                className={`nav-link ${currentPage === k ? "active" : ""}`}
                style={{
                  textAlign: isRTL ? "right" : "left",
                  padding: "12px 0",
                  borderBottom: `1px solid ${C.border}`,
                  fontSize: 13, display: "flex", alignItems: "center",
                  justifyContent: isRTL ? "flex-end" : "flex-start", gap: 6,
                }}>
                {t.nav[k]}
                {k === "cafe" && (
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none"
                    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
                    style={{ opacity: 0.5 }}>
                    <path d="M1 9L9 1M9 1H4M9 1V6"/>
                  </svg>
                )}
              </button>
            ))}
          </div>

          {/* Language selector in mobile menu */}
          <div style={{ padding: "16px 24px 20px",
            borderTop: `1px solid ${C.border}` }}>
            <div style={{
              fontSize: 10, letterSpacing: "0.14em", textTransform: "uppercase",
              color: C.textDim, fontWeight: 700, marginBottom: 12,
            }}>
              {lang === "fa" ? "زبان" : lang === "de" ? "Sprache" : "Language"}
            </div>
            <div style={{ display: "flex", gap: 8 }}>
              {LANG_OPTIONS.map(opt => {
                const isActive = lang === opt.code;
                return (
                  <button key={opt.code}
                    onClick={() => handleLangSelect(opt.code)}
                    style={{
                      display: "flex", alignItems: "center", gap: 8,
                      padding: "10px 14px", borderRadius: 6, cursor: "pointer",
                      border: `1px solid ${isActive ? C.violet : C.border}`,
                      background: isActive ? `${C.violet}20` : "transparent",
                      flex: 1, justifyContent: "center",
                      transition: "all 0.2s",
                    }}>
                    <span style={{
                      fontSize: 12, fontWeight: isActive ? 700 : 400,
                      color: isActive ? C.cream : C.textDim,
                      fontFamily: opt.code === "fa" ? F.fa : F.body,
                    }}>{opt.short}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

// Page Wrapper
const PageWrapper = ({ children, style = {} }) => (
  <div className="page-enter" style={{
    minHeight: "100vh", paddingTop: 64, background: C.ink,
    position: "relative", overflow: "hidden", overflowX: "hidden", maxWidth: "100%", ...style,
  }}>
    <ArtBackdrop />
    <div style={{ position: "relative", zIndex: 1 }}>
      {children}
    </div>
  </div>
);

// Section Label
const Label = ({ children }) => (
  <div className="section-label">{children}</div>
);

// Section Container
const Section = ({ children, style = {} }) => (
  <section style={{ padding: "80px clamp(20px, 5vw, 40px)", maxWidth: 1200, margin: "0 auto", position: "relative", boxSizing: "border-box", ...style }}>
    {children}
  </section>
);


// ── §6b  SVG ICON SYSTEM, replaces all emoji ────────────────
const ICONS = {
  paintings: ({ c, sz = 44 }) => (
    <svg width={sz} height={sz} viewBox="0 0 44 44" fill="none"
      stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="8" width="34" height="26" rx="3"/>
      <path d="M9 29 C13 20 18 13 23 19 C28 25 33 12 39 15"/>
      <circle cx="39" cy="15" r="2.5" fill={c} stroke="none"/>
      <line x1="5" y1="12" x2="39" y2="12" strokeOpacity="0.15"/>
    </svg>
  ),
  commission: ({ c, sz = 44 }) => (
    <svg width={sz} height={sz} viewBox="0 0 44 44" fill="none"
      stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 5 L34 21 L22 38 L10 21 Z"/>
      <line x1="22" y1="21" x2="22" y2="38"/>
      <path d="M8 41 C15 35 30 43 39 33" strokeOpacity="0.45" strokeWidth="1.2"/>
      <circle cx="22" cy="38" r="2.8" fill={c} stroke="none"/>
    </svg>
  ),
  classes: ({ c, sz = 44 }) => (
    <svg width={sz} height={sz} viewBox="0 0 44 44" fill="none"
      stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <line x1="8" y1="8" x2="29" y2="29" strokeWidth="2.2"/>
      <path d="M25 27 C29 23 36 25 35 31 C34 36 28 38 25 34 C22 31 25 27 25 27 Z"/>
      <circle cx="36" cy="20" r="2.2" fill={c} stroke="none"/>
      <circle cx="40" cy="29" r="1.6" fill={c} stroke="none" opacity="0.7"/>
      <circle cx="35" cy="38" r="1.2" fill={c} stroke="none" opacity="0.5"/>
    </svg>
  ),
  kids: ({ c, sz = 44 }) => (
    <svg width={sz} height={sz} viewBox="0 0 44 44" fill="none"
      stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="22" cy="22" r="7.5"/>
      <circle cx="22" cy="22" r="2.8" fill={c} stroke="none"/>
      <line x1="22" y1="4.5" x2="22" y2="10"/>
      <line x1="22" y1="34" x2="22" y2="39.5"/>
      <line x1="4.5" y1="22" x2="10" y2="22"/>
      <line x1="34" y1="22" x2="39.5" y2="22"/>
      <line x1="9.8" y1="9.8" x2="13.8" y2="13.8"/>
      <line x1="30.2" y1="30.2" x2="34.2" y2="34.2"/>
      <line x1="34.2" y1="9.8" x2="30.2" y2="13.8"/>
      <line x1="9.8" y1="34.2" x2="13.8" y2="30.2"/>
    </svg>
  ),
  logo: ({ c, sz = 44 }) => (
    <svg width={sz} height={sz} viewBox="0 0 44 44" fill="none"
      stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="22" cy="22" r="13"/>
      <line x1="22" y1="3" x2="22" y2="41" strokeDasharray="2 3.5" strokeOpacity="0.3"/>
      <line x1="3" y1="22" x2="41" y2="22" strokeDasharray="2 3.5" strokeOpacity="0.3"/>
      <circle cx="22" cy="9" r="2.5"/>
      <circle cx="22" cy="35" r="2.5"/>
      <circle cx="9" cy="22" r="2.5"/>
      <circle cx="35" cy="22" r="2.5"/>
      <circle cx="22" cy="22" r="4" fill={c} stroke="none"/>
    </svg>
  ),
  branding: ({ c, sz = 44 }) => (
    <svg width={sz} height={sz} viewBox="0 0 44 44" fill="none"
      stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="16" cy="25" r="10.5"/>
      <circle cx="28" cy="25" r="10.5"/>
      <circle cx="22" cy="14" r="10.5"/>
      <circle cx="22" cy="22" r="2.2" fill={c} stroke="none"/>
    </svg>
  ),
  website: ({ c, sz = 44 }) => (
    <svg width={sz} height={sz} viewBox="0 0 44 44" fill="none"
      stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="7" width="38" height="30" rx="4"/>
      <line x1="3" y1="16" x2="41" y2="16"/>
      <circle cx="10" cy="11.5" r="2"/>
      <circle cx="16.5" cy="11.5" r="2"/>
      <line x1="24" y1="11.5" x2="37" y2="11.5" strokeWidth="1.2" strokeOpacity="0.4"/>
      <line x1="9" y1="23" x2="35" y2="23"/>
      <line x1="9" y1="29" x2="27" y2="29"/>
      <line x1="9" y1="34.5" x2="19" y2="34.5"/>
      <rect x="27" y="26" width="8" height="11" rx="2" strokeOpacity="0.5"/>
    </svg>
  ),
  graphic: ({ c, sz = 44 }) => (
    <svg width={sz} height={sz} viewBox="0 0 44 44" fill="none"
      stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <rect x="6" y="10" width="22" height="17" rx="3" transform="rotate(-7 17 18.5)"/>
      <rect x="16" y="17" width="22" height="17" rx="3" transform="rotate(5 27 25.5)"
        strokeOpacity="0.7"/>
      <circle cx="22" cy="22" r="3" fill={c} stroke="none"/>
    </svg>
  ),
  group: ({ c, sz = 44 }) => (
    <svg width={sz} height={sz} viewBox="0 0 44 44" fill="none"
      stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="22" cy="15" r="5.5"/>
      <path d="M11 38 C11 29 33 29 33 38"/>
      <circle cx="9" cy="17.5" r="4.5"/>
      <path d="M2 36 C2 29 17 28 17 35"/>
      <circle cx="35" cy="17.5" r="4.5"/>
      <path d="M27 35 C27 28 42 29 42 36"/>
    </svg>
  ),
  seasonal: ({ c, sz = 44 }) => (
    <svg width={sz} height={sz} viewBox="0 0 44 44" fill="none"
      stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 22 C22 15 15 8 22 4 C29 8 22 15 22 22"/>
      <path d="M22 22 C29 22 36 15 40 22 C36 29 29 22 22 22"/>
      <path d="M22 22 C22 29 29 36 22 40 C15 36 22 29 22 22"/>
      <path d="M22 22 C15 22 8 29 4 22 C8 15 15 22 22 22"/>
      <circle cx="22" cy="22" r="3.5" fill={c} stroke="none"/>
    </svg>
  ),
  cafe: ({ c, sz = 44 }) => (
    <svg width={sz} height={sz} viewBox="0 0 44 44" fill="none"
      stroke={c} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 19 L34 19 L31 37 L13 37 Z"/>
      <path d="M34 23 C38 23 40.5 25.5 40.5 28.5 C40.5 31.5 38 33.5 34 33.5"/>
      <line x1="14" y1="40" x2="30" y2="40"/>
      <path d="M16 15 C16 11.5 19 9.5 19 6" strokeOpacity="0.55" strokeWidth="1.3"/>
      <path d="M22 15 C22 11.5 25 9.5 25 6" strokeOpacity="0.55" strokeWidth="1.3"/>
      <path d="M28 15 C28 11.5 31 9.5 31 6" strokeOpacity="0.55" strokeWidth="1.3"/>
    </svg>
  ),
};

const ICON_MAP = { private:"classes", group:"group", seasonal:"seasonal" };

const SvcIcon = ({ id, color = C.violet, size = 44 }) => {
  const key = ICON_MAP[id] || id;
  const Icon = ICONS[key];
  if (!Icon) return null;
  return <Icon c={color} sz={size} />;
};

// ── §7  HOME PAGE ────────────────────────────────────────────
const HomePage = ({ t, navigate, lang, projects }) => {
  const isRTL = t.isRTL;
  const h = t.hero; const hm = t.home;

  // Worlds section: all 8 services drawn from SERVICES data for complete detail
  const CAFE_WORLD = {
    id:"cafe", color:"#F59E0B",
    title: lang==="fa" ? "کافه آرتیست" : lang==="de" ? "Cafe Artist" : "Cafe Artist",
    desc:  lang==="fa" ? "کافه‌ای هنری در دوسلدورف, جایی که هنر، فرهنگ و قهوه در هم می‌آمیزند."
      : lang==="de" ? "Ein künstlerisches Café in Düsseldorf, wo Kunst, Kultur und Kaffee aufeinandertreffen."
      : "An artistic café in Düsseldorf, where art, culture and coffee meet.",
    features: lang==="fa"
      ? ["آثار هنری اصیل روی دیوارها","رویدادهای فرهنگی منظم","فضایی گرم برای جامعه خلاق"]
      : lang==="de"
      ? ["Originale Kunst an jeder Wand","Regelmäßige Kulturveranstaltungen","Warmer Treffpunkt für Kreative"]
      : ["Original art on every wall","Regular cultural events","A warm space for the creative community"],
    ctaLabel: lang==="fa" ? "← کشف کافه" : lang==="de" ? "Café entdecken →" : "Discover Café →",
  };

  return (
    <PageWrapper>
      {/* Hero */}
      <div style={{ minHeight: "100vh", display: "flex", alignItems: "center",
        position: "relative", overflow: "hidden", direction: isRTL ? "rtl" : "ltr" }}>

        {/* Background blobs */}
        <Blob style={{ top: -100, right: -100, background: C.violet }} />
        <Blob style={{ bottom: -100, left: -50, background: C.magenta,
          animationDelay: "-6s", width: 400, height: 400 }} />
        <Blob style={{ top: "30%", left: "40%", background: C.cyan,
          animationDelay: "-3s", width: 300, height: 300, opacity: 0.1 }} />


        {/* Vertical text decoration */}
        <div className="hide-mobile" style={{
          position: "absolute", [isRTL ? "right" : "left"]: 28,
          top: "50%", transform: "translateY(-50%)",
          writingMode: "vertical-lr", textOrientation: "mixed",
          fontSize: 10, letterSpacing: "0.2em", color: C.textDim,
          textTransform: "uppercase", fontWeight: 600, zIndex: 2,
        }}>
          Artemis · Düsseldorf · 2026
        </div>

        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 80px",
          width: "100%", position: "relative", zIndex: 2 }}>

          <div className="anim-fade-in d1 section-label">{h.eyebrow}</div>

          <h1 className="display-font hero-h1" style={{
            fontSize: "clamp(32px, 5.5vw, 68px)", fontWeight: isRTL ? 700 : 300,
            fontStyle: isRTL ? "normal" : "italic", lineHeight: 1.05,
            color: C.cream, margin: "24px 0 40px",
            letterSpacing: isRTL ? "0.01em" : "-0.01em",
          }}>
            {h.lines.map((line, i) => (
              <div key={i} className={`anim-fade-up d${i + 2}`}
                style={{ display: "block", color: i === 0 ? C.cream : i === 1 ? "#C4B5FD" : C.cream }}>
                {line}
              </div>
            ))}
          </h1>

          <p className="anim-fade-up d5" style={{
            fontSize: 16, color: C.textDim, maxWidth: 520, lineHeight: 1.8,
            marginBottom: 48, fontWeight: 300,
          }}>{h.sub}</p>

          <div className="anim-fade-up d6" style={{
            display: "flex", gap: 16, flexWrap: "wrap",
            flexDirection: isRTL ? "row-reverse" : "row",
          }}>
            <button className="btn-primary" onClick={() => navigate("contact")}>{h.cta1}</button>
            <button className="btn-ghost"   onClick={() => navigate("portfolio")}>{h.cta2}</button>
            <button className="btn-ghost"   onClick={() => navigate("services")}>{h.cta3}</button>
          </div>
        </div>
      </div>

      {/* ── Services Grid, full detail cards with dual action buttons ── */}
      <Section>
        <Label>{hm.worlds_label}</Label>

        {/* Section header */}
        <div className="g2" style={{ display:"grid", alignItems:"start", marginBottom:56 }}>
          <h2 className="display-font anim-fade-up" style={{
            fontSize:"clamp(20px,3.2vw,38px)", fontWeight: isRTL ? 700 : 300,
            fontStyle: isRTL ? "normal" : "italic", color: C.cream, lineHeight:1.2,
          }}>{hm.worlds_title}</h2>
          <p style={{ color: C.textDim, fontSize:15, lineHeight:1.8, paddingTop:8 }}>
            {hm.worlds_sub}
          </p>
        </div>

        {/* Service cards, div, NOT button; only inner buttons trigger actions */}
        <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fill, minmax(300px,1fr))", gap:2 }}>

          {SERVICES.map((svc, i) => {
            const title    = lang==="fa" ? svc.fa       : lang==="de" ? svc.de       : svc.en;
            const desc     = lang==="fa" ? svc.fa_desc  : lang==="de" ? svc.de_desc  : svc.en_desc;
            const forWho   = lang==="fa" ? svc.fa_for   : lang==="de" ? svc.de_for   : svc.en_for;
            const includes = lang==="fa" ? svc.fa_inc   : lang==="de" ? svc.de_inc   : svc.en_inc;
            const inquireLbl = lang==="fa" ? "استعلام" : lang==="de" ? "Anfragen" : "Inquire";
            const detailLbl  = lang==="fa" ? "جزئیات"  : lang==="de" ? "Details"  : "Details";

            return (
              <div key={svc.id}
                className={`card-ink anim-fade-up d${Math.min(i+1,6)}`}
                style={{ padding:"36px 32px", position:"relative", overflow:"hidden",
                  background:"#0D0D1C", display:"flex", flexDirection:"column",
                  textAlign: isRTL ? "right" : "left",
                  borderBottom:"1px solid rgba(255,255,255,0.06)",
                  borderRight:"1px solid rgba(255,255,255,0.06)" }}>

                {/* Accent bar */}
                <div style={{ position:"absolute", top:0, [isRTL?"right":"left"]:0,
                  width:3, height:"100%", background:svc.color }} />

                {/* Icon + Service name row */}
                <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16,
                  flexDirection: isRTL ? "row-reverse" : "row" }}>
                  <SvcIcon id={svc.id} color={svc.color} size={36} />
                  <div>
                    <div style={{ fontSize:16, fontWeight:700, color:C.cream, lineHeight:1.2 }}>{title}</div>
                    <div style={{ fontSize:10, color:svc.color, letterSpacing:"0.12em",
                      textTransform:"uppercase", fontWeight:600, marginTop:3 }}>
                      {lang==="fa" ? "خدمات آرتمیس" : lang==="de" ? "Leistung" : "Service"}
                    </div>
                  </div>
                </div>

                {/* Description */}
                <p style={{ fontSize:13.5, color:C.textDim, lineHeight:1.75, marginBottom:16, flex:0 }}>
                  {desc}
                </p>

                {/* Who it's for */}
                <div style={{ marginBottom:18, padding:"10px 14px",
                  background:"rgba(255,255,255,0.03)", borderRadius:3,
                  borderLeft: isRTL ? "none" : `2px solid ${svc.color}40`,
                  borderRight: isRTL ? `2px solid ${svc.color}40` : "none" }}>
                  <div style={{ fontSize:10, color:svc.color, letterSpacing:"0.1em",
                    textTransform:"uppercase", fontWeight:700, marginBottom:5 }}>
                    {lang==="fa" ? "برای چه کسی" : lang==="de" ? "Für wen" : "For who"}
                  </div>
                  <p style={{ fontSize:12, color:C.textDim, lineHeight:1.65, margin:0 }}>{forWho}</p>
                </div>

                {/* Key includes (first 3) */}
                <div style={{ display:"flex", flexDirection:"column", gap:7, marginBottom:28, flex:1 }}>
                  {includes.slice(0,3).map((item, j) => (
                    <div key={j} style={{ display:"flex", gap:9, alignItems:"flex-start",
                      flexDirection: isRTL ? "row-reverse" : "row" }}>
                      <svg width="12" height="12" viewBox="0 0 12 12" style={{ flexShrink:0, marginTop:2 }}>
                        <circle cx="6" cy="6" r="2.5" fill={svc.color}/>
                      </svg>
                      <span style={{ fontSize:12, color:C.textDim, lineHeight:1.55 }}>{item}</span>
                    </div>
                  ))}
                </div>

                {/* ── Action buttons, the ONLY clickable elements on the card ── */}
                <div style={{ display:"flex", gap:10, flexWrap:"wrap",
                  flexDirection: isRTL ? "row-reverse" : "row",
                  borderTop:`1px solid rgba(255,255,255,0.06)`, paddingTop:22 }}>

                  {/* PRIMARY, Inquire (pen icon + label) → opens wizard pre-filled */}
                  <button
                    onClick={() => navigate("book:" + svc.id)}
                    style={{ display:"inline-flex", alignItems:"center", gap:8,
                      padding:"11px 20px", borderRadius:3, border:"none", cursor:"pointer",
                      background:svc.color, color:"#fff",
                      fontSize:12, fontWeight:700, letterSpacing:"0.07em", textTransform:"uppercase",
                      transition:"all 0.2s", flex:"1 1 auto", justifyContent:"center",
                      fontFamily: isRTL ? "'Tahoma','Segoe UI',sans-serif" : "'DM Sans',system-ui,sans-serif",
                    }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.82"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
                    {/* Edit/pen icon */}
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20h9"/>
                      <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
                    </svg>
                    {inquireLbl}
                  </button>

                  {/* SECONDARY, Details → service detail page */}
                  <button
                    onClick={() => navigate("service:" + svc.id)}
                    style={{ display:"inline-flex", alignItems:"center", gap:6,
                      padding:"10px 16px", borderRadius:3, cursor:"pointer",
                      border:`1px solid rgba(255,255,255,0.12)`, background:"transparent",
                      color:C.textDim, fontSize:12, fontWeight:500, letterSpacing:"0.05em",
                      textTransform:"uppercase", transition:"all 0.2s",
                      fontFamily: isRTL ? "'Tahoma','Segoe UI',sans-serif" : "'DM Sans',system-ui,sans-serif",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = svc.color; e.currentTarget.style.color = C.cream; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.12)"; e.currentTarget.style.color = C.textDim; }}>
                    {detailLbl}
                  </button>
                </div>
              </div>
            );
          })}

          {/* ── Cafe Artist special card ─────────────────────────── */}
          <div className="card-ink anim-fade-up"
            style={{ padding:"36px 32px", position:"relative", overflow:"hidden",
              background:"#0D0D1C", display:"flex", flexDirection:"column",
              textAlign: isRTL ? "right" : "left",
              borderBottom:"1px solid rgba(255,255,255,0.06)",
              borderRight:"1px solid rgba(255,255,255,0.06)" }}>

            <div style={{ position:"absolute", top:0, [isRTL?"right":"left"]:0,
              width:3, height:"100%", background: CAFE_WORLD.color }} />

            <div style={{ display:"flex", alignItems:"center", gap:14, marginBottom:16,
              flexDirection: isRTL ? "row-reverse" : "row" }}>
              <SvcIcon id="cafe" color={CAFE_WORLD.color} size={36} />
              <div>
                <div style={{ fontSize:16, fontWeight:700, color:C.cream, lineHeight:1.2 }}>
                  {CAFE_WORLD.title}
                </div>
                <div style={{ fontSize:10, color:CAFE_WORLD.color, letterSpacing:"0.12em",
                  textTransform:"uppercase", fontWeight:600, marginTop:3 }}>
                  {lang==="fa" ? "دوسلدورف، آلمان" : lang==="de" ? "Düsseldorf, Deutschland" : "Düsseldorf, Germany"}
                </div>
              </div>
            </div>

            <p style={{ fontSize:13.5, color:C.textDim, lineHeight:1.75, marginBottom:20 }}>
              {CAFE_WORLD.desc}
            </p>

            <div style={{ display:"flex", flexDirection:"column", gap:7, marginBottom:28, flex:1 }}>
              {CAFE_WORLD.features.map((f, j) => (
                <div key={j} style={{ display:"flex", gap:9, alignItems:"flex-start",
                  flexDirection: isRTL ? "row-reverse" : "row" }}>
                  <svg width="12" height="12" viewBox="0 0 12 12" style={{ flexShrink:0, marginTop:2 }}>
                    <circle cx="6" cy="6" r="2.5" fill={CAFE_WORLD.color}/>
                  </svg>
                  <span style={{ fontSize:12, color:C.textDim, lineHeight:1.55 }}>{f}</span>
                </div>
              ))}
            </div>

            <div style={{ borderTop:`1px solid rgba(255,255,255,0.06)`, paddingTop:22 }}>
              <button
                onClick={() => window.open(CAFE_URL, "_blank")}
                style={{ display:"inline-flex", alignItems:"center", gap:8, width:"100%",
                  justifyContent:"center", padding:"11px 20px", borderRadius:3,
                  border:`1px solid ${CAFE_WORLD.color}`, cursor:"pointer",
                  background:"transparent", color:CAFE_WORLD.color,
                  fontSize:12, fontWeight:700, letterSpacing:"0.07em", textTransform:"uppercase",
                  transition:"all 0.2s",
                  fontFamily: isRTL ? "'Tahoma','Segoe UI',sans-serif" : "'DM Sans',system-ui,sans-serif",
                }}
                onMouseEnter={e => { e.currentTarget.style.background = CAFE_WORLD.color; e.currentTarget.style.color = "#fff"; }}
                onMouseLeave={e => { e.currentTarget.style.background = "transparent"; e.currentTarget.style.color = CAFE_WORLD.color; }}>
                {CAFE_WORLD.ctaLabel}
              </button>
            </div>
          </div>

        </div>

        {/* Bottom general CTA */}
        <div style={{ marginTop:48, padding:"40px", background:C.inkLight,
          borderRadius:4, border:`1px solid ${C.border}`,
          display:"flex", alignItems:"center", justifyContent:"space-between",
          flexWrap:"wrap", gap:24, direction: isRTL ? "rtl" : "ltr" }}>
          <div>
            <div style={{ fontSize:15, fontWeight:600, color:C.cream, marginBottom:6 }}>
              {lang==="fa" ? "نمی‌دانید از کجا شروع کنید؟"
                : lang==="de" ? "Nicht sicher, womit Sie beginnen sollen?"
                : "Not sure where to start?"}
            </div>
            <div style={{ fontSize:13, color:C.textDim }}>
              {lang==="fa" ? "یک مشاوره کوتاه رایگان رزرو کنید, بدون تعهد."
                : lang==="de" ? "Buchen Sie eine kurze kostenlose Beratung, unverbindlich."
                : "Book a short free consultation, no commitment."}
            </div>
          </div>
          <button className="btn-primary"
            onClick={() => navigate("book:consultation")}
            style={{ display:"inline-flex", alignItems:"center", gap:10,
              whiteSpace:"nowrap", flexShrink:0 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
              stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 20h9"/>
              <path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
            </svg>
            {lang==="fa" ? "← شروع استعلام" : lang==="de" ? "Anfrage starten →" : "Start Inquiry →"}
          </button>
        </div>

      </Section>

      {/* Portfolio Preview */}
      <Section style={{ background: C.inkLight, padding: "80px clamp(20px, 5vw, 40px)", maxWidth: "100%", borderTop: `1px solid ${C.border}` }}>
        <div style={{ maxWidth: 1200, margin: "0 auto" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end",
            marginBottom: 48, direction: isRTL ? "rtl" : "ltr" }}>
            <div>
              <Label>{hm.port_label}</Label>
              <h2 className="display-font" style={{ fontSize: "clamp(18px, 2.5vw, 30px)",
                fontWeight: isRTL ? 700 : 300, fontStyle: isRTL ? "normal" : "italic", color: C.cream }}>
                {lang === "fa" ? "آثار منتخب" : lang === "de" ? "Ausgewählte Arbeiten" : "Selected Works"}
              </h2>
            </div>
            <button className="btn-ghost" onClick={() => navigate("portfolio")}
              style={{ whiteSpace: "nowrap" }}>{hm.port_cta}</button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 12 }}>
            {(projects || sanityLikePortfolioProjects).slice(0, 6).map((p, i) => (
              <div key={p.id} className={`anim-fade-up d${Math.min(i+1,6)}`}
                style={{ borderRadius: 4, overflow: "hidden", cursor: "pointer",
                  aspectRatio: i === 0 || i === 4 ? "4/5" : "1",
                  background: p.bg, position: "relative" }}
                onClick={() => navigate("portfolio")}>
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0,
                  padding: "20px 16px",
                  background: "linear-gradient(to top, rgba(0,0,0,0.8), transparent)" }}>
                  <div style={{ fontSize: 13, color: C.cream, fontWeight: 500 }}>{p.title}</div>
                  <div style={{ fontSize: 11, color: C.textDim }}>{p.category} · {p.year}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Bio teaser */}
      <Section>
        <div className="g2" style={{ display: "grid", alignItems: "center", direction: isRTL ? "rtl" : "ltr" }}>
          {/* Visual block */}
          <div style={{ position: "relative", width: "100%", maxWidth: 380,
            margin: isRTL ? "0 0 0 auto" : "0 auto 0 0" }}>
            <div style={{ width: "100%", aspectRatio: "4/5", borderRadius: 4, overflow: "hidden",
              background: `linear-gradient(135deg, ${C.violet}80, ${C.ink})`,
              border: `1px solid ${C.border}` }}>
              <div style={{ width: "100%", height: "100%",
                background: `linear-gradient(160deg, ${C.violet}30 0%, ${C.magenta}20 50%, ${C.cyan}10 100%)`,
                display: "flex", alignItems: "center", justifyContent: "center" }}>
                {/* ← Replace with real Artemis portrait */}
                <div style={{ textAlign: "center", color: C.textDim }}>
                  <div style={{ fontSize: 64, marginBottom: 12 }}>✦</div>
                  <div style={{ fontSize: 11, letterSpacing: "0.1em", textTransform: "uppercase" }}>Artemis</div>
                </div>
              </div>
            </div>
            {/* Floating accent */}
            <div style={{ position: "absolute", bottom: -24, [isRTL ? "left" : "right"]: -24,
              width: 120, height: 120, borderRadius: "50%",
              background: `linear-gradient(135deg, ${C.violet}, ${C.magenta})`,
              opacity: 0.3, filter: "blur(20px)" }} />
          </div>

          <div>
            <Label>{hm.bio_label}</Label>
            <blockquote className="display-font" style={{
              fontSize: "clamp(15px, 2vw, 24px)", fontWeight: isRTL ? 400 : 300,
              fontStyle: isRTL ? "normal" : "italic", color: C.cream, lineHeight: 1.4,
              marginBottom: 28, borderLeft: isRTL ? "none" : `3px solid ${C.violet}`,
              borderRight: isRTL ? `3px solid ${C.violet}` : "none",
              paddingLeft: isRTL ? 0 : 28, paddingRight: isRTL ? 28 : 0,
            }}>
              {hm.bio_pull}
            </blockquote>
            <p style={{ color: C.textDim, lineHeight: 1.8, fontSize: 15, marginBottom: 32 }}>
              {lang === "fa"
                ? "آرتمیس در تقاطع هنر و طراحی استراتژیک کار می‌کند, ترکیب نادری که از بیش از پانزده سال کار خلاقانه مستمر متولد شده است."
                : lang === "de"
                  ? "Artemis arbeitet an der Schnittstelle von bildender Kunst und strategischem Design, eine seltene Kombination aus über fünfzehn Jahren kreativer Arbeit."
                  : "Artemis works at the intersection of fine art and strategic design, a rare combination born from fifteen years of uninterrupted creative practice."}
            </p>
            <button className="btn-ghost" onClick={() => navigate("biography")}>{hm.bio_cta}</button>
          </div>
        </div>
      </Section>

      {/* Classes + Cafe Strip */}
      <Section style={{ background: C.inkMid, maxWidth: "100%", borderTop: `1px solid ${C.border}`,
        padding: "80px clamp(20px, 5vw, 40px)" }}>
        <div className="g2" style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gap: 2, direction: isRTL ? "rtl" : "ltr" }}>
          {/* Classes */}
          <div style={{ padding: "60px 48px", borderRight: `1px solid ${C.border}`,
            cursor: "pointer" }} onClick={() => navigate("classes")}>
            <Label>{hm.classes_label}</Label>
            <h3 className="display-font" style={{ fontSize: "clamp(18px, 2.5vw, 30px)",
              fontWeight: isRTL ? 700 : 300, fontStyle: isRTL ? "normal" : "italic",
              color: C.cream, lineHeight: 1.3, marginBottom: 20 }}>
              {hm.classes_sub}
            </h3>
            <p className="btn-ghost" style={{ display: "inline-flex", cursor: "pointer",
              padding: "10px 20px", fontSize: 13 }}>{hm.classes_cta}</p>
          </div>
          {/* Cafe */}
          <div style={{ padding: "60px 48px", cursor: "pointer",
            background: `linear-gradient(135deg, rgba(245,158,11,0.06), transparent)` }}
            onClick={() => window.open(CAFE_URL, "_blank")}>
            <Label style={{ color: "#F59E0B" }}>{hm.cafe_label}</Label>
            <h3 className="display-font" style={{ fontSize: "clamp(18px, 2.5vw, 30px)",
              fontWeight: isRTL ? 700 : 300, fontStyle: isRTL ? "normal" : "italic",
              color: C.cream, lineHeight: 1.3, marginBottom: 20 }}>
              {hm.cafe_sub}
            </h3>
            <p className="btn-ghost" style={{ display: "inline-flex", cursor: "pointer",
              padding: "10px 20px", fontSize: 13 }}>{hm.cafe_cta}</p>
          </div>
        </div>
      </Section>

      {/* Global WA CTA */}
      <Section style={{ textAlign: "center" }}>
        <div style={{ maxWidth: 560, margin: "0 auto" }}>
          <h3 className="display-font" style={{ fontSize: "clamp(18px, 2.5vw, 30px)",
            fontWeight: isRTL ? 400 : 300, fontStyle: isRTL ? "normal" : "italic",
            color: C.cream, marginBottom: 16 }}>
            {lang === "fa" ? "آماده شروع هستید؟" : lang === "de" ? "Bereit anzufangen?" : "Ready to begin?"}
          </h3>
          <p style={{ color: C.textDim, marginBottom: 32, fontSize: 15, lineHeight: 1.8 }}>
            {lang === "fa" ? "اولین قدم یک گفتگوست." : lang === "de" ? "Der erste Schritt ist ein Gespräch." : "The first step is a conversation."}
          </p>
          <WaBtn msg={WA_MSGS[lang].consult}
            label={lang === "fa" ? "شروع گفتگو" : lang === "de" ? "Gespräch beginnen" : "Start the conversation"} />
        </div>
      </Section>
    </PageWrapper>
  );
};

// ── §8  BIOGRAPHY PAGE ───────────────────────────────────────
const BiographyPage = ({ t, navigate, lang }) => {
  const isRTL = t.isRTL;
  const b = t.bio;

  return (
    <PageWrapper>
      <Blob style={{ top: 100, right: -100, background: C.violet }} />
      <Section style={{ paddingTop: 100 }}>
        <Label>{b.label}</Label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 80,
          alignItems: "start", marginBottom: 80, direction: isRTL ? "rtl" : "ltr" }}>
          <div>
            <h1 className="display-font anim-fade-up" style={{
              fontSize: "clamp(26px, 4vw, 48px)", fontWeight: isRTL ? 700 : 300,
              fontStyle: isRTL ? "normal" : "italic", color: C.cream,
              lineHeight: 1.15, marginBottom: 32,
            }}>{b.title}</h1>
            <p style={{ fontSize: 16, color: C.textDim, lineHeight: 1.9, maxWidth: 520 }}>{b.intro}</p>
          </div>
          {/* Portrait placeholder */}
          <div style={{ width: "100%", aspectRatio: "4/5", borderRadius: 4,
            background: `linear-gradient(135deg, ${C.violet}50, ${C.magenta}30, ${C.ink})`,
            border: `1px solid ${C.border}`, display: "flex",
            alignItems: "center", justifyContent: "center" }}>
            {/* ← Replace with real Artemis portrait image */}
            <div style={{ textAlign: "center", color: C.textDim }}>
              <div style={{ fontSize: 80 }}>✦</div>
              <div style={{ fontSize: 11, letterSpacing: "0.15em", marginTop: 8, textTransform: "uppercase" }}>Portrait</div>
            </div>
          </div>
        </div>

        {/* Story Chapters */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 2,
          marginBottom: 80, direction: isRTL ? "rtl" : "ltr" }}>
          {b.chapters.map((ch, i) => (
            <div key={i} className={`card-ink anim-fade-up d${Math.min(i+1,4)}`}
              style={{ padding: "48px 40px" }}>
              <div style={{ fontSize: 11, color: C.violet, letterSpacing: "0.12em",
                textTransform: "uppercase", fontWeight: 600, marginBottom: 16 }}>{ch.period}</div>
              <h3 className="display-font" style={{ fontSize: "clamp(14px, 1.6vw, 21px)",
                fontWeight: isRTL ? 600 : 400, fontStyle: isRTL ? "normal" : "italic",
                color: C.cream, marginBottom: 20, lineHeight: 1.3 }}>{ch.title}</h3>
              <p style={{ color: C.textDim, lineHeight: 1.85, fontSize: 15 }}>{ch.text}</p>
            </div>
          ))}
        </div>

        {/* Philosophy */}
        <div style={{ textAlign: "center", padding: "80px clamp(20px, 5vw, 40px)",
          background: C.inkLight, borderRadius: 4, marginBottom: 80,
          border: `1px solid ${C.border}` }}>
          <div className="section-label">{t.cmn.philosophy}</div>
          <blockquote className="display-font" style={{
            fontSize: "clamp(15px, 1.8vw, 23px)", fontWeight: isRTL ? 400 : 300,
            fontStyle: isRTL ? "normal" : "italic", color: C.cream,
            lineHeight: 1.6, maxWidth: 720, margin: "0 auto",
          }}>{b.philosophy}</blockquote>
        </div>

        {/* Timeline */}
        <Label>{t.cmn.journey}</Label>
        <div style={{ marginTop: 40, maxWidth: 700, direction: isRTL ? "rtl" : "ltr" }}>
          {b.tl.map((ev, i) => (
            <div key={i} className={`timeline-item anim-fade-up d${Math.min(i+1,5)}`}
              style={{ direction: isRTL ? "rtl" : "ltr" }}>
              <div style={{ flex: "0 0 92px", width: 92, height: 34,
                borderRadius: 17, background: C.inkMid,
                border: `1px solid ${C.border}`, display: "flex",
                alignItems: "center", justifyContent: "center",
                fontSize: 11, fontWeight: 700, color: C.violet,
                letterSpacing: "0.02em", whiteSpace: "nowrap",
                flexShrink: 0, padding: "0 8px", boxSizing: "border-box" }}>{ev.y}</div>
              <div style={{ paddingTop: 6 }}>
                <p style={{ color: C.textDim, lineHeight: 1.7, fontSize: 15 }}>{ev.t}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div style={{ marginTop: 80, paddingTop: 60, borderTop: `1px solid ${C.border}`,
          display: "flex", gap: 16, flexWrap: "wrap",
          flexDirection: isRTL ? "row-reverse" : "row" }}>
          <WaBtn msg={WA_MSGS[lang].consult}
            label={lang === "fa" ? "رزرو مشاوره" : lang === "de" ? "Beratung buchen" : "Book a Consultation"} />
          <button className="btn-ghost" onClick={() => navigate("services")}>
            {lang === "fa" ? "← مشاهده خدمات" : lang === "de" ? "Leistungen entdecken →" : "Explore Services →"}
          </button>
        </div>
      </Section>
    </PageWrapper>
  );
};

// ── §9  SERVICES PAGE ────────────────────────────────────────
const ServicesPage = ({ t, navigate, lang }) => {
  const isRTL = t.isRTL;
  const sv = t.services;

  return (
    <PageWrapper>
      <Blob style={{ top: 50, left: -150, background: C.magenta }} />
      <Section style={{ paddingTop: 100 }}>
        <Label>{sv.label}</Label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 60,
          marginBottom: 80, direction: isRTL ? "rtl" : "ltr" }}>
          <h1 className="display-font anim-fade-up" style={{
            fontSize: "clamp(26px, 4vw, 48px)", fontWeight: isRTL ? 700 : 300,
            fontStyle: isRTL ? "normal" : "italic", color: C.cream, lineHeight: 1.15,
          }}>{sv.title}</h1>
          <p style={{ fontSize: 16, color: C.textDim, lineHeight: 1.85, paddingTop: 8 }}>{sv.sub}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(340px, 1fr))", gap: 2 }}>
          {SERVICES.map((svc, i) => {
            const title  = lang === "fa" ? svc.fa   : lang === "de" ? svc.de   : svc.en;
            const desc   = lang === "fa" ? svc.fa_desc : lang === "de" ? svc.de_desc : svc.en_desc;
            return (
              <div key={svc.id}
                className={`card-ink anim-fade-up d${Math.min(i+1,6)}`}
                style={{ padding: "40px 36px", textAlign: isRTL ? "right" : "left",
                  border: "1px solid rgba(255,255,255,0.06)",
                  background: "#0F0F1E", position: "relative", overflow: "hidden" }}>
                {/* Accent bar */}
                <div style={{ position: "absolute", top: 0, [isRTL ? "right" : "left"]: 0,
                  width: 3, height: "100%", background: svc.color }} />

                <div style={{ marginBottom: 20 }}><SvcIcon id={svc.id} color={svc.color} size={38} /></div>
                <h3 style={{ fontSize: 18, fontWeight: 600, color: C.cream,
                  marginBottom: 12, lineHeight: 1.3 }}>{title}</h3>
                <p style={{ fontSize: 14, color: C.textDim, lineHeight: 1.75,
                  marginBottom: 28 }}>{desc}</p>

                {/* Two actions */}
                <div style={{ display: "flex", gap: 10, flexWrap: "wrap",
                  flexDirection: isRTL ? "row-reverse" : "row" }}>
                  {/* Primary: straight to wizard */}
                  <button
                    onClick={() => navigate("book:" + svc.id)}
                    style={{ display: "inline-flex", alignItems: "center", gap: 7,
                      padding: "9px 18px", borderRadius: 3, border: "none",
                      background: svc.color, color: "#fff", cursor: "pointer",
                      fontSize: 12, fontWeight: 600, letterSpacing: "0.06em",
                      textTransform: "uppercase", transition: "opacity 0.2s",
                      fontFamily: isRTL ? "'Tahoma','Segoe UI',sans-serif" : "'DM Sans',system-ui,sans-serif",
                    }}
                    onMouseEnter={e => e.currentTarget.style.opacity = "0.85"}
                    onMouseLeave={e => e.currentTarget.style.opacity = "1"}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
                      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
                    </svg>
                    {lang === "fa" ? "استعلام" : lang === "de" ? "Anfrage" : "Inquire"}
                  </button>
                  {/* Secondary: view service detail */}
                  <button
                    onClick={() => navigate("service:" + svc.id)}
                    style={{ display: "inline-flex", alignItems: "center", gap: 6,
                      padding: "8px 16px", borderRadius: 3,
                      border: `1px solid ${C.border}`, background: "transparent",
                      color: C.textDim, cursor: "pointer",
                      fontSize: 12, fontWeight: 500, letterSpacing: "0.05em",
                      textTransform: "uppercase", transition: "all 0.2s",
                      fontFamily: isRTL ? "'Tahoma','Segoe UI',sans-serif" : "'DM Sans',system-ui,sans-serif",
                    }}
                    onMouseEnter={e => { e.currentTarget.style.borderColor = svc.color; e.currentTarget.style.color = C.cream; }}
                    onMouseLeave={e => { e.currentTarget.style.borderColor = C.border; e.currentTarget.style.color = C.textDim; }}>
                    {lang === "fa" ? "جزئیات" : lang === "de" ? "Details" : "Details"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div style={{ marginTop: 80, padding: "60px 0",
          borderTop: `1px solid ${C.border}`, textAlign: "center" }}>
          <h3 className="display-font" style={{ fontSize: "clamp(18px, 2.5vw, 30px)",
            fontWeight: isRTL ? 400 : 300, fontStyle: isRTL ? "normal" : "italic",
            color: C.cream, marginBottom: 16 }}>
            {lang === "fa" ? "مطمئن نیستید از کجا شروع کنید؟" 
              : lang === "de" ? "Nicht sicher, wo Sie anfangen sollen?" 
              : "Not sure where to start?"}
          </h3>
          <p style={{ color: C.textDim, marginBottom: 32, fontSize: 15 }}>
            {lang === "fa" ? "یک مشاوره رایگان رزرو کنید."
              : lang === "de" ? "Buchen Sie eine kostenlose Beratung."
              : "Book a free consultation."}
          </p>
          <WaBtn msg={WA_MSGS[lang].consult}
            label={lang === "fa" ? "مشاوره رایگان" : lang === "de" ? "Kostenlose Beratung" : "Free Consultation"} />
        </div>
      </Section>
    </PageWrapper>
  );
};

// ── §10  SERVICE DETAIL PAGE ─────────────────────────────────
const ServiceDetailPage = ({ t, navigate, lang, serviceId }) => {
  const svc = SERVICES.find(s => s.id === serviceId) || SERVICES[0];
  const isRTL = t.isRTL;
  const title   = lang === "fa" ? svc.fa      : lang === "de" ? svc.de      : svc.en;
  const desc    = lang === "fa" ? svc.fa_desc : lang === "de" ? svc.de_desc : svc.en_desc;
  const forWho  = lang === "fa" ? svc.fa_for  : lang === "de" ? svc.de_for  : svc.en_for;
  const inc     = lang === "fa" ? svc.fa_inc  : lang === "de" ? svc.de_inc  : svc.en_inc;
  const waMsg   = WA_MSGS[lang][svc.wa];

  return (
    <PageWrapper>
      <Blob style={{ top: 0, right: -100, background: svc.color, opacity: 0.12 }} />

      <Section style={{ paddingTop: 100 }}>
        <button onClick={() => navigate("services")} className="btn-ghost"
          style={{ marginBottom: 48, fontSize: 13, padding: "8px 16px" }}>
          {t.cmn.back}
        </button>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 80,
          direction: isRTL ? "rtl" : "ltr", marginBottom: 80 }}>
          <div>
            <div style={{ marginBottom: 20 }}><SvcIcon id={svc.id} color={svc.color} size={54} /></div>
            <h1 className="display-font anim-fade-up" style={{
              fontSize: "clamp(22px, 3.5vw, 44px)", fontWeight: isRTL ? 700 : 300,
              fontStyle: isRTL ? "normal" : "italic", color: C.cream,
              lineHeight: 1.15, marginBottom: 28,
            }}>{title}</h1>
            <p style={{ fontSize: 16, color: C.textDim, lineHeight: 1.9, marginBottom: 40 }}>{desc}</p>

            <div style={{ marginBottom: 40 }}>
              <div style={{ fontSize: 11, color: svc.color, letterSpacing: "0.12em",
                textTransform: "uppercase", fontWeight: 700, marginBottom: 16 }}>
                {t.cmn.for_who}
              </div>
              <p style={{ color: C.textDim, lineHeight: 1.8, fontSize: 15 }}>{forWho}</p>
            </div>

            {/* Primary: smart inquiry wizard */}
            <button className="btn-primary"
              onClick={() => navigate("book:" + svc.id)}
              style={{ marginBottom: 12, fontSize: 14, padding: "15px 28px",
                display: "flex", alignItems: "center", gap: 10 }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 20h9"/><path d="M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>
              </svg>
              {lang === "fa" ? "← شروع استعلام هوشمند"
                : lang === "de" ? "Smarte Anfrage starten →"
                : "Start Smart Inquiry →"}
            </button>

            {/* Secondary: quick WhatsApp for those who prefer it */}
            <WaBtn msg={waMsg}
              style={{ fontSize: 13, padding: "11px 20px", opacity: 0.85 }}
              label={lang === "fa" ? "واتساپ سریع" 
                : lang === "de" ? "Schnell per WhatsApp"
                : "Quick WhatsApp"} />
          </div>

          {/* Includes + Visual block */}
          <div>
            {/* Decorative visual placeholder */}
            <div style={{ width: "100%", aspectRatio: "16/10", borderRadius: 4,
              background: `linear-gradient(135deg, ${svc.color}40, ${C.ink})`,
              border: `1px solid ${C.border}`,
              display: "flex", alignItems: "center", justifyContent: "center",
              marginBottom: 32 }}>
              <div><SvcIcon id={svc.id} color={svc.color} size={72} /></div>
              {/* ← Replace with real service imagery */}
            </div>

            <div className="card-ink" style={{ padding: "36px" }}>
              <div style={{ fontSize: 11, color: svc.color, letterSpacing: "0.12em",
                textTransform: "uppercase", fontWeight: 700, marginBottom: 20 }}>
                {t.cmn.includes}
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {inc.map((item, i) => (
                  <li key={i} style={{ display: "flex", gap: 12, alignItems: "flex-start",
                    flexDirection: isRTL ? "row-reverse" : "row", color: C.textDim, fontSize: 14 }}>
                    <span style={{ color: svc.color, marginTop: 2, flexShrink: 0 }}>◆</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Related services */}
        <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 60 }}>
          <div style={{ fontSize: 11, color: C.textDim, letterSpacing: "0.12em",
            textTransform: "uppercase", marginBottom: 24 }}>
            {lang === "fa" ? "خدمات مرتبط" : lang === "de" ? "Verwandte Leistungen" : "Related Services"}
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap",
            flexDirection: isRTL ? "row-reverse" : "row" }}>
            {SERVICES.filter(s => s.id !== svc.id).slice(0, 4).map(s => (
              <button key={s.id} onClick={() => navigate("service:" + s.id)}
                className="btn-ghost" style={{ fontSize: 13 }}>
                {lang === "fa" ? s.fa : lang === "de" ? s.de : s.en}
              </button>
            ))}
          </div>
        </div>
      </Section>
    </PageWrapper>
  );
};

// ── §11  PORTFOLIO PAGE ──────────────────────────────────────
const PortfolioPage = ({ t, navigate, lang, projects }) => {
  const [activeFilter, setActiveFilter] = useState("All");
  const isRTL = t.isRTL;
  const pf = t.portfolio;
  const allLabel = pf.filters[0];

  const filterMap = {
    en: ["All","Paintings","Graphic Design","Logo & Brand","Web Design","Cafe Artist"],
    de: ["Alle","Gemälde","Grafikdesign","Logo & Marke","Webdesign","Cafe Artist"],
    fa: ["همه","نقاشی","طراحی گرافیک","لوگو و برند","طراحی وب","کافه آرتیست"],
  };
  const engFilters = filterMap.en;
  const localFilters = filterMap[lang];

  const filtered = activeFilter === allLabel || activeFilter === "All" || activeFilter === "همه" || activeFilter === "Alle"
    ? (projects || sanityLikePortfolioProjects)
    : (projects || sanityLikePortfolioProjects).filter(p => {
        const idx = localFilters.indexOf(activeFilter);
        return p.category === engFilters[idx];
      });

  return (
    <PageWrapper>
      <Blob style={{ top: 50, right: -100, background: C.indigo }} />
      <Section style={{ paddingTop: 100 }}>
        <Label>{pf.label}</Label>
        <div style={{ display: "flex", justifyContent: "space-between",
          alignItems: "flex-end", marginBottom: 48, flexWrap: "wrap", gap: 20,
          direction: isRTL ? "rtl" : "ltr" }}>
          <h1 className="display-font anim-fade-up" style={{
            fontSize: "clamp(24px, 3.8vw, 46px)", fontWeight: isRTL ? 700 : 300,
            fontStyle: isRTL ? "normal" : "italic", color: C.cream, lineHeight: 1.15,
          }}>{pf.title}</h1>
          <p style={{ color: C.textDim, fontSize: 15, maxWidth: 360, lineHeight: 1.7 }}>{pf.sub}</p>
        </div>

        {/* Filters */}
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 48,
          flexDirection: isRTL ? "row-reverse" : "row" }}>
          {localFilters.map((f) => (
            <button key={f} onClick={() => setActiveFilter(f)}
              className={`filter-btn ${activeFilter === f ? "active" : ""}`}>{f}</button>
          ))}
        </div>

        {/* Masonry grid */}
        <div className="masonry">
          {filtered.map((p, i) => (
            <div key={p._id} className={`masonry-item anim-fade-up d${Math.min(i+1,6)}`}
              style={{ cursor: "pointer" }}
              onClick={() => navigate("portfolio")}>
              <div style={{
                background: p.image?.asset?.url ? `url(${p.image.asset.url}) center/cover` : p.image?.placeholder,
                aspectRatio: i % 3 === 0 ? "3/4" : i % 3 === 1 ? "4/3" : "1",
                borderRadius: 4, position: "relative", overflow: "hidden",
                transition: "transform 0.3s",
              }}>
                <div style={{ position: "absolute", inset: 0,
                  background: "linear-gradient(to top, rgba(0,0,0,0.75) 0%, transparent 60%)",
                  opacity: 0, transition: "opacity 0.3s",
                  display: "flex", alignItems: "flex-end", padding: 20 }}
                  onMouseEnter={e => e.currentTarget.style.opacity = 1}
                  onMouseLeave={e => e.currentTarget.style.opacity = 0}>
                  <div>
                    <div style={{ fontSize: 15, fontWeight: 600, color: C.cream }}>{p.title}</div>
                    <div style={{ fontSize: 12, color: C.textDim }}>{p.category} · {p.year}</div>
                  </div>
                </div>
                {/* Always-visible label at bottom */}
                <div style={{ position: "absolute", bottom: 0, left: 0, right: 0,
                  padding: "24px 16px",
                  background: "linear-gradient(to top, rgba(0,0,0,0.7), transparent)" }}>
                  <div style={{ fontSize: 13, color: C.cream, fontWeight: 500 }}>{p.title}</div>
                  <div style={{ fontSize: 11, color: C.textDim }}>{p.category} · {p.year}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div style={{ textAlign: "center", padding: "80px 0", color: C.textDim }}>
            {lang === "fa" ? "هیچ اثری یافت نشد" : lang === "de" ? "Keine Werke gefunden" : "No works found"}
          </div>
        )}

        <div style={{ marginTop: 80, textAlign: "center" }}>
          <WaBtn msg={WA_MSGS[lang].consult}
            label={lang === "fa" ? "درباره پروژه خود صحبت کنید" : lang === "de" ? "Über Ihr Projekt sprechen" : "Discuss your project"} />
        </div>
      </Section>
    </PageWrapper>
  );
};

// ── §12  ARTWORKS PAGE ───────────────────────────────────────
const ArtworksPage = ({ t, navigate, lang, artworks }) => {
  const isRTL = t.isRTL;
  const ar = t.artworks;

  return (
    <PageWrapper>
      <Blob style={{ top: 100, left: -100, background: C.violet }} />
      <Section style={{ paddingTop: 100 }}>
        <Label>{ar.label}</Label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 60,
          marginBottom: 64, direction: isRTL ? "rtl" : "ltr" }}>
          <h1 className="display-font anim-fade-up" style={{
            fontSize: "clamp(24px, 3.8vw, 46px)", fontWeight: isRTL ? 700 : 300,
            fontStyle: isRTL ? "normal" : "italic", color: C.cream, lineHeight: 1.15,
          }}>{ar.title}</h1>
          <p style={{ color: C.textDim, fontSize: 15, lineHeight: 1.85, paddingTop: 8 }}>{ar.sub}</p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))", gap: 24 }}>
          {(artworks || sanityLikeArtworks).map((art, i) => {
            const title  = lang === "fa" ? art.title_fa  : lang === "de" ? art.title_de  : art.title;
            const medium = lang === "fa" ? art.medium_fa : lang === "de" ? art.medium_de : art.medium;
            const isSold     = art.availability === "sold";
            const isReq      = art.availability === "on_request";
            const isReserved = art.availability === "reserved";

            return (
              <div key={art._id} className={`card-ink anim-fade-up d${Math.min(i+1,6)}`}
                style={{ overflow: "hidden" }}>
                {/* Artwork visual */}
                <div style={{ width: "100%", aspectRatio: "4/5",
                  background: art.image?.asset?.url ? `url(${art.image.asset.url}) center/cover` : art.image?.placeholder,
                  position: "relative", overflow: "hidden" }}>
                  {(isSold || isReserved) && (
                    <div style={{ position: "absolute", top: 16, [isRTL ? "right" : "left"]: 16,
                      background: isSold ? "rgba(0,0,0,0.75)" : `${C.violet}CC`,
                      color: isSold ? C.textDim : "#fff",
                      padding: "4px 12px", borderRadius: 2, fontSize: 11,
                      letterSpacing: "0.1em", textTransform: "uppercase", fontWeight: 600 }}>
                      {isSold
                        ? ar.sold
                        : lang === "fa" ? "رزرو شده" : lang === "de" ? "Reserviert" : "Reserved"}
                    </div>
                  )}
                  {/* ← Replace with real artwork image */}
                </div>
                {/* Info */}
                <div style={{ padding: "24px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between",
                    alignItems: "flex-start", marginBottom: 8,
                    flexDirection: isRTL ? "row-reverse" : "row" }}>
                    <h3 style={{ fontSize: 16, fontWeight: 600, color: C.cream }}>{title}</h3>
                    <div style={{ fontSize: 15, fontWeight: 700, color: C.violet,
                      flexShrink: 0, marginLeft: isRTL ? 0 : 12, marginRight: isRTL ? 12 : 0 }}>
                      {isSold ? ar.sold : isReserved ? (lang==="fa" ? "رزرو شده" : lang==="de" ? "Reserviert" : "Reserved") : isReq ? ar.on_req : art.price}
                    </div>
                  </div>
                  <div style={{ fontSize: 13, color: C.textDim, marginBottom: 4 }}>
                    {medium} · {art.size}
                  </div>
                  <div style={{ fontSize: 12, color: C.textDim, marginBottom: 20 }}>{art.year}</div>

                  {!isSold && (
                    <a href={wa(`${WA_MSGS[lang].artwork}\n\n${lang === "fa" ? "اثر" : lang === "de" ? "Werk" : "Artwork"}: ${title} (${art.size}, ${art.year})`)}
                      target="_blank" rel="noopener noreferrer"
                      className="btn-wa" style={{ width: "100%", justifyContent: "center", fontSize: 13 }}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/><path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.89.524 3.657 1.436 5.17L2 22l4.897-1.41A9.953 9.953 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 11.999 2zm.001 18.167a8.15 8.15 0 0 1-4.163-1.14l-.298-.178-3.09.888.929-3.01-.195-.31A8.164 8.164 0 1 1 12 20.167z"/>
                      </svg>
                      {ar.inquire}
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Commission CTA */}
        <div style={{ marginTop: 80, padding: "60px 48px",
          background: `linear-gradient(135deg, ${C.violet}15, ${C.inkLight})`,
          borderRadius: 4, border: `1px solid ${C.borderHi}`,
          textAlign: "center" }}>
          <h3 className="display-font" style={{ fontSize: "clamp(16px, 2.2vw, 26px)",
            fontWeight: isRTL ? 400 : 300, fontStyle: isRTL ? "normal" : "italic",
            color: C.cream, marginBottom: 16 }}>
            {lang === "fa" ? "به دنبال چیز خاص‌تری هستید؟"
              : lang === "de" ? "Suchen Sie etwas Besonderes?"
              : "Looking for something specific?"}
          </h3>
          <p style={{ color: C.textDim, marginBottom: 32, fontSize: 15, maxWidth: 500, margin: "0 auto 32px" }}>
            {lang === "fa" ? "آرتمیس نقاشی‌های سفارشی خلق می‌کند, برای شما طراحی می‌شود."
              : lang === "de" ? "Artemis schafft individuelle Gemälde, eigens für Sie."
              : "Artemis creates custom paintings, designed entirely around you."}
          </p>
          <WaBtn msg={WA_MSGS[lang].commission}
            label={lang === "fa" ? "سفارش نقاشی" : lang === "de" ? "Auftragsarbeit anfragen" : "Commission a Painting"} />
        </div>
      </Section>
    </PageWrapper>
  );
};

// ── §13  CLASSES PAGE ────────────────────────────────────────
const ClassesPage = ({ t, navigate, lang }) => {
  const [open, setOpen] = useState(null);
  const isRTL = t.isRTL;
  const cl = t.classes;

  return (
    <PageWrapper>
      <Blob style={{ top: 0, right: -50, background: C.cyan }} />
      <Section style={{ paddingTop: 100 }}>
        <Label>{cl.label}</Label>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 60,
          marginBottom: 80, direction: isRTL ? "rtl" : "ltr" }}>
          <h1 className="display-font anim-fade-up" style={{
            fontSize: "clamp(24px, 3.8vw, 46px)", fontWeight: isRTL ? 700 : 300,
            fontStyle: isRTL ? "normal" : "italic", color: C.cream, lineHeight: 1.15,
          }}>{cl.title}</h1>
          <p style={{ color: C.textDim, fontSize: 15, lineHeight: 1.85, paddingTop: 8 }}>{cl.sub}</p>
        </div>

        {/* Class cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {CLASSES_DATA.map((cls, i) => {
            const isOpen = open === cls.id;
            const title   = lang === "fa" ? cls.fa      : lang === "de" ? cls.de      : cls.en;
            const desc    = lang === "fa" ? cls.fa_desc : lang === "de" ? cls.de_desc : cls.en_desc;
            const details = lang === "fa" ? cls.fa_details : lang === "de" ? cls.de_details : cls.en_details;

            return (
              <div key={cls.id} className={`anim-fade-up d${Math.min(i+1,4)}`}
                style={{ borderBottom: `1px solid ${C.border}` }}>
                <button onClick={() => setOpen(isOpen ? null : cls.id)}
                  style={{ width: "100%", background: "none", border: "none",
                    cursor: "pointer", padding: "36px 0",
                    display: "flex", alignItems: "center",
                    gap: 24, flexDirection: isRTL ? "row-reverse" : "row",
                    textAlign: isRTL ? "right" : "left" }}>
                  <div style={{ width: 64, height: 64, borderRadius: "50%",
                    background: `${cls.color}20`, border: `1px solid ${cls.color}40`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    flexShrink: 0, display:"flex", alignItems:"center", justifyContent:"center" }}><SvcIcon id={cls.id} color={cls.color} size={30} /></div>
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: 20, fontWeight: 600, color: C.cream,
                      marginBottom: 6 }}>{title}</h3>
                    <p style={{ fontSize: 14, color: C.textDim, lineHeight: 1.6 }}>{desc}</p>
                  </div>
                  <div style={{ fontSize: 20, color: cls.color, flexShrink: 0,
                    transform: isOpen ? "rotate(45deg)" : "rotate(0deg)",
                    transition: "transform 0.3s" }}>+</div>
                </button>

                {isOpen && (
                  <div style={{ paddingBottom: 40, paddingLeft: isRTL ? 0 : 88,
                    paddingRight: isRTL ? 88 : 0,
                    animation: "fadeIn 0.4s ease both" }}>
                    <ul style={{ listStyle: "none", display: "flex",
                      flexDirection: "column", gap: 12, marginBottom: 32 }}>
                      {details.map((d, j) => (
                        <li key={j} style={{ display: "flex", gap: 12,
                          flexDirection: isRTL ? "row-reverse" : "row", color: C.textDim, fontSize: 14 }}>
                          <span style={{ color: cls.color }}>◆</span>{d}
                        </li>
                      ))}
                    </ul>
                    <WaBtn msg={WA_MSGS[lang][cls.wa]}
                      label={cl.book} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* General booking CTA */}
        <div style={{ marginTop: 80, textAlign: "center" }}>
          <p style={{ color: C.textDim, marginBottom: 24, fontSize: 15 }}>
            {lang === "fa" ? "سؤالی دارید؟ مستقیماً بنویسید."
              : lang === "de" ? "Haben Sie Fragen? Schreiben Sie direkt."
              : "Have questions? Write directly."}
          </p>
          <WaBtn msg={WA_MSGS[lang].classes}
            label={lang === "fa" ? "سؤال درباره کلاس‌ها" : lang === "de" ? "Fragen zu Kursen" : "Ask about classes"} />
        </div>
      </Section>
    </PageWrapper>
  );
};

// ── §15  CAFE ARTIST PAGE ────────────────────────────────────
const CafePage = ({ t, navigate, lang }) => {
  const isRTL = t.isRTL;
  const cf = t.cafe;

  const ambience = [
    { icon:"🎨", en:"Original art on every wall, curated by Artemis, rotated seasonally.", de:"Original-Kunst an jeder Wand, von Artemis kuratiert.", fa:"هنر اصیل روی هر دیوار, توسط آرتمیس کیوریت شده." },
    { icon:"☕", en:"Coffee served with the same intention she paints with.", de:"Kaffee, mit derselben Intention serviert, mit der sie malt.", fa:"قهوه با همان توجهی سرو می‌شود که او نقاشی می‌کند." },
    { icon:"✨", en:"A space that feels like entering a living artwork.", de:"Ein Raum, der sich anfühlt wie das Betreten eines lebendigen Kunstwerks.", fa:"فضایی که مثل ورود به یک اثر هنری زنده احساس می‌شود." },
    { icon:"🌍", en:"A gathering point for the local creative community in Düsseldorf.", de:"Ein Treffpunkt für die lokale Kreativszene in Düsseldorf.", fa:"نقطه تجمع جامعه خلاق محلی در دوسلدورف." },
  ];

  return (
    <PageWrapper>
      {/* Cinematic hero */}
      <div style={{ height: "70vh", display: "flex", alignItems: "flex-end",
        position: "relative", overflow: "hidden",
        background: `linear-gradient(160deg, #1A0A00 0%, #3D1A00 40%, ${C.inkLight} 100%)` }}>
        <Blob style={{ top: -50, left: -100, background: "#F59E0B", opacity: 0.1 }} />
        <Blob style={{ bottom: -50, right: -50, background: C.coral, opacity: 0.08, animationDelay: "-5s" }} />

        {/* Visual placeholder for hero image */}
        <div style={{ position: "absolute", inset: 0,
          background: `linear-gradient(135deg, rgba(245,158,11,0.15) 0%, rgba(244,63,94,0.08) 50%, transparent 100%)`,
          display: "flex", alignItems: "center", justifyContent: "center" }}>
          {/* ← Replace with real Cafe Artist photo */}
          <div style={{ textAlign: "center", opacity: 0.3 }}>
            <div style={{ fontSize: 120 }}>☕</div>
          </div>
        </div>

        <div style={{ position: "relative", zIndex: 2, padding: "0 60px 60px",
          maxWidth: 1200, margin: "0 auto", width: "100%",
          direction: isRTL ? "rtl" : "ltr" }}>
          <div className="section-label">{cf.label}</div>
          <h1 className="display-font anim-fade-up" style={{
            fontSize: "clamp(28px, 4.5vw, 58px)", fontWeight: isRTL ? 700 : 300,
            fontStyle: isRTL ? "normal" : "italic", color: C.cream, lineHeight: 1.1, marginTop: 16,
          }}>{cf.title}</h1>
        </div>
      </div>

      <Section>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 80,
          direction: isRTL ? "rtl" : "ltr" }}>
          <div>
            <p style={{ fontSize: 17, color: C.textDim, lineHeight: 1.9, marginBottom: 40 }}>{cf.intro}</p>

            <div style={{ marginBottom: 40 }}>
              <Label>{cf.s_label}</Label>
              <p style={{ fontSize: 15, color: C.textDim, lineHeight: 1.85, marginTop: 16 }}>{cf.story}</p>
            </div>

            <div>
              <Label>{cf.e_label}</Label>
              <p style={{ fontSize: 15, color: C.textDim, lineHeight: 1.85, marginTop: 16 }}>{cf.events}</p>
            </div>
          </div>

          <div>
            {/* Ambience points */}
            <div style={{ display: "flex", flexDirection: "column", gap: 2, marginBottom: 40 }}>
              {ambience.map((a, i) => {
                const text = lang === "fa" ? a.fa : lang === "de" ? a.de : a.en;
                return (
                  <div key={i} className={`card-ink anim-fade-up d${Math.min(i+1,4)}`}
                    style={{ padding: "28px 28px", display: "flex", gap: 20,
                      flexDirection: isRTL ? "row-reverse" : "row", alignItems: "flex-start" }}>
                    <div style={{ fontSize: 24, flexShrink: 0 }}>{a.icon}</div>
                    <p style={{ fontSize: 14, color: C.textDim, lineHeight: 1.75 }}>{text}</p>
                  </div>
                );
              })}
            </div>

            {/* Visit info */}
            <div style={{ padding: "36px", background: `linear-gradient(135deg, rgba(245,158,11,0.08), ${C.inkLight})`,
              borderRadius: 4, border: `1px solid rgba(245,158,11,0.2)` }}>
              <Label style={{ color: "#F59E0B" }}>{cf.v_label}</Label>
              <div style={{ marginTop: 16, display: "flex", flexDirection: "column", gap: 12 }}>
                <div style={{ display: "flex", gap: 12, flexDirection: isRTL ? "row-reverse" : "row",
                  color: C.textDim, fontSize: 15 }}>
                  <span style={{ color: "#F59E0B" }}>📍</span>{cf.address}
                </div>
                <div style={{ display: "flex", gap: 12, flexDirection: isRTL ? "row-reverse" : "row",
                  color: C.textDim, fontSize: 15 }}>
                  <span style={{ color: "#F59E0B" }}>🕐</span>{cf.hours}
                </div>
              </div>
              <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap",
                flexDirection: isRTL ? "row-reverse" : "row" }}>
                <a href="https://maps.google.com/?q=Düsseldorf,Germany" target="_blank"
                  rel="noopener noreferrer" className="btn-ghost" style={{ fontSize: 13 }}>
                  {cf.map_cta}
                </a>
                <WaBtn msg={WA_MSGS[lang].cafe} label={cf.wa_cta} />
              </div>
            </div>
          </div>
        </div>

        {/* Image gallery placeholders */}
        <div style={{ marginTop: 80 }}>
          <Label>{lang === "fa" ? "تصاویر" : lang === "de" ? "Impressionen" : "Impressions"}</Label>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 160px), 1fr))", gap: 8, marginTop: 24 }}>
            {[["4/3","#1A0A00","#3D1A00"],["3/4","#0A1A2A","#1A3D5A"],["1","#1A0A1A","#3D1A3D"]].map(([ar, c1, c2], i) => (
              <div key={i} style={{ aspectRatio: ar, borderRadius: 4, overflow: "hidden",
                background: `linear-gradient(135deg, ${c1}, ${c2})`,
                display: "flex", alignItems: "center", justifyContent: "center" }}>
                {/* ← Replace with real Cafe Artist photos */}
                <div style={{ fontSize: i === 0 ? 48 : 28, opacity: 0.3 }}>☕</div>
              </div>
            ))}
          </div>
        </div>
      </Section>
    </PageWrapper>
  );
};


// ── §16  SMART BOOKING SYSTEM ────────────────────────────────
// Replaces the old ContactPage with a 4-step intelligent wizard.
// Step 1: Choose service  →  Step 2: Project brief (service-specific)
// Step 3: Personal details  →  Step 4: Review & send to WhatsApp
// Artemis receives a complete structured brief, zero follow-up needed.

// ── Booking Schema: per-service questions ────────────────────
const SCHEMA = {
  paintings: {
    icon:"🎨", color: C.violet,
    en:{ title:"Original Painting", q:[
      { k:"subject", type:"choice", label:"What would you like painted?",
        opts:["Portrait","Landscape","Abstract","Floral / Botanical","Still life","Artemis decides"] },
      { k:"medium", type:"choice", label:"Medium preference",
        opts:["Oil painting","Acrylic","Watercolour","Mixed media","Open to suggestion"] },
      { k:"size", type:"choice", label:"Approximate size",
        opts:["Small, up to 40×50 cm","Medium, 50–80 cm","Large, 80–120 cm","Statement, 120 cm+","Not sure yet"] },
      { k:"setting", type:"choice", label:"Where will it be displayed?",
        opts:["Living room","Bedroom","Home office","Workplace","It's a gift","Other"] },
      { k:"palette", type:"text", label:"Colour direction",
        ph:"e.g. warm earth tones, cool blues, match my grey interior…" },
      { k:"ref", type:"text", label:"Any inspiration or references?",
        ph:"Artists you admire, moods, or images in mind…" },
    ]},
    de:{ title:"Originales Gemälde", q:[
      { k:"subject", type:"choice", label:"Was soll gemalt werden?",
        opts:["Portrait","Landschaft","Abstrakt","Blumen / Botanisch","Stillleben","Artemis entscheidet"] },
      { k:"medium", type:"choice", label:"Bevorzugtes Medium",
        opts:["Ölmalerei","Acryl","Aquarell","Mischtechnik","Ihr Vorschlag"] },
      { k:"size", type:"choice", label:"Ungefähre Größe",
        opts:["Klein (bis 40×50 cm)","Mittel (50–80 cm)","Groß (80–120 cm)","Statement (120 cm+)","Noch nicht sicher"] },
      { k:"setting", type:"choice", label:"Wo soll es hängen?",
        opts:["Wohnzimmer","Schlafzimmer","Homeoffice","Arbeitsplatz","Es ist ein Geschenk","Anderes"] },
      { k:"palette", type:"text", label:"Farbrichtung",
        ph:"z.B. warme Erdtöne, kühle Blautöne, passend zu meinem Interieur…" },
      { k:"ref", type:"text", label:"Referenzen oder Inspiration?",
        ph:"Künstler, Stimmungen oder Bilder, die Sie inspirieren…" },
    ]},
    fa:{ title:"نقاشی اصیل", q:[
      { k:"subject", type:"choice", label:"چه موضوعی نقاشی شود؟",
        opts:["پرتره","منظره","انتزاعی","گل و گیاه","طبیعت بی‌جان","آرتمیس تصمیم بگیرد"] },
      { k:"medium", type:"choice", label:"رسانه ترجیحی",
        opts:["رنگ روغن","اکریلیک","آبرنگ","ترکیبی","پیشنهاد آرتمیس"] },
      { k:"size", type:"choice", label:"اندازه تقریبی",
        opts:["کوچک (تا ۴۰×۵۰ سانتی‌متر)","متوسط (۵۰–۸۰ سانتی‌متر)","بزرگ (۸۰–۱۲۰ سانتی‌متر)","خیلی بزرگ (+۱۲۰ سانتی‌متر)","هنوز مطمئن نیستم"] },
      { k:"setting", type:"choice", label:"کجا نمایش داده می‌شود؟",
        opts:["اتاق نشیمن","اتاق خواب","دفتر","محل کار","هدیه است","جای دیگر"] },
      { k:"palette", type:"text", label:"جهت رنگ‌بندی",
        ph:"مثلاً رنگ‌های خاکی، آبی سرد، هماهنگ با دکوراسیون…" },
      { k:"ref", type:"text", label:"منابع الهام؟",
        ph:"هنرمندان یا سبک‌هایی که دوست دارید…" },
    ]},
  },
  commission: {
    icon:"✍️", color: C.magenta,
    en:{ title:"Custom Commission", q:[
      { k:"subject", type:"text", label:"Describe the painting you have in mind",
        ph:"Subject, mood, narrative, or feeling you want captured…" },
      { k:"size", type:"choice", label:"Desired size",
        opts:["Small (up to 40×50 cm)","Medium (50–80 cm)","Large (80–120 cm)","Statement (120 cm+)","Let Artemis suggest"] },
      { k:"medium", type:"choice", label:"Medium",
        opts:["Oil painting","Acrylic","Watercolour","Mixed media","Your choice"] },
      { k:"palette", type:"text", label:"Colour palette",
        ph:"Any colours to include or avoid…" },
      { k:"deadline", type:"choice", label:"Is there a deadline?",
        opts:["No rush, take your time","Within 2 months","Within 4–6 weeks","I have a specific date"] },
      { k:"ref", type:"text", label:"Reference images or artists",
        ph:"Names, styles, or images that inspire you…" },
    ]},
    de:{ title:"Auftragsarbeit", q:[
      { k:"subject", type:"text", label:"Beschreiben Sie das gewünschte Gemälde",
        ph:"Motiv, Stimmung oder Gefühl, das eingefangen werden soll…" },
      { k:"size", type:"choice", label:"Gewünschte Größe",
        opts:["Klein (bis 40×50 cm)","Mittel (50–80 cm)","Groß (80–120 cm)","Statement (120 cm+)","Artemis schlägt vor"] },
      { k:"medium", type:"choice", label:"Medium",
        opts:["Ölmalerei","Acryl","Aquarell","Mischtechnik","Ihr Vorschlag"] },
      { k:"palette", type:"text", label:"Farbpalette",
        ph:"Farben, die enthalten oder vermieden werden sollen…" },
      { k:"deadline", type:"choice", label:"Gibt es einen Termin?",
        opts:["Kein Zeitdruck","Innerhalb von 2 Monaten","Innerhalb von 4–6 Wochen","Ich habe ein konkretes Datum"] },
      { k:"ref", type:"text", label:"Referenzen oder Künstler",
        ph:"Namen, Stile oder Bilder, die Sie inspirieren…" },
    ]},
    fa:{ title:"سفارش نقاشی سفارشی", q:[
      { k:"subject", type:"text", label:"نقاشی مورد نظر خود را توصیف کنید",
        ph:"موضوع، حال‌وهوا یا احساسی که می‌خواهید ثبت شود…" },
      { k:"size", type:"choice", label:"اندازه دلخواه",
        opts:["کوچک (تا ۴۰×۵۰ سانتی‌متر)","متوسط (۵۰–۸۰ سانتی‌متر)","بزرگ (۸۰–۱۲۰ سانتی‌متر)","خیلی بزرگ","آرتمیس پیشنهاد دهد"] },
      { k:"medium", type:"choice", label:"رسانه", opts:["رنگ روغن","اکریلیک","آبرنگ","ترکیبی","انتخاب آرتمیس"] },
      { k:"palette", type:"text", label:"پالت رنگی",
        ph:"رنگ‌هایی که باید باشند یا نباشند…" },
      { k:"deadline", type:"choice", label:"ددلاینی دارید؟",
        opts:["عجله‌ای نیست","ظرف ۲ ماه","ظرف ۴–۶ هفته","تاریخ مشخصی دارم"] },
      { k:"ref", type:"text", label:"مرجع یا هنرمندان",
        ph:"نام‌ها، سبک‌ها یا تصاویری که الهام‌بخش هستند…" },
    ]},
  },
  logo: {
    icon:"◈", color: C.violet,
    en:{ title:"Logo Design", q:[
      { k:"biz", type:"text", label:"Business / brand name",
        ph:"Your brand name as you want it spelled…" },
      { k:"industry", type:"text", label:"Industry & what you do",
        ph:"e.g. Organic café, Architecture studio, Personal coaching…" },
      { k:"personality", type:"multi", label:"Brand personality (choose all that fit)",
        opts:["Modern & clean","Timeless & classic","Bold & confident","Soft & approachable","Luxurious","Playful & friendly","Minimal","Artisanal"] },
      { k:"colors", type:"choice", label:"Colour direction",
        opts:["Warm tones (reds, browns, ochre)","Cool tones (blue, teal, green)","Neutral (black, white, grey)","Soft pastels","Bold & vivid","Open to your direction"] },
      { k:"style", type:"choice", label:"Logo style",
        opts:["Wordmark (text only)","Icon / symbol only","Combination (icon + text)","Monogram / initials","You decide, I trust you"] },
      { k:"avoid", type:"text", label:"Anything to avoid?",
        ph:"Colours, styles, or references you dislike or competitors to differentiate from…" },
    ]},
    de:{ title:"Logo-Design", q:[
      { k:"biz", type:"text", label:"Unternehmens- / Markenname",
        ph:"Ihr Markenname, wie er geschrieben werden soll…" },
      { k:"industry", type:"text", label:"Branche und Tätigkeit",
        ph:"z.B. Bio-Café, Architekturbüro, Personal Coaching…" },
      { k:"personality", type:"multi", label:"Markenpersönlichkeit (alle passenden auswählen)",
        opts:["Modern & clean","Zeitlos & klassisch","Mutig & selbstbewusst","Sanft & zugänglich","Luxuriös","Verspielt & freundlich","Minimalistisch","Handwerklich"] },
      { k:"colors", type:"choice", label:"Farbrichtung",
        opts:["Warme Töne (Rot, Braun, Ocker)","Kühle Töne (Blau, Türkis, Grün)","Neutral (Schwarz, Weiß, Grau)","Weiche Pastelltöne","Kräftig & lebendig","Offen für Ihren Vorschlag"] },
      { k:"style", type:"choice", label:"Logo-Stil",
        opts:["Wortmarke (nur Text)","Symbol / Icon","Kombination (Icon + Text)","Monogramm / Initialen","Sie entscheiden, ich vertraue Ihnen"] },
      { k:"avoid", type:"text", label:"Was soll vermieden werden?",
        ph:"Farben, Stile oder Wettbewerber, von denen Sie sich abheben möchten…" },
    ]},
    fa:{ title:"طراحی لوگو", q:[
      { k:"biz", type:"text", label:"نام برند یا کسب‌وکار",
        ph:"نام برند شما به همان شکل که باید نوشته شود…" },
      { k:"industry", type:"text", label:"صنعت و فعالیت",
        ph:"مثلاً کافه ارگانیک، دفتر معماری، کوچینگ شخصی…" },
      { k:"personality", type:"multi", label:"شخصیت برند (همه مناسب‌ها را انتخاب کنید)",
        opts:["مدرن و تمیز","ماندگار و کلاسیک","جسور و مطمئن","ملایم و دسترس‌پذیر","لوکس","پرانرژی و دوستانه","مینیمال","هنری و دست‌ساز"] },
      { k:"colors", type:"choice", label:"جهت رنگ",
        opts:["رنگ‌های گرم (قرمز، قهوه‌ای، اخرا)","رنگ‌های سرد (آبی، سبز)","خنثی (مشکی، سفید)","پاستل ملایم","تند و زنده","باز به پیشنهاد آرتمیس"] },
      { k:"style", type:"choice", label:"سبک لوگو",
        opts:["نوشتاری (فقط متن)","آیکون / نماد","ترکیبی (آیکون + متن)","مونوگرام","شما تصمیم بگیرید, به شما اعتماد دارم"] },
      { k:"avoid", type:"text", label:"چه چیزی باید اجتناب شود؟",
        ph:"رنگ‌ها، سبک‌ها یا رقبایی که می‌خواهید از آنها متمایز شوید…" },
    ]},
  },
  branding: {
    icon:"◎", color: C.indigo,
    en:{ title:"Branding & Identity", q:[
      { k:"biz", type:"text", label:"Business name & what you do",
        ph:"Name and a short description of your business…" },
      { k:"audience", type:"text", label:"Who is your target audience?",
        ph:"Age, values, lifestyle, location, what they care about…" },
      { k:"personality", type:"multi", label:"Brand should feel…",
        opts:["Premium & luxurious","Approachable & warm","Bold & disruptive","Minimal & refined","Creative & artistic","Professional & trustworthy","Energetic & youthful","Calm & considered"] },
      { k:"existing", type:"choice", label:"Starting point",
        opts:["Starting from zero, nothing exists yet","I have a logo but need the full system","Full rebrand, replacing everything","I have elements but they need unifying"] },
      { k:"deliverables", type:"multi", label:"What do you need? (select all)",
        opts:["Logo","Colour system","Typography","Brand guidelines","Business cards / stationery","Social media templates","Website design","Packaging"] },
      { k:"ref", type:"text", label:"Brands you admire (and why)",
        ph:"2–3 brands whose visual identity inspires you…" },
    ]},
    de:{ title:"Branding & Identität", q:[
      { k:"biz", type:"text", label:"Unternehmensname und Tätigkeit",
        ph:"Name und kurze Beschreibung Ihres Unternehmens…" },
      { k:"audience", type:"text", label:"Wer ist Ihre Zielgruppe?",
        ph:"Alter, Werte, Lebensstil, Standort, Interessen…" },
      { k:"personality", type:"multi", label:"Die Marke soll sich anfühlen wie…",
        opts:["Premium & luxuriös","Zugänglich & warm","Mutig & disruptiv","Minimal & verfeinert","Kreativ & künstlerisch","Professionell & vertrauenswürdig","Energiegeladen","Ruhig & durchdacht"] },
      { k:"existing", type:"choice", label:"Ausgangspunkt",
        opts:["Von null, nichts existiert","Ich habe ein Logo, brauche das System","Vollständiges Rebranding","Ich habe Elemente, die vereinheitlicht werden müssen"] },
      { k:"deliverables", type:"multi", label:"Was benötigen Sie? (alle auswählen)",
        opts:["Logo","Farbsystem","Typografie","Markenrichtlinien","Visitenkarten / Briefpapier","Social-Media-Vorlagen","Webdesign","Verpackung"] },
      { k:"ref", type:"text", label:"Marken, die Sie bewundern (und warum)",
        ph:"2–3 Marken, deren visuelle Identität Sie inspiriert…" },
    ]},
    fa:{ title:"برندینگ و هویت بصری", q:[
      { k:"biz", type:"text", label:"نام برند و فعالیت",
        ph:"نام و توضیح کوتاهی از کسب‌وکارتان…" },
      { k:"audience", type:"text", label:"مخاطبان هدف شما چه کسانی هستند؟",
        ph:"سن، ارزش‌ها، سبک زندگی و علایق آنها…" },
      { k:"personality", type:"multi", label:"برند باید چه حسی بدهد؟",
        opts:["پریمیوم و لوکس","دسترس‌پذیر و گرم","جسور و متفاوت","مینیمال و ظریف","خلاقانه و هنری","حرفه‌ای و قابل‌اعتماد","پرانرژی","آرام و سنجیده"] },
      { k:"existing", type:"choice", label:"نقطه شروع",
        opts:["از صفر, هیچ‌چیز وجود ندارد","لوگو دارم ولی به سیستم کامل نیاز دارم","ریبرندینگ کامل","المان‌هایی دارم که باید یکپارچه شوند"] },
      { k:"deliverables", type:"multi", label:"به چه چیزی نیاز دارید؟",
        opts:["لوگو","سیستم رنگ","تایپوگرافی","دستورالعمل برند","کارت‌ویزیت","قالب شبکه اجتماعی","طراحی وب‌سایت","بسته‌بندی"] },
      { k:"ref", type:"text", label:"برندهایی که تحسین می‌کنید",
        ph:"۲–۳ برندی که هویت بصری‌شان الهام‌بخش شماست…" },
    ]},
  },
  website: {
    icon:"◉", color: C.cyan,
    en:{ title:"Website Design", q:[
      { k:"type", type:"choice", label:"Type of website",
        opts:["Artist / creative portfolio","Business / services","E-commerce / shop","Personal brand","Restaurant / café","Other"] },
      { k:"pages", type:"choice", label:"Approximate number of pages",
        opts:["1–3 pages (minimal)","4–6 pages","7–12 pages","More than 12","Not sure yet"] },
      { k:"content", type:"choice", label:"Content status",
        opts:["All content ready (texts + images)","Texts ready, need photo direction","Starting from scratch, I need guidance","Partial, we figure it out together"] },
      { k:"feel", type:"multi", label:"The site should feel…",
        opts:["Minimal & refined","Bold & expressive","Warm & inviting","Editorial / magazine-like","Luxurious","Playful","Professional & trustworthy","Artistic"] },
      { k:"ref", type:"text", label:"Websites you admire",
        ph:"2–3 URLs or descriptions of sites whose design inspires you…" },
      { k:"extra", type:"text", label:"Any specific features needed?",
        ph:"Booking system, gallery, blog, shop, multilingual, animations…" },
    ]},
    de:{ title:"Webdesign", q:[
      { k:"type", type:"choice", label:"Art der Website",
        opts:["Künstler / Kreativ-Portfolio","Business / Dienstleistungen","E-Commerce / Shop","Persönliche Marke","Restaurant / Café","Anderes"] },
      { k:"pages", type:"choice", label:"Ungefähre Seitenanzahl",
        opts:["1–3 Seiten (minimal)","4–6 Seiten","7–12 Seiten","Mehr als 12","Noch nicht sicher"] },
      { k:"content", type:"choice", label:"Inhaltsstatus",
        opts:["Alle Inhalte bereit (Texte + Bilder)","Texte bereit, brauche Fotorichtung","Von null, ich brauche Führung","Teilweise, wir klären das gemeinsam"] },
      { k:"feel", type:"multi", label:"Die Website soll sich anfühlen wie…",
        opts:["Minimal & verfeinert","Mutig & ausdrucksstark","Warm & einladend","Editorial","Luxuriös","Verspielt","Professionell","Künstlerisch"] },
      { k:"ref", type:"text", label:"Webseiten, die Sie bewundern",
        ph:"2–3 URLs oder Beschreibungen…" },
      { k:"extra", type:"text", label:"Besondere Funktionen?",
        ph:"Buchungssystem, Galerie, Blog, Shop, Mehrsprachig…" },
    ]},
    fa:{ title:"طراحی وب‌سایت", q:[
      { k:"type", type:"choice", label:"نوع وب‌سایت",
        opts:["پورتفولیو هنری / خلاقانه","کسب‌وکار / خدمات","فروشگاه آنلاین","برند شخصی","رستوران / کافه","چیز دیگری"] },
      { k:"pages", type:"choice", label:"تعداد تقریبی صفحات",
        opts:["۱–۳ صفحه (مینیمال)","۴–۶ صفحه","۷–۱۲ صفحه","بیشتر از ۱۲","هنوز مطمئن نیستم"] },
      { k:"content", type:"choice", label:"وضعیت محتوا",
        opts:["همه محتوا آماده است","متن‌ها آماده، عکس نیاز دارم","از صفر, به راهنمایی نیاز دارم","نیمه‌کامل, با هم بررسی می‌کنیم"] },
      { k:"feel", type:"multi", label:"وب‌سایت چه حسی باید داشته باشد؟",
        opts:["مینیمال و ظریف","جسور و بیانگر","گرم و دعوت‌کننده","ادیتوریال","لوکس","شاد","حرفه‌ای","هنری"] },
      { k:"ref", type:"text", label:"وب‌سایت‌هایی که تحسین می‌کنید",
        ph:"۲–۳ آدرس یا توضیح وب‌سایت‌هایی که از طراحی‌شان الهام می‌گیرید…" },
      { k:"extra", type:"text", label:"ویژگی‌های خاص مورد نیاز؟",
        ph:"سیستم رزرو، گالری، وبلاگ، فروشگاه، چندزبانه…" },
    ]},
  },
  classes: {
    icon:"🖌️", color: C.cyan,
    en:{ title:"Painting Classes", q:[
      { k:"format", type:"choice", label:"Class format",
        opts:["Private (1-on-1 with Artemis)","Small group","Either works for me"] },
      { k:"level", type:"choice", label:"Your experience level",
        opts:["Complete beginner, never held a brush","Tried a little, want to learn properly","Intermediate, some experience","Experienced, want to refine technique"] },
      { k:"medium", type:"choice", label:"Medium interest",
        opts:["Oil painting","Acrylic","Watercolour","Drawing / sketching","Mixed media","Open to Artemis's recommendation"] },
      { k:"goal", type:"multi", label:"What do you want from the classes?",
        opts:["Learn technique from scratch","Create specific pieces","Develop my own style","Relax & unwind creatively","Paint as a regular practice","Prepare for exhibition"] },
      { k:"schedule", type:"text", label:"Preferred days & times",
        ph:"e.g. Weekday evenings, Saturday mornings, flexible…" },
    ]},
    de:{ title:"Malkurse", q:[
      { k:"format", type:"choice", label:"Kursformat",
        opts:["Privat (1-zu-1 mit Artemis)","Kleingruppe","Beides ist möglich"] },
      { k:"level", type:"choice", label:"Ihr Erfahrungsniveau",
        opts:["Kompletter Anfänger","Ein bisschen ausprobiert","Mittelstufe","Erfahren, Technik verfeinern"] },
      { k:"medium", type:"choice", label:"Interesse am Medium",
        opts:["Ölmalerei","Acryl","Aquarell","Zeichnen / Skizzieren","Mischtechnik","Offen für Artemis' Empfehlung"] },
      { k:"goal", type:"multi", label:"Was möchten Sie aus den Kursen mitnehmen?",
        opts:["Technik von Grund auf","Spezifische Werke","Eigenen Stil entwickeln","Kreativ entspannen","Malerei als regelmäßige Praxis","Auf Ausstellung vorbereiten"] },
      { k:"schedule", type:"text", label:"Bevorzugte Tage & Zeiten",
        ph:"z.B. Abende unter der Woche, Samstagmorgen, flexibel…" },
    ]},
    fa:{ title:"کلاس‌های نقاشی", q:[
      { k:"format", type:"choice", label:"فرمت کلاس",
        opts:["خصوصی (۱ به ۱ با آرتمیس)","گروه کوچک","هر دو برایم مناسب است"] },
      { k:"level", type:"choice", label:"سطح تجربه شما",
        opts:["کاملاً مبتدی","کمی امتحان کرده‌ام","متوسط","با تجربه, می‌خواهم تکنیک را تقویت کنم"] },
      { k:"medium", type:"choice", label:"علاقه به رسانه",
        opts:["رنگ روغن","اکریلیک","آبرنگ","طراحی و اسکچ","ترکیبی","باز به پیشنهاد آرتمیس"] },
      { k:"goal", type:"multi", label:"از کلاس‌ها چه می‌خواهید؟",
        opts:["یادگیری تکنیک از صفر","خلق آثار خاص","توسعه سبک شخصی","آرامش خلاقانه","نقاشی به عنوان تمرین منظم","آماده‌سازی برای نمایشگاه"] },
      { k:"schedule", type:"text", label:"روزها و ساعات ترجیحی",
        ph:"مثلاً عصرهای هفته، صبح‌های شنبه، انعطاف‌پذیرم…" },
    ]},
  },
  kids: {
    icon:"🌈", color:"#10B981",
    en:{ title:"Children's Art Classes", q:[
      { k:"age", type:"choice", label:"Child's age",
        opts:["5–7 years","8–10 years","11–14 years","Multiple children, different ages"] },
      { k:"format", type:"choice", label:"Format preference",
        opts:["Private (focused 1-on-1)","Group class (social & fun)","Either works"] },
      { k:"experience", type:"choice", label:"Art experience",
        opts:["First time, completely new","Done some drawing at home","Has had art classes before","Very passionate, wants to develop seriously"] },
      { k:"goal", type:"multi", label:"What matters most?",
        opts:["Building confidence & self-expression","Developing artistic skill","Fun & creative playtime","Preparing a portfolio","Discovering a new hobby","Something to look forward to each week"] },
      { k:"schedule", type:"text", label:"Preferred days & times",
        ph:"e.g. After school Tuesday, Saturday mornings…" },
    ]},
    de:{ title:"Kinderkurse", q:[
      { k:"age", type:"choice", label:"Alter des Kindes",
        opts:["5–7 Jahre","8–10 Jahre","11–14 Jahre","Mehrere Kinder, verschiedene Altersgruppen"] },
      { k:"format", type:"choice", label:"Bevorzugtes Format",
        opts:["Privat (gezielt 1-zu-1)","Gruppenunterricht (sozial & lustig)","Beides möglich"] },
      { k:"experience", type:"choice", label:"Kunsterfahrung",
        opts:["Erstes Mal, völlig neu","Hat zu Hause gezeichnet","Hatte schon Kunstunterricht","Sehr begeistert, möchte ernsthaft lernen"] },
      { k:"goal", type:"multi", label:"Was ist am wichtigsten?",
        opts:["Selbstbewusstsein & Ausdruck","Künstlerische Fähigkeiten","Spaß & kreatives Spielen","Portfolio aufbauen","Neues Hobby entdecken","Wöchentliche Freude"] },
      { k:"schedule", type:"text", label:"Bevorzugte Tage & Zeiten",
        ph:"z.B. Dienstag nach der Schule, Samstagmorgen…" },
    ]},
    fa:{ title:"کلاس‌های هنری کودکان", q:[
      { k:"age", type:"choice", label:"سن کودک",
        opts:["۵–۷ سال","۸–۱۰ سال","۱۱–۱۴ سال","چند کودک، سنین مختلف"] },
      { k:"format", type:"choice", label:"فرمت ترجیحی",
        opts:["خصوصی (۱ به ۱ متمرکز)","کلاس گروهی (اجتماعی و شاد)","هر دو مناسب است"] },
      { k:"experience", type:"choice", label:"تجربه هنری",
        opts:["اولین بار, کاملاً تازه","در خانه نقاشی کرده","قبلاً کلاس داشته","بسیار علاقه‌مند، می‌خواهد جدی پیش برود"] },
      { k:"goal", type:"multi", label:"چه چیزی بیشتر اهمیت دارد؟",
        opts:["اعتماد به نفس و بیان","توسعه مهارت هنری","تفریح خلاقانه","آماده کردن پورتفولیو","کشف سرگرمی جدید","چیزی برای انتظار هر هفته"] },
      { k:"schedule", type:"text", label:"روزها و ساعات ترجیحی",
        ph:"مثلاً سه‌شنبه بعد از مدرسه، صبح شنبه…" },
    ]},
  },
  graphic: {
    icon:"◐", color: C.magenta,
    en:{ title:"Graphic Design", q:[
      { k:"project", type:"choice", label:"Type of project",
        opts:["Poster / flyer","Social media graphics","Brand materials (cards, letterhead)","Editorial / publication layout","Event materials","Digital advertising","Other"] },
      { k:"scope", type:"choice", label:"Project scope",
        opts:["Single item","Small set (2–5 pieces)","Ongoing retainer / regular support","Campaign (multiple formats)"] },
      { k:"feel", type:"multi", label:"Visual direction",
        opts:["Elegant & refined","Bold & impactful","Minimal & clean","Warm & human","Artistic & expressive","Corporate & professional"] },
      { k:"deadline", type:"choice", label:"Timeline",
        opts:["Urgent, within a week","2–3 weeks","A month or more","Ongoing / flexible"] },
      { k:"brief", type:"text", label:"Describe your project",
        ph:"What is it for, what message should it communicate, any specific requirements…" },
    ]},
    de:{ title:"Grafikdesign", q:[
      { k:"project", type:"choice", label:"Projektart",
        opts:["Poster / Flyer","Social-Media-Grafiken","Marken-Materialien (Karten, Briefpapier)","Editorial / Publikationslayout","Eventmaterialien","Digitale Werbung","Anderes"] },
      { k:"scope", type:"choice", label:"Projektumfang",
        opts:["Einzelnes Element","Kleines Set (2–5 Stücke)","Laufende Unterstützung","Kampagne (mehrere Formate)"] },
      { k:"feel", type:"multi", label:"Visuelle Richtung",
        opts:["Elegant & verfeinert","Mutig & wirkungsvoll","Minimal & clean","Warm & menschlich","Künstlerisch & ausdrucksstark","Korporativ & professionell"] },
      { k:"deadline", type:"choice", label:"Zeitplan",
        opts:["Dringend, innerhalb einer Woche","2–3 Wochen","Ein Monat oder mehr","Laufend / flexibel"] },
      { k:"brief", type:"text", label:"Beschreiben Sie Ihr Projekt",
        ph:"Wofür ist es, welche Botschaft soll es vermitteln, besondere Anforderungen…" },
    ]},
    fa:{ title:"طراحی گرافیک", q:[
      { k:"project", type:"choice", label:"نوع پروژه",
        opts:["پوستر / تراکت","گرافیک شبکه اجتماعی","مواد برند (کارت، سربرگ)","طرح‌بندی ادیتوریال","مواد رویداد","تبلیغات دیجیتال","چیز دیگری"] },
      { k:"scope", type:"choice", label:"محدوده پروژه",
        opts:["یک آیتم","مجموعه کوچک (۲–۵ قطعه)","پشتیبانی مستمر","کمپین (فرمت‌های متعدد)"] },
      { k:"feel", type:"multi", label:"جهت بصری",
        opts:["ظریف و شیک","جسور و تأثیرگذار","مینیمال و تمیز","گرم و انسانی","هنری و بیانگر","شرکتی و حرفه‌ای"] },
      { k:"deadline", type:"choice", label:"جدول زمانی",
        opts:["فوری, ظرف یک هفته","۲–۳ هفته","یک ماه یا بیشتر","مستمر / انعطاف‌پذیر"] },
      { k:"brief", type:"text", label:"پروژه را توصیف کنید",
        ph:"برای چه چیزی است، چه پیامی باید داشته باشد، الزامات خاص…" },
    ]},
  },
};

// Readable service order for step 1
const SERVICE_ORDER = ["paintings","commission","classes","kids","logo","branding","website","graphic"];

// ── WhatsApp message builder ──────────────────────────────────
const buildSmartMessage = (lang, serviceKey, answers, personal) => {
  const schema = SCHEMA[serviceKey];
  if (!schema) return "";
  const sd = schema[lang] || schema.en;
  const isFA = lang === "fa";
  const line  = "━━━━━━━━━━━━━━━━━━━━━━━━━━";

  const lbl = {
    en:{ inquiry:"NEW INQUIRY", client:"CLIENT", name:"Name", lang:"Language", time:"Best reach",
         brief:"PROJECT BRIEF", schedule:"SCHEDULE", timeline:"Timeline", budget:"Budget",
         notes:"ADDITIONAL NOTES", footer:"Complete brief · No follow-up questions needed",
         via:"via artemis-studio.de" },
    de:{ inquiry:"NEUE ANFRAGE", client:"KONTAKT", name:"Name", lang:"Sprache", time:"Erreichbarkeit",
         brief:"PROJEKTBESCHREIBUNG", schedule:"ZEITPLAN", timeline:"Zeitrahmen", budget:"Budget",
         notes:"ZUSÄTZLICHE ANMERKUNGEN", footer:"Vollständige Anfrage · Keine Rückfragen nötig",
         via:"via artemis-studio.de" },
    fa:{ inquiry:"استعلام جدید", client:"مشتری", name:"نام", lang:"زبان", time:"بهترین زمان تماس",
         brief:"خلاصه پروژه", schedule:"زمان‌بندی", timeline:"جدول زمانی", budget:"بودجه",
         notes:"یادداشت اضافی", footer:"خلاصه کامل · نیازی به سؤال بیشتر نیست",
         via:"از طریق artemis-studio.de" },
  }[lang] || lbl.en;

  const langNames = { en:"English", de:"Deutsch", fa:"فارسی" };

  let msg = `${line}\n`;
  msg += `${schema.icon}  ${sd.title.toUpperCase()} ${isFA ? "," : ","} ${lbl.inquiry}\n`;
  msg += `${lbl.via}\n${line}\n\n`;

  msg += `${lbl.client}\n`;
  msg += `${lbl.name}: ${personal.name || ","}\n`;
  msg += `${lbl.lang}: ${langNames[lang]}\n`;
  if (personal.time) msg += `${lbl.time}: ${personal.time}\n`;
  msg += `\n`;

  msg += `${lbl.brief}\n`;
  sd.q.forEach(q => {
    const val = answers[q.k];
    if (!val || (Array.isArray(val) && val.length === 0)) return;
    const display = Array.isArray(val) ? val.join(" · ") : val;
    msg += `· ${display}\n`;
  });
  msg += `\n`;

  msg += `${lbl.schedule}\n`;
  if (personal.timeline) msg += `${lbl.timeline}: ${personal.timeline}\n`;
  if (personal.budget)   msg += `${lbl.budget}: ${personal.budget}\n`;
  msg += `\n`;

  if (personal.notes && personal.notes.trim()) {
    msg += `${lbl.notes}\n"${personal.notes.trim()}"\n\n`;
  }

  msg += `${line}\n`;
  msg += `✅  ${lbl.footer}\n`;

  return msg;
};

// Budget & timeline options per language
const PERSONAL_OPTS = {
  budget: {
    en:["Not sure yet","Under €500","€500 – €1,000","€1,000 – €3,000","€3,000 – €5,000","€5,000+","Let's discuss"],
    de:["Noch nicht sicher","Unter 500 €","500 – 1.000 €","1.000 – 3.000 €","3.000 – 5.000 €","5.000 €+","Lass uns reden"],
    fa:["هنوز مطمئن نیستم","زیر ۵۰۰ یورو","۵۰۰–۱۰۰۰ یورو","۱۰۰۰–۳۰۰۰ یورو","۳۰۰۰–۵۰۰۰ یورو","بیش از ۵۰۰۰ یورو","بحث می‌کنیم"],
  },
  timeline: {
    en:["No rush, whenever suits","Within 2 weeks","Within a month","Within 2–3 months","Longer term"],
    de:["Kein Zeitdruck","Innerhalb von 2 Wochen","Innerhalb eines Monats","Innerhalb von 2–3 Monaten","Langfristig"],
    fa:["عجله‌ای نیست","ظرف ۲ هفته","ظرف یک ماه","ظرف ۲–۳ ماه","بلندمدت"],
  },
  time: {
    en:["Morning (9:00–12:00)","Afternoon (12:00–17:00)","Evening (17:00–20:00)","Weekends only","Anytime"],
    de:["Morgens (9–12 Uhr)","Nachmittags (12–17 Uhr)","Abends (17–20 Uhr)","Nur am Wochenende","Jederzeit"],
    fa:["صبح (۹–۱۲)","بعدازظهر (۱۲–۱۷)","عصر (۱۷–۲۰)","فقط آخر هفته","هر زمانی"],
  },
};

// ── Chip, defined at module level so React never unmounts it on re-render ────
// If defined inside SmartBookingWizard every keystroke creates a new function
// reference, React treats it as a new component type, and remounts the input.
const Chip = ({ label, selected, onClick, color = C.violet, isRTL = false }) => (
  <button onClick={onClick} style={{
    padding: "10px 18px", borderRadius: 3, cursor: "pointer",
    fontSize: 13, fontWeight: 500, transition: "all 0.18s",
    background: selected ? color : "transparent",
    border: `1px solid ${selected ? color : C.border}`,
    color: selected ? "#fff" : C.textDim,
    fontFamily: isRTL ? "'Tahoma','Segoe UI',sans-serif" : "'DM Sans',system-ui,sans-serif",
  }}>{label}</button>
);

// ── SmartBookingWizard ────────────────────────────────────────
const SmartBookingWizard = ({ t, lang, initialService = null }) => {
  const isRTL = t.isRTL;
  const [step,    setStep]    = useState(initialService ? 2 : 1);
  const [service, setService] = useState(initialService);
  const [answers, setAnswers] = useState({});
  const [personal,setPersonal]= useState({ name:"", budget:"", timeline:"", time:"", notes:"" });
  const [copied,  setCopied]  = useState(false);

  const schema    = service ? SCHEMA[service] : null;
  const sd        = schema ? (schema[lang] || schema.en) : null;
  const questions = sd ? sd.q : [];

  const setAnswer = (k, v) => setAnswers(prev => ({ ...prev, [k]: v }));
  const toggleMulti = (k, opt) => {
    setAnswers(prev => {
      const cur = prev[k] || [];
      return { ...prev, [k]: cur.includes(opt) ? cur.filter(x => x !== opt) : [...cur, opt] };
    });
  };
  const setP = (k, v) => setPersonal(prev => ({ ...prev, [k]: v }));

  const waMessage = service ? buildSmartMessage(lang, service, answers, personal) : "";

  const LABELS = {
    en:{ step1:"Choose your service", step2:"Tell us about your project",
         step3:"A little about you", step4:"Review & send",
         back:"← Back", next:"Continue →", send:"Send to Artemis via WhatsApp",
         or:"or", copy:"Copy brief", copied:"Copied!",
         name_ph:"Your name", select:"Select",
         budget_lbl:"Budget range", timeline_lbl:"Timeline", time_lbl:"Best time to reach you",
         notes_lbl:"Anything else Artemis should know?", notes_ph:"Additional context, questions, or ideas…",
         review_title:"This is what Artemis receives",
         review_sub:"A complete brief, she can respond directly with a proposal. No back-and-forth.",
         your_name:"Your name",
     },
    de:{ step1:"Leistung wählen", step2:"Erzählen Sie uns von Ihrem Projekt",
         step3:"Etwas über Sie", step4:"Überprüfen & senden",
         back:"← Zurück", next:"Weiter →", send:"An Artemis via WhatsApp senden",
         or:"oder", copy:"Brief kopieren", copied:"Kopiert!",
         name_ph:"Ihr Name", select:"Auswählen",
         budget_lbl:"Budgetrahmen", timeline_lbl:"Zeitrahmen", time_lbl:"Beste Erreichbarkeit",
         notes_lbl:"Was soll Artemis noch wissen?", notes_ph:"Zusätzlicher Kontext, Fragen oder Ideen…",
         review_title:"Das erhält Artemis",
         review_sub:"Ein vollständiger Brief, sie kann direkt mit einem Angebot antworten.",
         your_name:"Ihr Name",
     },
    fa:{ step1:"خدمت خود را انتخاب کنید", step2:"درباره پروژه‌تان بگویید",
         step3:"کمی درباره خودتان", step4:"بررسی و ارسال",
         back:"→ بازگشت", next:"← ادامه", send:"← ارسال به آرتمیس از طریق واتساپ",
         or:"یا", copy:"کپی خلاصه", copied:"کپی شد!",
         name_ph:"نام شما", select:"انتخاب",
         budget_lbl:"محدوده بودجه", timeline_lbl:"جدول زمانی", time_lbl:"بهترین زمان تماس",
         notes_lbl:"چیز دیگری که آرتمیس باید بداند؟", notes_ph:"متن اضافی، سؤال‌ها یا ایده‌ها…",
         review_title:"این همان چیزی است که آرتمیس دریافت می‌کند",
         review_sub:"یک خلاصه کامل, او می‌تواند مستقیماً با پیشنهاد پاسخ دهد.",
         your_name:"نام شما",
     },
  };
  const L = LABELS[lang] || LABELS.en;

  // (Chip defined at module level above)

  // ── Progress bar ──────────────────────────────────────────
  const renderProgress = () => {
    const steps = [L.step1, L.step2, L.step3, L.step4];
    return (
      <div style={{ display:"flex", gap:0, marginBottom:48, position:"relative",
        flexDirection: isRTL ? "row-reverse" : "row" }}>
        {steps.map((s, i) => {
          const num = i + 1;
          const done = step > num;
          const active = step === num;
          return (
            <div key={i} style={{ flex:1, display:"flex", flexDirection:"column", alignItems:"center", gap:8 }}>
              <div style={{
                width:32, height:32, borderRadius:"50%", display:"flex",
                alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700,
                background: done ? C.violet : active ? C.violet : C.inkMid,
                border: `2px solid ${done || active ? C.violet : C.border}`,
                color: done || active ? "#fff" : C.textDim,
                position:"relative", zIndex:2, transition:"all 0.3s",
              }}>{done ? "✓" : num}</div>
              <div style={{ fontSize:10, color: active ? C.cream : C.textDim,
                textAlign:"center", letterSpacing:"0.05em",
                textTransform:"uppercase", fontWeight: active ? 600 : 400,
                maxWidth:70, lineHeight:1.3 }}>{s}</div>
              {i < 3 && (
                <div style={{ position:"absolute", top:16, left:0, right:0,
                  height:2, background: done ? C.violet : C.border, zIndex:1,
                  width:"100%", transition:"background 0.3s" }} />
              )}
            </div>
          );
        })}
      </div>
    );
  };

  // ── STEP 1: Service Selection ─────────────────────────────
  const renderStep1 = () => (
    <div className="anim-fade-up">
      <h2 className="display-font" style={{ fontSize:"clamp(18px,2.5vw,30px)",
        fontWeight: isRTL ? 700 : 300, fontStyle: isRTL ? "normal" : "italic",
        color: C.cream, marginBottom:40, lineHeight:1.2 }}>{L.step1}</h2>
      <div style={{ display:"grid",
        gridTemplateColumns:"repeat(auto-fill, minmax(min(100%,220px),1fr))", gap:8 }}>
        {SERVICE_ORDER.map(key => {
          const s = SCHEMA[key];
          const sd2 = s[lang] || s.en;
          return (
            <button key={key} onClick={() => { setService(key); setAnswers({}); setStep(2); }}
              style={{ padding:"28px 24px", borderRadius:4, cursor:"pointer",
                background: service === key ? `${s.color}20` : C.inkLight,
                border:`1px solid ${service === key ? s.color : C.border}`,
                display:"flex", flexDirection:"column",
                alignItems: isRTL ? "flex-end" : "flex-start",
                gap:10, textAlign: isRTL ? "right" : "left",
                transition:"all 0.2s",
                fontFamily: isRTL ? "'Tahoma','Segoe UI',sans-serif" : "'DM Sans',system-ui,sans-serif",
              }}>
              <SvcIcon id={key} color={s.color} size={32} />
              <span style={{fontSize:14, fontWeight:600, color: service===key ? s.color : C.cream}}>{sd2.title}</span>
            </button>
          );
        })}
      </div>
    </div>
  );

  // ── STEP 2: Project Brief ─────────────────────────────────
  const renderStep2 = () => (
    <div className="anim-fade-up">
      <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:32,
        flexDirection: isRTL ? "row-reverse" : "row" }}>
        <SvcIcon id={service} color={schema?.color} size={36} />
        <h2 className="display-font" style={{ fontSize:"clamp(15px,2vw,24px)",
          fontWeight: isRTL ? 700 : 300, fontStyle: isRTL ? "normal" : "italic",
          color: C.cream, lineHeight:1.2 }}>{L.step2}</h2>
      </div>
      <div style={{ display:"flex", flexDirection:"column", gap:36 }}>
        {questions.map(q => (
          <div key={q.k}>
            <div style={{ fontSize:13, color: C.cream, fontWeight:600,
              marginBottom:14, letterSpacing:"0.03em" }}>{q.label}</div>
            {q.type === "choice" && (
              <div style={{ display:"flex", flexWrap:"wrap", gap:8,
                flexDirection: isRTL ? "row-reverse" : "row" }}>
                {q.opts.map(opt => (
                  <Chip key={opt} label={opt} color={schema.color} isRTL={isRTL}
                    selected={answers[q.k] === opt}
                    onClick={() => setAnswer(q.k, answers[q.k] === opt ? "" : opt)} />
                ))}
              </div>
            )}
            {q.type === "multi" && (
              <div style={{ display:"flex", flexWrap:"wrap", gap:8,
                flexDirection: isRTL ? "row-reverse" : "row" }}>
                {q.opts.map(opt => (
                  <Chip key={opt} label={opt} color={schema.color} isRTL={isRTL}
                    selected={(answers[q.k]||[]).includes(opt)}
                    onClick={() => toggleMulti(q.k, opt)} />
                ))}
              </div>
            )}
            {q.type === "text" && (
              <textarea value={answers[q.k] || ""} onChange={e => setAnswer(q.k, e.target.value)}
                placeholder={q.ph} rows={3}
                style={{ width:"100%", padding:"14px 16px", borderRadius:4,
                  background: C.inkLight, border:`1px solid ${C.border}`, color: C.text,
                  fontSize:14, resize:"vertical", outline:"none", boxSizing:"border-box",
                  fontFamily: isRTL ? "'Tahoma','Segoe UI',sans-serif" : "'DM Sans',system-ui,sans-serif",
                  direction: isRTL ? "rtl" : "ltr",
                }}
                onFocus={e => e.target.style.borderColor = schema.color}
                onBlur={e  => e.target.style.borderColor = C.border} />
            )}
          </div>
        ))}
      </div>
    </div>
  );

  // ── STEP 3: Personal Details ──────────────────────────────
  const renderStep3 = () => {
    const inputS = {
      width:"100%", padding:"13px 16px", borderRadius:4, boxSizing:"border-box",
      background: C.inkLight, border:`1px solid ${C.border}`, color: C.text,
      fontSize:14, outline:"none", direction: isRTL ? "rtl" : "ltr",
      fontFamily: isRTL ? "'Tahoma','Segoe UI',sans-serif" : "'DM Sans',system-ui,sans-serif",
    };
    const focusC = schema?.color || C.violet;
    const field = (lbl, key, ph) => (
      <div style={{ marginBottom:24 }}>
        <div style={{ fontSize:11, color: C.textDim, letterSpacing:"0.1em",
          textTransform:"uppercase", fontWeight:600, marginBottom:10 }}>{lbl}</div>
        <input style={inputS} value={personal[key]} placeholder={ph}
          onChange={e => setP(key, e.target.value)}
          onFocus={e => e.target.style.borderColor = focusC}
          onBlur={e  => e.target.style.borderColor = C.border} />
      </div>
    );
    const chips = (lbl, key, opts) => (
      <div style={{ marginBottom:28 }}>
        <div style={{ fontSize:11, color: C.textDim, letterSpacing:"0.1em",
          textTransform:"uppercase", fontWeight:600, marginBottom:12 }}>{lbl}</div>
        <div style={{ display:"flex", flexWrap:"wrap", gap:8,
          flexDirection: isRTL ? "row-reverse" : "row" }}>
          {opts.map(o => (
            <Chip key={o} label={o} color={focusC} isRTL={isRTL}
              selected={personal[key] === o}
              onClick={() => setP(key, personal[key] === o ? "" : o)} />
          ))}
        </div>
      </div>
    );
    return (
      <div className="anim-fade-up">
        <h2 className="display-font" style={{ fontSize:"clamp(15px,2vw,24px)",
          fontWeight: isRTL ? 700 : 300, fontStyle: isRTL ? "normal" : "italic",
          color: C.cream, marginBottom:36, lineHeight:1.2 }}>{L.step3}</h2>
        {field(L.your_name, "name", L.name_ph)}
        {chips(L.budget_lbl,   "budget",   PERSONAL_OPTS.budget[lang]   || PERSONAL_OPTS.budget.en)}
        {chips(L.timeline_lbl, "timeline", PERSONAL_OPTS.timeline[lang] || PERSONAL_OPTS.timeline.en)}
        {chips(L.time_lbl,     "time",     PERSONAL_OPTS.time[lang]     || PERSONAL_OPTS.time.en)}
        <div style={{ marginBottom:0 }}>
          <div style={{ fontSize:11, color: C.textDim, letterSpacing:"0.1em",
            textTransform:"uppercase", fontWeight:600, marginBottom:10 }}>{L.notes_lbl}</div>
          <textarea rows={4} value={personal.notes}
            onChange={e => setP("notes", e.target.value)}
            placeholder={L.notes_ph}
            style={{ ...inputS, resize:"vertical" }}
            onFocus={e => e.target.style.borderColor = focusC}
            onBlur={e  => e.target.style.borderColor = C.border} />
        </div>
      </div>
    );
  };

  // ── STEP 4: Review & Send ─────────────────────────────────
  const renderStep4 = () => (
    <div className="anim-fade-up">
      <h2 className="display-font" style={{ fontSize:"clamp(15px,2vw,24px)",
        fontWeight: isRTL ? 700 : 300, fontStyle: isRTL ? "normal" : "italic",
        color: C.cream, marginBottom:8 }}>{L.review_title}</h2>
      <p style={{ fontSize:14, color: C.textDim, marginBottom:32, lineHeight:1.7 }}>{L.review_sub}</p>

      {/* Message preview */}
      <div style={{ background:"#050510", border:`1px solid ${C.border}`, borderRadius:4,
        padding:"28px 24px", marginBottom:28, overflowX:"auto" }}>
        <pre style={{ margin:0, whiteSpace:"pre-wrap", wordBreak:"break-word",
          fontSize:12, lineHeight:1.8, color: C.text,
          fontFamily:"'Courier New', Courier, monospace",
          direction:"ltr", textAlign:"left" }}>
          {waMessage}
        </pre>
      </div>

      {/* Send button */}
      <a href={wa(waMessage)} target="_blank" rel="noopener noreferrer"
        className="btn-wa" style={{ width:"100%", justifyContent:"center",
          fontSize:16, padding:"18px 28px", marginBottom:16, display:"flex" }}>
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" style={{flexShrink:0}}>
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/>
          <path d="M11.999 2C6.477 2 2 6.477 2 12c0 1.89.524 3.657 1.436 5.17L2 22l4.897-1.41A9.953 9.953 0 0 0 12 22c5.523 0 10-4.477 10-10S17.523 2 11.999 2zm.001 18.167a8.15 8.15 0 0 1-4.163-1.14l-.298-.178-3.09.888.929-3.01-.195-.31A8.164 8.164 0 1 1 12 20.167z"/>
        </svg>
        {L.send}
      </a>

      {/* Copy button */}
      <button onClick={() => {
          navigator.clipboard?.writeText(waMessage).then(() => {
            setCopied(true); setTimeout(() => setCopied(false), 2000);
          });
        }}
        className="btn-ghost" style={{ width:"100%", justifyContent:"center", fontSize:14 }}>
        {copied ? `✓ ${L.copied}` : L.copy}
      </button>
    </div>
  );

  // ── Nav buttons ───────────────────────────────────────────
  const renderNavBtns = () => (
    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center",
      marginTop:40, paddingTop:32, borderTop:`1px solid ${C.border}`,
      flexDirection: isRTL ? "row-reverse" : "row" }}>
      {step > 1
        ? <button className="btn-ghost" style={{fontSize:13}} onClick={() => setStep(s => s - 1)}>{L.back}</button>
        : <div />}
      {step < 4 && step > 1 && (
        <button className="btn-primary" onClick={() => setStep(s => s + 1)}>
          {L.next}
        </button>
      )}
      {step === 1 && <div />}
    </div>
  );

  return (
    <div style={{ maxWidth:720, margin:"0 auto", direction: isRTL ? "rtl" : "ltr" }}>
      {renderProgress()}
      {step === 1 && renderStep1()}
      {step === 2 && sd && renderStep2()}
      {step === 3 && renderStep3()}
      {step === 4 && renderStep4()}
      {renderNavBtns()}
    </div>
  );
};

// ── ContactPage (now wraps SmartBookingWizard) ────────────────
const ContactPage = ({ t, navigate, lang, bookingService }) => {
  const isRTL = t.isRTL;
  const info = {
    en:{ label:"Let's Connect", title:"Start with a brief.", sub:"Answer a few questions and Artemis receives a complete project brief, she can respond with a direct proposal. No generic messages. No back-and-forth.", phone:"Response usually within 24 h", address:"Düsseldorf, Germany" },
    de:{ label:"Kontakt aufnehmen", title:"Fangen Sie mit einem Brief an.", sub:"Beantworten Sie ein paar Fragen und Artemis erhält eine vollständige Projektbeschreibung, sie kann direkt mit einem Angebot antworten.", phone:"Antwort in der Regel innerhalb von 24 h", address:"Düsseldorf, Deutschland" },
    fa:{ label:"ارتباط با ما", title:"با یک خلاصه شروع کنید.", sub:"چند سؤال پاسخ دهید و آرتمیس یک خلاصه کامل پروژه دریافت می‌کند, او می‌تواند مستقیماً با پیشنهاد پاسخ دهد.", phone:"معمولاً ظرف ۲۴ ساعت پاسخ می‌دهد", address:"دوسلدورف، آلمان" },
  }[lang] || info?.en;

  return (
    <PageWrapper>
      <Blob style={{ top:0, right:-100, background: C.violet }} />
      <Blob style={{ bottom:100, left:-100, background: C.magenta, animationDelay:"-5s" }} />
      <Section style={{ paddingTop:100 }}>
        {/* Page header */}
        <div style={{ marginBottom:64, direction: isRTL ? "rtl" : "ltr" }}>
          <div className="section-label">{info.label}</div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(auto-fit, minmax(min(100%,300px),1fr))",
            gap:40, alignItems:"end" }}>
            <h1 className="display-font anim-fade-up" style={{
              fontSize:"clamp(22px,3.5vw,44px)", fontWeight: isRTL ? 700 : 300,
              fontStyle: isRTL ? "normal" : "italic", color: C.cream, lineHeight:1.1 }}>
              {info.title}
            </h1>
            <div>
              <p style={{ fontSize:15, color: C.textDim, lineHeight:1.85, marginBottom:20 }}>{info.sub}</p>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                <div style={{ display:"flex", gap:10, fontSize:13, color: C.textDim,
                  flexDirection: isRTL ? "row-reverse" : "row" }}>
                  <span style={{color: C.violet}}>📱</span>+49 157 7201 5619
                </div>
                <div style={{ display:"flex", gap:10, fontSize:13, color: C.textDim,
                  flexDirection: isRTL ? "row-reverse" : "row" }}>
                  <span style={{color: C.violet}}>📍</span>{info.address}
                </div>
                <div style={{ display:"flex", gap:10, fontSize:13, color: C.textDim,
                  flexDirection: isRTL ? "row-reverse" : "row" }}>
                  <span style={{color: C.violet}}>⏱</span>{info.phone}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* The wizard */}
        <div style={{ background: C.inkLight, border:`1px solid ${C.border}`,
          borderRadius:4, padding:"clamp(24px,5vw,52px)" }}>
          <SmartBookingWizard key={bookingService || 'general'} t={t} lang={lang} initialService={bookingService} />
        </div>
      </Section>
    </PageWrapper>
  );
};

// ── §17  FOOTER ──────────────────────────────────────────────
const Footer = ({ t, navigate, lang }) => {
  const isRTL = t.isRTL;
  const cols = [
    {
      title: lang === "fa" ? "صفحات" : lang === "de" ? "Seiten" : "Pages",
      links: [
        { key:"biography", label: t.nav.biography },
        { key:"services",  label: t.nav.services },
        { key:"portfolio", label: t.nav.portfolio },
        { key:"artworks",  label: t.nav.artworks },
      ]
    },
    {
      title: lang === "fa" ? "خدمات" : lang === "de" ? "Leistungen" : "Services",
      links: [
        { key:"service:paintings",  label: lang === "fa" ? "نقاشی" : lang === "de" ? "Malerei" : "Painting" },
        { key:"service:logo",       label: lang === "fa" ? "طراحی لوگو" : lang === "de" ? "Logo-Design" : "Logo Design" },
        { key:"service:branding",   label: lang === "fa" ? "برندینگ" : lang === "de" ? "Branding" : "Branding" },
        { key:"service:website",    label: lang === "fa" ? "وب‌سایت" : lang === "de" ? "Webdesign" : "Web Design" },
      ]
    },
    {
      title: lang === "fa" ? "دیگر" : lang === "de" ? "Weiteres" : "More",
      links: [
        { key:"classes", label: t.nav.classes },
        { key:"cafe",    label: t.nav.cafe },
        { key:"contact", label: t.nav.contact },
      ]
    }
  ];

  return (
    <footer style={{
      background: "#050510", borderTop: `1px solid ${C.border}`,
      padding: "64px 40px 40px", direction: isRTL ? "rtl" : "ltr",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 200px), 1fr))", gap: "40px 60px", marginBottom: 64 }}>
          {/* Brand col */}
          <div>
            <div className="display-font" style={{
              fontSize: isRTL ? 24 : 32, fontWeight: isRTL ? 700 : 300,
              fontStyle: isRTL ? "normal" : "italic",
              color: C.cream, marginBottom: 20,
              fontFamily: isRTL ? F.fa : F.display,
            }}>
              {isRTL ? "آرتمیس" : "Artemis"}
            </div>
            <p style={{ fontSize: 14, color: C.textDim, lineHeight: 1.8, maxWidth: 280, marginBottom: 28 }}>
              {lang === "fa" ? "هنرمند · طراح · مدرس · بنیان‌گذار کافه آرتیست، دوسلدورف"
                : lang === "de" ? "Künstlerin · Designerin · Lehrerin · Gründerin Cafe Artist, Düsseldorf"
                : "Artist · Designer · Educator · Founder of Cafe Artist, Düsseldorf"}
            </p>
            <WaBtn msg={WA_MSGS[lang].consult}
              label={lang === "fa" ? "ارتباط" : lang === "de" ? "Kontakt" : "Get in touch"}
              style={{ fontSize: 13, padding: "10px 20px" }} />
          </div>

          {/* Nav cols */}
          {cols.map((col, i) => (
            <div key={i}>
              <div style={{ fontSize: 11, color: C.violet, letterSpacing: "0.12em",
                textTransform: "uppercase", fontWeight: 700, marginBottom: 20 }}>
                {col.title}
              </div>
              <ul style={{ listStyle: "none", display: "flex", flexDirection: "column", gap: 12 }}>
                {col.links.map(lk => (
                  <li key={lk.key}>
                    <button
                      onClick={() => lk.key === "cafe" ? window.open(CAFE_URL, "_blank") : navigate(lk.key)}
                      style={{ background: "none", border: "none", cursor: "pointer",
                        fontSize: 14, color: C.textDim, transition: "color 0.2s",
                        fontFamily: isRTL ? F.fa : F.body,
                        padding: 0, textAlign: isRTL ? "right" : "left",
                        display: "inline-flex", alignItems: "center", gap: 5 }}
                      onMouseEnter={e => e.currentTarget.style.color = C.cream}
                      onMouseLeave={e => e.currentTarget.style.color = C.textDim}>
                      {lk.label}
                      {lk.key === "cafe" && (
                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none"
                          stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"
                          style={{ opacity: 0.5 }}>
                          <path d="M1 9L9 1M9 1H4M9 1V6"/>
                        </svg>
                      )}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: `1px solid ${C.border}`, paddingTop: 32 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
            flexWrap: "wrap", gap: 12, marginBottom: 14,
            flexDirection: isRTL ? "row-reverse" : "row" }}>
            <div style={{ fontSize: 13, color: C.textDim }}>
              {lang === "fa" ? "© ۲۰۲۶ آرتمیس. تمام حقوق محفوظ است."
                : lang === "de" ? "© 2026 Artemis. Alle Rechte vorbehalten."
                : "© 2026 Artemis. All rights reserved."}
            </div>
            <div style={{ fontSize: 13, color: C.textDim }}>Düsseldorf, Germany</div>
          </div>
          {/* Design & Development credit */}
          <div style={{ textAlign: "center", paddingTop: 12,
            borderTop: `1px solid rgba(255,255,255,0.04)` }}>
            <span style={{ fontSize: 12, color: C.textDim, opacity: 0.55, letterSpacing: "0.04em" }}>
              {lang === "fa"
                ? <>طراحی و توسعه توسط <a href="https://parnil.co" target="_blank" rel="noopener noreferrer" style={{ color: C.violet, textDecoration: "none", fontWeight: 600 }}>Parnil.co</a></>
                : lang === "de"
                ? <>Design und Entwicklung von <a href="https://parnil.co" target="_blank" rel="noopener noreferrer" style={{ color: C.violet, textDecoration: "none", fontWeight: 600 }}>Parnil.co</a></>
                : <>Design and Developed by <a href="https://parnil.co" target="_blank" rel="noopener noreferrer" style={{ color: C.violet, textDecoration: "none", fontWeight: 600 }}>Parnil.co</a></>
              }
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

// ── §18  APP ROUTER ──────────────────────────────────────────
export default function ArtemisApp({ artworks = null, projects = null }) {
  // Sanity data arrives as props from the server component (app/page.jsx).
  // If Sanity is not configured or returns nothing, fall back to the
  // embedded sample data so the site always renders.
  const artworksData = (artworks && artworks.length) ? artworks : sanityLikeArtworks;
  const projectsData = (projects && projects.length) ? projects : sanityLikePortfolioProjects;

  const [lang,           setLang]          = useState("en");
  const [page,           setPage]          = useState("home");
  const [serviceId,      setServiceId]     = useState(null);
  const [bookingService, setBookingService] = useState(null); // pre-fills SmartBookingWizard

  const t = TR[lang];

  const navigate = (target) => {
    if (target.startsWith("service:")) {
      // View service detail page
      setServiceId(target.replace("service:", ""));
      setPage("service-detail");
      setBookingService(null);
    } else if (target.startsWith("book:")) {
      // Jump directly into SmartBookingWizard with service pre-selected
      setBookingService(target.replace("book:", ""));
      setPage("contact");
      setServiceId(null);
    } else {
      setPage(target);
      setServiceId(null);
      if (target !== "contact") setBookingService(null);
    }
  };

  const sharedProps = { t, navigate, lang, bookingService, artworks: artworksData, projects: projectsData };

  // Scroll to top AFTER the new page renders (not before)
  // Targets all three scroll containers for iOS Safari compatibility
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, [page, serviceId, bookingService]);

  useEffect(() => {
    document.documentElement.dir = t.dir;
    document.documentElement.lang = lang;
  }, [lang, t.dir]);

  const renderPage = () => {
    switch (page) {
      case "home":          return <HomePage {...sharedProps} />;
      case "biography":     return <BiographyPage {...sharedProps} />;
      case "services":      return <ServicesPage {...sharedProps} />;
      case "service-detail":return <ServiceDetailPage {...sharedProps} serviceId={serviceId} />;
      case "portfolio":     return <PortfolioPage {...sharedProps} />;
      case "artworks":      return <ArtworksPage {...sharedProps} />;
      case "classes":       return <ClassesPage {...sharedProps} />;
      case "cafe":          return <CafePage {...sharedProps} />;
      case "contact":       return <ContactPage {...sharedProps} bookingService={bookingService} />;
      // Shortcut aliases from home world cards
      case "paintings":     return <ServiceDetailPage {...sharedProps} serviceId="paintings" />;
      case "commission":    return <ServiceDetailPage {...sharedProps} serviceId="commission" />;
      case "logo":          return <ServiceDetailPage {...sharedProps} serviceId="logo" />;
      case "branding":      return <ServiceDetailPage {...sharedProps} serviceId="branding" />;
      case "website":       return <ServiceDetailPage {...sharedProps} serviceId="website" />;
      case "graphic":       return <ServiceDetailPage {...sharedProps} serviceId="graphic" />;
      default:              return <HomePage {...sharedProps} />;
    }
  };

  return (
    <div style={{
      background: C.ink, minHeight: "100vh",
      fontFamily: t.font ? t.font.body : F.body,
      color: C.text, direction: t.dir,
      overflowX: "hidden", maxWidth: "100vw",
    }}>
      <GlobalStyles lang={lang} />
      <Nav currentPage={page} lang={lang} setLang={setLang} {...sharedProps} />
      <main key={`${page}-${serviceId || ""}-${lang}`} className="page-enter">
        {renderPage()}
      </main>
      <Footer {...sharedProps} />
    </div>
  );
}
