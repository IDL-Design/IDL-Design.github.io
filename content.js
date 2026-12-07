/* ============================================================================
   CONTENUTI DEL SITO — QUESTO È L'UNICO FILE DA MODIFICARE
   ----------------------------------------------------------------------------
   Cambia i testi fra virgolette "...". Non togliere le virgolette né le virgole.
   Le tavole dei progetti sono già collegate in automatico (assets/projects/).
   Dopo ogni modifica, ricarica la pagina nel browser (F5).
   ============================================================================ */

window.SITE = {

  /* ---- Intestazione e contatti ------------------------------------------ */
  name:      "Ilaria De Luca",
  role:      "Graphic & Video Designer",
  tagline:   "Brand identity · Editoria · UI/UX · Packaging · Motion",
  kicker:    "Portfolio",                // etichetta piccola in alto
  year:      "2026",

  email:     "ilaria.de.luca@outlook.com",
  phone:     "",                        // tolto prima della pubblicazione online
  phoneHref: "",                        // numero senza spazi, per il tasto "chiama"
  location:  "Udine, Italia",

  // Modulo "Scrivimi una mail": chiave (access key) di web3forms.com, arrivata via email
  // a Ilaria. Lascia "" per usare FormSubmit (che va attivato dal link nella sua email).
  formKey:   "119efda4-d453-47eb-83ae-e012767e7d16",

  // Link al CV in PDF. Copia il PDF in assets/cv/ e scrivi qui il nome, es:
  // "assets/cv/CV_Ilaria_De_Luca_B_Poster.pdf". Lascia "" per nascondere il tasto.
  cvFile:    "",

  // Link social. Lascia "" quelli che non usi: spariscono da soli.
  social: [
    { label: "Behance",   url: "" },
    { label: "Instagram", url: "" },
    { label: "LinkedIn",  url: "" },
    { label: "Dribbble",  url: "" }
  ],

  /* ---- Frase grande sotto l'hero (una riga d'effetto) ------------------- */
  intro: "Progetto identità visive, editoria e interfacce — dal primo brief al file finale.",

  /* ---- Striscia scorrevole (parole chiave) ------------------------------ */
  marquee: [
    "Brand identity", "Editoria", "UI/UX design", "Packaging", "Web design",
    "Motion & video", "3D", "Illustrazione", "Fotografia"
  ],

  /* ---- Sezione "About" -------------------------------------------------- */
  about: {
    // Foto ritratto (dal CV). Per cambiarla metti il file in assets/img/ e scrivi qui il percorso.
    photo: "assets/img/ilaria.webp",
    heading: "Chi sono",
    body: [
      "Sono una graphic & video designer di Udine. In agenzia lavoro su clienti della grande distribuzione (GDO): campagne pubblicitarie digitali e stampa, contenuti per i piani editoriali, grafiche per siti, video e presentazioni, sempre nel rispetto delle linee guida del brand.",
      "Ho una formazione in UX/UI e sviluppo front-end (HTML, CSS, JavaScript) e in animazione e rendering 3D, così mi muovo tra statico, movimento e web nello stesso progetto. Dal 2025 seguo anche progetti freelance, dal primo brief alla consegna."
    ]
  },

  /* ---- Cosa faccio (schede competenze) ---------------------------------- */
  capabilities: [
    { title: "Brand identity",  desc: "Naming, marchi, logotipi e immagine coordinata: dall'idea al sistema visivo." },
    { title: "Editoria",        desc: "Cataloghi, riviste, pubblicazioni, CD e booklet." },
    { title: "UI/UX design",    desc: "Siti web e app: struttura, griglia, interfacce desktop e mobile." },
    { title: "Packaging",       desc: "Packaging primario, involucri, fascette ed etichette." },
    { title: "Motion & video",  desc: "Contenuti animati e video promozionali." },
    { title: "3D",              desc: "Modellazione, texturing, lighting, rendering e animazione di scene." }
  ],

  /* ---- Fatti rapidi (striscia piccola) ---------------------------------- */
  facts: [
    { k: "Base",        v: "Udine, Italia" },
    { k: "Discipline",  v: "Brand · Editoria · UI/UX · Packaging" },
    { k: "Strumenti",   v: "Figma · Adobe · Blender" },
    { k: "Lingue",      v: "IT · EN · DE" }
  ],

  /* ---- PROGETTI --------------------------------------------------------- */
  /* Ordine delle categorie nei filtri */
  sections: ["Progettazione grafica", "UI/UX design", "Editoria", "Packaging"],

  /* Ogni progetto:
       slug         nome breve senza spazi (deve corrispondere alla cartella in assets/projects/)
       section      una delle categorie qui sopra
       context      "Tesi di laurea" oppure "Progetto accademico"
       supervisor   docenti che hanno seguito il progetto
       tagline      una riga che riassume il progetto
       description  il testo del progetto (dal portfolio)
       deliverables cosa è stato prodotto
       cover        { plate: numero della tavola da usare come copertina, position: inquadratura }
                    oppure { src: immagine dedicata (senza -1000/-2000.webp), w, h, position }
       accent       colore guida del progetto
       featured     true = card grande in evidenza (uno solo)
       module       esperienza interattiva su misura: assets/js/modules/<module>.js
     L'ordine qui sotto è l'ordine in cui compaiono nel sito. */
  projects: [
    {
      slug: "kyklos",
      title: "Kyklos",
      section: "Progettazione grafica",
      context: "Tesi di laurea",
      supervisor: "Artemio Croatto, Cristian Malisan, Giorgio Cedolin",
      tagline: "Restyling dell'identità visiva di un brand di abbigliamento in fibre naturali, dal marchio al sito web.",
      description: "Il progetto di tesi di laurea ha per obiettivo il restyling dell'identità visiva e comunicativa di un'azienda operante nel settore dell'abbigliamento in fibre naturali; il core business aziendale è il concetto di trasformazione di materiali di scarto in otto diverse fibre tessili che si evolvono acquisendo una seconda vita. Per comunicare ciò il marchio creato trasmette l'idea di movimento e circolarità, rappresentando un continuum. Coerentemente il logo utilizza un font che rimanda all'idea di morbidezza, eleganza e modernità.",
      deliverables: ["Logo e marchio", "Coordinato d'ufficio", "Poster", "Icone fibre", "Brochure", "Mini catalogo", "Label", "Sito web desktop", "Sito web mobile"],
      cover: { src: "assets/projects/kyklos/cover", w: 1972, h: 708, position: "50% 50%", caption: "Brochure" },
      accent: "#7A1F18",
      featured: true,
      module: "kyklos"
    },
    {
      slug: "craf",
      title: "CRAF",
      section: "Progettazione grafica",
      context: "Progetto accademico",
      supervisor: "Artemio Croatto, Damiano Fraccaro",
      tagline: "Rilancio dell'identità del Centro di Ricerca e Archiviazione della Fotografia di Spilimbergo.",
      description: "Il progetto nasce dalla volontà di rilanciare a livello visuale e comunicativo il Centro di Ricerca e Archiviazione della Fotografia di Spilimbergo, un importante ente culturale presente sul territorio friulano da anni. Si è voluto riprendere il concetto di archiviazione proprio dell'ente e trasporlo a livello visivo, evocando l'idea di scansione e catalogazione ma anche di inquadratura fotografica.",
      deliverables: ["Logo", "Coordinato d'ufficio", "Brochure generale", "Brochure mostra", "Poster", "Sito web"],
      cover: { plate: 5, position: "50% 40%" },
      accent: "#D84C58",
      module: "craf"
    },
    {
      slug: "hotel-la-pergola",
      title: "Hotel La Pergola",
      section: "UI/UX design",
      context: "Progetto accademico",
      supervisor: "Elisa Furlan",
      tagline: "Restyling del sito web di un hotel: informazioni più chiare e grafica coerente, su desktop e mobile.",
      description: "Il progetto di restyling del sito web dell'Hotel La Pergola, una struttura a 3 e 4 stelle e comprensiva di appartamenti, mira a migliorare l'identità visiva risolvendo punti critici come l'organizzazione poco chiara delle informazioni e la variazione inconsistente della grafica. Il nuovo design mantiene la palette colori, puntando a un aspetto semplice, pulito e raffinato, in linea con l'hotel. Utilizzando una combinazione di caratteri serif e sans serif, si conferisce eleganza e leggibilità al testo.",
      deliverables: ["Griglia", "Palette colori", "Tipografia", "Sito web desktop", "Sito web mobile"],
      cover: { plate: 6, position: "50% 50%" },
      accent: "#BD9D6E",
      module: "hotel-la-pergola"
    },
    {
      slug: "oho",
      title: "OHO",
      section: "Packaging",
      context: "Progetto accademico",
      supervisor: "Cristian Malisan",
      tagline: "Due linee di packaging per uova in agar agar, dal naming all'identità visiva.",
      description: "La necessità di creare un packaging per uova ecologico ed innovativo ha portato alla creazione di \"OHO\" e \"OHO No Pack\", due linee di packaging create a partire dall'agar agar; questa economica e versatile gelatina naturale ha molteplici virtù tra le quali è stata molto sfruttata la capacità di passaggio dallo stato solido allo stato liquido e viceversa. Il passaggio successivo è stato quello di creare un naming che riprendesse la composizione chimica di agar e acqua per poi sviluppare tutta l'identità visuale.",
      deliverables: ["Marchio e logo", "Packaging primario", "Involucro per formati", "Involucro e fascetta", "Packaging con label"],
      cover: { plate: 4, position: "50% 50%" },
      accent: "#F5A121",
      module: "oho"
    },
    {
      slug: "cifra-x",
      title: "Cifra X",
      section: "Editoria",
      context: "Progetto accademico",
      supervisor: "Francesco Messina",
      tagline: "Una pubblicazione per il modello digitale di Cifra 3, l'orologio di Gino Valle per Solari.",
      description: "Questa pubblicazione nasce allo scopo di presentare il nuovo modello in formato digitale di Cifra 3, il famoso orologio a palette ideato dall'architetto Gino Valle e prodotto dall'azienda Solari. All'interno del progetto viene ripercorsa la storia di Cifra 3; le diverse sezioni sono introdotte da citazioni di Valle e della Solari che contribuiscono a creare un immaginario coerente con il prodotto di design oggetto della pubblicazione.",
      deliverables: ["Copertina", "Impaginato interno"],
      cover: { src: "assets/projects/cifra-x/cover", w: 962, h: 649, position: "50% 50%", caption: "Interno" },
      accent: "#CC061D",
      module: "cifra-x"
    },
    {
      slug: "sounds2go",
      title: "Sounds2Go",
      section: "UI/UX design",
      context: "Progetto accademico",
      supervisor: "Nicole Querini",
      tagline: "Un'app per scoprire concerti ed eventi dal vivo e prenotare i biglietti.",
      description: "Il progetto sviluppa un'app dedicata a concerti ed eventi, caratterizzata da un design fresco e immediato. L'interfaccia punta a essere semplice e intuitiva: offre agli utenti un accesso immediato alle informazioni sugli eventi, facilitando la ricerca e la prenotazione dei biglietti. Grazie al suo stile giovane e dinamico, l'app è stata creata per essere uno strumento utile per gli amanti della musica e degli eventi dal vivo, offrendo un'esperienza coinvolgente e immediata.",
      deliverables: ["UI app mobile"],
      cover: { plate: 2, position: "50% 50%" },
      accent: "#2B68D0",
      module: "sounds2go"
    },
    {
      slug: "round",
      title: "Round",
      section: "Progettazione grafica",
      context: "Progetto accademico",
      supervisor: "Artemio Croatto, Damiano Fraccaro",
      tagline: "Naming e identità per l'appendiabiti di Charles e Ray Eames.",
      description: "Il progetto parte dalla scelta di un oggetto di design al quale assegnare un naming coerente ed evocativo dell'oggetto stesso. Le forme dell'appendiabiti di Charles e Ray Eames giustificano perciò il nome \"Round\", derivante dall'inglese \"arrotondato\", \"tondeggiante\"; l'elemento sferico colorato che si ripete ispira l'aspetto semantico e fonetico del naming, richiamando l'idea di apertura e \"curvatura\". A livello visivo ci si è concentrati sulla \"O\" che rimanda direttamente alla forma sferica.",
      deliverables: ["Naming e logo", "Immagine coordinata", "Coordinati"],
      cover: { plate: 3, position: "50% 50%" },
      accent: "#F4C700",
      module: "round"
    },
    {
      slug: "station-to-station",
      title: "Station to Station",
      section: "Editoria",
      context: "Progetto accademico",
      supervisor: "Roberto Duse",
      tagline: "CD e booklet in omaggio all'album di David Bowie.",
      description: "Questo coordinato editoriale vuole omaggiare il famoso album di David Bowie, nato in un momento di crisi esistenziale dell'artista che faceva uso smodato di droghe e alcol; i riferimenti dell'album sono riconducibili alla via Crucis, intesa come un percorso che arriva alla crocifissione e quindi alla morte. Questa inquietudine viene quindi ripresa attraverso un'idea di movimento e scompostezza a livello grafico: il titolo evidenzia ciò attraverso un dinamico gioco di sovrapposizioni e trasparenze.",
      deliverables: ["CD", "Booklet"],
      cover: { plate: 1, position: "50% 50%" },
      accent: "#E9E9EC",
      module: "station-to-station"
    },
    {
      slug: "zodiak",
      title: "Zodiak",
      section: "UI/UX design",
      context: "Progetto accademico",
      supervisor: "Nicole Querini",
      tagline: "Un'app mobile per l'oroscopo, nei toni viola del cielo notturno.",
      description: "Il progetto sviluppa un'app mobile sull'oroscopo chiamata Zodiak, offrendo un accesso rapido alle previsioni astrologiche. Il nome stesso suggerisce un'esperienza celeste e facile da comprendere. La scelta dei colori si concentra sui toni viola, evocativi del mistero dell'universo e del fascino dell'influenza planetaria sulle nostre vite. Lo scopo dell'app è portare la magia dell'astrologia direttamente nelle mani degli utenti, rendendo l'esperienza dell'oroscopo più accessibile e coinvolgente.",
      deliverables: ["Moodboard", "UI app mobile"],
      cover: { plate: 2, position: "50% 50%" },
      accent: "#7A3FA8",
      module: "zodiak"
    },
    {
      slug: "kristalia",
      title: "Kristalia",
      section: "Editoria",
      context: "Progetto accademico",
      supervisor: "Roberto Duse",
      tagline: "Un catalogo prodotti costruito su solidità e leggerezza.",
      description: "Questo catalogo è stato progettato a partire dall'idea di solidità e leggerezza che i prodotti di questa azienda trasmettono. Il progetto presenta prodotti diversi con le relative caratteristiche tecniche e una breve descrizione. Per mantenere ariosità e respiro, si è lasciato spazio al bianco in modo tale che lo stesso entri in equilibrio con le immagini ed i testi. Riprendendo il concetto di leggerezza ed impilabilità delle sedie il testo descrittivo si sovrappone alle immagini, senza però determinare un disturbo.",
      deliverables: ["Copertina catalogo", "Impaginato interno"],
      cover: { plate: 1, position: "50% 50%" },
      accent: "#B0413E",
      module: "kristalia"
    },
    {
      slug: "gazel-second-life",
      title: "Gazel Second Life",
      section: "Editoria",
      context: "Progetto accademico",
      supervisor: "Roberto Barazzuol",
      tagline: "Una rivista di moda sulla seconda vita di tessuti e materiali di scarto.",
      description: "Questa rivista di moda espone la filosofia insita nei prodotti di moda dell'azienda Gazèl, impegnata a fornire una seconda vita a tessuti e materiali di scarto di altre lavorazioni. Elemento grafico ricorrente nella rivista è quello della riga propria delle sedie a sdraio che cambiando cromia differenzia le sezioni.",
      deliverables: ["Copertina rivista", "Impaginato interno"],
      cover: { plate: 1, position: "50% 50%" },
      accent: "#9E2673",
      module: "gazel-second-life"
    }
  ],

  /* ---- Chiusura / contatto ---------------------------------------------- */
  contactHeading: "Lavoriamo insieme?",
  contactText: "Disponibile per collaborazioni e progetti freelance.",
  footerNote: "Progettato a Udine",
  // Riga in fondo al sito: chi ha realizzato le esperienze interattive (si può aggiungere un nome)
  credit: "Esperienze interattive realizzate per il portfolio a partire dalle tavole di Ilaria."
};

/* ============================================================================
   VERSIONE INGLESE — stessi campi della versione italiana qui sopra.
   Si vede con il selettore IT / EN o con l'indirizzo ...?lang=en
   Quello che manca qui resta in italiano (nomi, email, telefono, foto).
   ============================================================================ */
window.SITE_EN = {
  role:      "Graphic & Video Designer",
  tagline:   "Brand identity · Editorial · UI/UX · Packaging · Motion",
  kicker:    "Portfolio",
  location:  "Udine, Italy",

  intro: "I design visual identities, publications and interfaces — from the first brief to the final file.",

  marquee: [
    "Brand identity", "Editorial design", "UI/UX design", "Packaging", "Web design",
    "Motion & video", "3D", "Illustration", "Photography"
  ],

  about: {
    heading: "About me",
    body: [
      "I'm a graphic & video designer based in Udine. At the agency I work for large-scale retail clients: digital and print advertising campaigns, content for editorial plans, website graphics, videos and presentations, always within the brand guidelines.",
      "I trained in UX/UI and front-end development (HTML, CSS, JavaScript) and in 3D animation and rendering, so I move between static design, motion and web within the same project. Since 2025 I have also taken on freelance projects, from the first brief to delivery."
    ]
  },

  capabilities: [
    { title: "Brand identity",   desc: "Naming, marks, logotypes and corporate identity: from the idea to the visual system." },
    { title: "Editorial design", desc: "Catalogues, magazines, publications, CDs and booklets." },
    { title: "UI/UX design",     desc: "Websites and apps: structure, grid, desktop and mobile interfaces." },
    { title: "Packaging",        desc: "Primary packaging, wrappers, bands and labels." },
    { title: "Motion & video",   desc: "Animated content and promotional videos." },
    { title: "3D",               desc: "Modelling, texturing, lighting, rendering and scene animation." }
  ],

  facts: [
    { k: "Based in",    v: "Udine, Italy" },
    { k: "Disciplines", v: "Brand · Editorial · UI/UX · Packaging" },
    { k: "Tools",       v: "Figma · Adobe · Blender" },
    { k: "Languages",   v: "IT · EN · DE" }
  ],

  sections: ["Graphic design", "UI/UX design", "Editorial design", "Packaging"],

  /* Per ogni progetto, solo i campi da tradurre (il resto viene dalla versione italiana) */
  projects: {
    "kyklos": {
      section: "Graphic design",
      context: "Degree thesis",
      tagline: "A visual identity restyling for a natural-fibre clothing brand, from the mark to the website.",
      description: "This degree thesis project aims to restyle the visual and communication identity of a company working in natural-fibre clothing; the company's core business is built on the idea of transforming waste materials into eight different textile fibres that evolve and gain a second life. To communicate this, the mark conveys the idea of movement and circularity, representing a continuum. Consistently, the logo uses a typeface that evokes softness, elegance and modernity.",
      deliverables: ["Logo and mark", "Stationery", "Poster", "Fibre icons", "Brochure", "Mini catalogue", "Label", "Website, desktop", "Website, mobile"]
    },
    "craf": {
      section: "Graphic design",
      context: "Academic project",
      tagline: "Relaunching the identity of CRAF, the photography research and archive centre in Spilimbergo.",
      description: "The project stems from the wish to relaunch, visually and in its communication, the Centro di Ricerca e Archiviazione della Fotografia in Spilimbergo, an important cultural institution that has been part of the Friuli region for years. The aim was to take the institution's own concept of archiving and translate it visually, evoking the idea of scanning and cataloguing, but also of photographic framing.",
      deliverables: ["Logo", "Stationery", "General brochure", "Exhibition brochure", "Poster", "Website"]
    },
    "hotel-la-pergola": {
      section: "UI/UX design",
      context: "Academic project",
      tagline: "Restyling a hotel website: clearer information and consistent graphics, on desktop and mobile.",
      description: "The restyling of the website of Hotel La Pergola, a 3- and 4-star property that also includes apartments, aims to improve its visual identity by solving critical issues such as the unclear organisation of information and the inconsistent graphics. The new design keeps the colour palette, aiming for a simple, clean and refined look in line with the hotel. A combination of serif and sans-serif typefaces gives the text elegance and legibility.",
      deliverables: ["Grid", "Colour palette", "Typography", "Website, desktop", "Website, mobile"]
    },
    "oho": {
      section: "Packaging",
      context: "Academic project",
      tagline: "Two lines of agar agar egg packaging, from naming to visual identity.",
      description: "The need for an ecological and innovative egg packaging led to \"OHO\" and \"OHO No Pack\", two packaging lines made from agar agar. This inexpensive, versatile natural gelatine has many virtues; the one used most is its ability to pass from a solid to a liquid state and back again. The next step was to create a name that echoes the chemical composition of agar and water, and then to develop the whole visual identity.",
      deliverables: ["Mark and logo", "Primary packaging", "Wrapper for each size", "Wrapper and band", "Packaging with label"]
    },
    "cifra-x": {
      section: "Editorial design",
      context: "Academic project",
      tagline: "A publication for the digital model of Cifra 3, Gino Valle's clock for Solari.",
      description: "This publication was created to present the new digital model of Cifra 3, the famous flip clock designed by the architect Gino Valle and produced by Solari. The project retraces the history of Cifra 3; its sections are introduced by quotes from Valle and from Solari, which help build an imagery consistent with the design object the publication is about.",
      deliverables: ["Cover", "Interior layout"],
      cover: { caption: "Interior" }
    },
    "sounds2go": {
      section: "UI/UX design",
      context: "Academic project",
      tagline: "An app to discover concerts and live events and book tickets.",
      description: "The project develops an app for concerts and events, with a fresh and immediate design. The interface aims to be simple and intuitive: it gives users immediate access to event information, making it easier to search for and book tickets. With its young, dynamic style, the app was created as a useful tool for lovers of music and live events, offering an engaging and immediate experience.",
      deliverables: ["Mobile app UI"]
    },
    "round": {
      section: "Graphic design",
      context: "Academic project",
      tagline: "Naming and identity for Charles and Ray Eames's coat rack.",
      description: "The project starts from choosing a design object and giving it a name that is consistent with, and evocative of, the object itself. The shapes of Charles and Ray Eames's coat rack therefore justify the name \"Round\", meaning \"rounded\"; the repeated coloured sphere inspires the semantic and phonetic side of the name, recalling the idea of openness and \"curvature\". Visually, the focus is on the \"O\", which refers directly to the spherical shape.",
      deliverables: ["Naming and logo", "Corporate identity", "Brand applications"]
    },
    "station-to-station": {
      section: "Editorial design",
      context: "Academic project",
      tagline: "A CD and booklet paying tribute to David Bowie's album.",
      description: "This editorial set pays tribute to David Bowie's famous album, born at a time of existential crisis for the artist, who was making heavy use of drugs and alcohol; the album's references can be traced back to the Via Crucis, understood as a path leading to the crucifixion and therefore to death. This restlessness is taken up graphically through an idea of movement and disarray: the title highlights it with a dynamic play of overlaps and transparencies.",
      deliverables: ["CD", "Booklet"]
    },
    "zodiak": {
      section: "UI/UX design",
      context: "Academic project",
      tagline: "A horoscope mobile app in the purple tones of the night sky.",
      description: "The project develops a horoscope mobile app called Zodiak, offering quick access to astrological forecasts. The name itself suggests a celestial experience that is easy to understand. The colours focus on purple tones, evoking the mystery of the universe and the fascination of planetary influence on our lives. The app's aim is to bring the magic of astrology straight into users' hands, making the horoscope experience more accessible and engaging.",
      deliverables: ["Moodboard", "Mobile app UI"]
    },
    "kristalia": {
      section: "Editorial design",
      context: "Academic project",
      tagline: "A product catalogue built on solidity and lightness.",
      description: "This catalogue was designed around the idea of solidity and lightness that the company's products convey. The project presents different products with their technical features and a short description. To keep an airy, open feel, white space was left so that it balances the images and texts. Echoing the lightness and stackability of the chairs, the descriptive text overlaps the images without disturbing them.",
      deliverables: ["Catalogue cover", "Interior layout"]
    },
    "gazel-second-life": {
      section: "Editorial design",
      context: "Academic project",
      tagline: "A fashion magazine about the second life of fabrics and waste materials.",
      description: "This fashion magazine sets out the philosophy behind the fashion products of Gazèl, a company committed to giving a second life to fabrics and waste materials from other manufacturing processes. The recurring graphic element in the magazine is the stripe typical of deckchairs, which changes colour to set the sections apart.",
      deliverables: ["Magazine cover", "Interior layout"]
    }
  },

  /* Didascalie delle tavole: italiano → inglese */
  plateCaptions: {
    "CD e booklet": "CD and booklet",
    "Interno booklet": "Booklet spread",
    "Copertina pubblicazione": "Publication cover",
    "Interno": "Interior",
    "Catalogo": "Catalogue",
    "Interno catalogo": "Catalogue spread",
    "Rivista": "Magazine",
    "Interno rivista": "Magazine spread",
    "Coordinato d'ufficio": "Stationery",
    "Brochure generale": "General brochure",
    "Brochure mostra": "Exhibition brochure",
    "Sito web": "Website",
    "Studio del logo": "Logo study",
    "Immagine coordinata": "Corporate identity",
    "Coordinati": "Brand applications",
    "Studio del logo e del marchio": "Logo and mark study",
    "Icone fibre": "Fibre icons",
    "Mini catalogo · copertina": "Mini catalogue · cover",
    "Mini catalogo": "Mini catalogue",
    "Sito web desktop": "Website, desktop",
    "Sito web mobile": "Website, mobile",
    "Griglia": "Grid",
    "Palette colori": "Colour palette",
    "Tipografia · Playfair Display": "Typography · Playfair Display",
    "Tipografia · Nunito Sans": "Typography · Nunito Sans",
    "App mobile": "Mobile app",
    "Studio del marchio e del logo": "Mark and logo study",
    "Packaging primario": "Primary packaging",
    "Grafica involucro per formati": "Wrapper graphics for each size",
    "Packaging con involucro e fascetta": "Packaging with wrapper and band",
    "Packaging con label · OHO No Pack": "Packaging with label · OHO No Pack"
  },

  contactHeading: "Shall we work together?",
  contactText: "Available for collaborations and freelance projects.",
  footerNote: "Designed in Udine",
  credit: "Interactive experiences built for this portfolio from Ilaria's project plates."
};
