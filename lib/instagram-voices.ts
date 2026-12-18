export const GIFTED_DISCLOSURE = "Gifted / PR";

export type InstagramBrand = "Marites Allen" | "FRIGGA";
export type InstagramSection = "A" | "B";

export type InstagramPost = {
  id: string;
  section: InstagramSection;
  handle: string;
  brands: readonly InstagramBrand[];
  date?: string;
  about?: string;
  quote: string | null;
  reply?: string;
  lang?: "es";
  permalinks: readonly string[];
  gifted?: boolean;
  factualLabel?: string;
};

export const INSTAGRAM_POSTS: readonly InstagramPost[] = [
  {
    id: "DepBM-9J81E",
    section: "A",
    handle: "kumagcow",
    brands: ["Marites Allen", "FRIGGA"],
    date: "~Oct 2026 (about 9 weeks before 2026-12-17)",
    about: "Personal Feng Shui consultation (caption says he/she will write about it soon)",
    quote: "Got the chance to experience a personal consultation with The Real Feng Shui Queen Ms. @maritesallen today. We touched on so many things because YES I ask too many questions (admittedly, as I always do), but much of it is about how to go about where I'd need help in my life, my relationships, career goals, and enhancing the good things I've already been doing. She even shared how I'd need to see my own home, it's orientation and how I'd been lucky the whole time I've been here. After hours, she also took time answering pressing questions about the dangers of the ill-advised practice of it. She has practically put her name on everything that she's doing (including fashion brand Frigga), which takes a lot of guts, skill and years of experience to achieve. We also talked about AI and the benefits of it, the Destara App, it's highs and lows. Writing about it soon, so stay tuned!",
    permalinks: ["https://www.instagram.com/p/DepBM-9J81E/"],
  },
  {
    id: "DfRKXV9ANuf",
    section: "A",
    handle: "ericayub",
    brands: ["FRIGGA"],
    date: "~early Nov 2026",
    about: "Frigga Charmed Life Infinity Ring (marked #BloggerMail, so it was gifted/PR)",
    quote: "#CHOOSEday reminder: Always CHOOSE yourself.❤️ Just unboxed this lovely piece and I am obsessed! The Infinity Ring from #FriggaCharmedLife by #MaritesAllen symbolizes endless love, harmony, and an uninterrupted flow of positive energy and wealth. I love wearing pieces that carry deep meaning. It serves as a gentle daily reminder to stay open to limitless possibilities and welcome blessings without end. If you're looking to add a little extra magic and intention to your jewelry collection, check out Frigga Charmed Life by Marites Allen by Marites Allen! ✨💫🧧",
    permalinks: ["https://www.instagram.com/p/DfRKXV9ANuf/"],
    gifted: true,
  },
  {
    id: "DeZoZzqvhSd",
    section: "A",
    handle: "stanleybriz",
    brands: ["Marites Allen"],
    date: "~Oct 2026",
    about: "Year of the Fire Sheep 2027 forecast / advice",
    quote: "I'm grateful to have received exclusive advice from Feng Shui expert Marites Allen on what to expect and how to prepare for the coming Year of the Fire Sheep. And alas! What an insightful and inspiring forecast it is! 🙏✨ Beyond the predictions, it gave me a fresh perspective on preparing for the year ahead—with hope, intention, wisdom, and a more positive mindset.",
    permalinks: ["https://www.instagram.com/p/DeZoZzqvhSd/"],
  },
  {
    id: "DegCwe0AA1H",
    section: "A",
    handle: "ericayub",
    brands: ["Marites Allen", "FRIGGA"],
    date: "~Oct 2026",
    about: "2027 Annual Press Conference",
    quote: "\"You have to have an attitude of gratitude.\" ✨ Such a powerful and grounding reminder from the ever lovely #FengShui Master, Ms. #MaritesAllen, at this morning's Annual Press Conference!",
    permalinks: ["https://www.instagram.com/p/DegCwe0AA1H/"],
  },
  {
    id: "DVD4l32kpcN",
    section: "A",
    handle: "ericayub",
    brands: ["Marites Allen"],
    date: "Feb 2026 (Year of the Fire Horse)",
    about: "Chinese New Year celebration / event",
    quote: "From the meaningful rituals and vibrant dragon dance to the calming sound healing, heartfelt blessings, and a shared prosperity dinner, every detail made the celebration feel extra special. Xoxo Ms @maritesallen💋💋💋",
    permalinks: ["https://www.instagram.com/p/DVD4l32kpcN/"],
  },
  {
    id: "DU2LkwGEjPs",
    section: "A",
    handle: "iamtonico",
    brands: ["Marites Allen"],
    date: "~Feb 16, 2026",
    about: "Chinese New Year countdown event",
    quote: "It's really a FUN Chinese New Year Countdown with friends! Thank you my love @maritesallen Feng Shui Queen 🧧🥰",
    permalinks: ["https://www.instagram.com/p/DU2LkwGEjPs/"],
  },
  {
    id: "DU1lSMhk1ia",
    section: "A",
    handle: "rosancruz",
    brands: ["Marites Allen"],
    date: "~Feb 16, 2026",
    about: "Year of the Horse Feng Shui event (the poster played the gong)",
    quote: "Honored to play the gong for Marites Allen @maritesallen last night at her Feng Shui event welcoming the Year of the Horse.",
    permalinks: ["https://www.instagram.com/p/DU1lSMhk1ia/"],
  },
  {
    id: "DVN7D0mEdjm",
    section: "A",
    handle: "manila_house",
    brands: ["Marites Allen"],
    date: "Feb 2026",
    about: "Lunar New Year ritual event at Manila House",
    quote: "We celebrated the Lunar New Year with festive flavors and blessings bestowed by Feng Shui Master Marites Allen lead the way, who guided us through the powerful welcoming ritual to harness the momentum of 2026. With her expert prognosis, we're ready for a year of visibility and transformation!",
    permalinks: ["https://www.instagram.com/p/DVN7D0mEdjm/"],
  },
  {
    id: "DFoiQCCTeBc",
    section: "A",
    handle: "manila_house",
    brands: ["Marites Allen"],
    date: "~Jan/Feb 2025",
    about: "Year of the Snake ritual event",
    quote: "Members and Guests embraced the new Lunar New Year with an auspicious ritual led by the Feng Shui Master, @maritesallen . The wish fulfillment ceremony was the highlight of an evening … The exclusive collaboration between Manila House and Marites Allen was the perfect opportunity to welcome the Year of the Snake with harmony, prosperity, and clarity.",
    permalinks: ["https://www.instagram.com/p/DFoiQCCTeBc/"],
  },
  {
    id: "DFciqdfTE0L",
    section: "A",
    handle: "officialtimyap",
    brands: ["Marites Allen"],
    date: "~Jan 2025",
    about: "Year of the Snake forecast at a private dinner",
    quote: "@maritesallen gave us our forecast.",
    permalinks: ["https://www.instagram.com/p/DFciqdfTE0L/"],
  },
  {
    id: "DFVOBL0zerF",
    section: "A",
    handle: "ninacorpuz",
    brands: ["Marites Allen"],
    date: "~Jan 2025",
    about: "Year of the Wood Snake forecast (Teleradyo Serbisyo radio)",
    quote: "Magkasundo daw ang animal signs namin and napa-wow kami when she said \"House of Magic!\" 🐍🐲",
    permalinks: ["https://www.instagram.com/p/DFVOBL0zerF/"],
  },
  {
    id: "DXap-_jjB7z",
    section: "A",
    handle: "pinka_mx",
    brands: ["Marites Allen"],
    date: "~Apr 2026",
    about: "Chinese Zodiac book (published by Editorial Cinco Tintas)",
    quote: "En este libro de @maritesallen encontrarás una guía clara y práctica para conocer tus fortalezas, desafíos y compatibilidades 🔮 Una herramienta de autoconocimiento para vivir con más claridad y conciencia.",
    lang: "es",
    permalinks: ["https://www.instagram.com/p/DXap-_jjB7z/"],
  },
  {
    id: "DgUC-AOBwdp",
    section: "A",
    handle: "kristinepaula__",
    brands: ["Marites Allen"],
    date: "Nov 29, 2026",
    about: "A 2027 Feng Shui event / talk (highlight \"Feng Shui is Fun!\")",
    quote: "A little Feng Shui learning and a little peek into 2027 🧧✨",
    reply: "Thank you much for coming dear. So lovely to meet you. Hugs!",
    permalinks: ["https://www.instagram.com/p/DgUC-AOBwdp/"],
  },
  {
    id: "DdD4zgNJiEd",
    section: "A",
    handle: "luckymermaidjewelryph",
    brands: ["FRIGGA"],
    date: "~Sep 2026",
    about: "Launch of the Lucky Mermaid x Marites Allen 18K gold collection",
    quote: "a look back from the launch of Lucky Mermaid x Marites Allen —a dream brought to life through pieces created to carry meaning, elegance, and a little bit of luck.",
    permalinks: ["https://www.instagram.com/p/DdD4zgNJiEd/"],
  },
  {
    id: "DeapnpFJqUq",
    section: "B",
    handle: "kumagcow",
    brands: ["Marites Allen", "FRIGGA"],
    quote: "Scenes from the MARITES ALLEN Year of the Fire Sheep Press Conference. Details of your signs, Frigga fashion items, new naturally sourced diamonds and gems, plus AI and AI voice using the Destara app (available on the Google Play Store) were discussed during the event.",
    permalinks: ["https://www.instagram.com/p/DeapnpFJqUq/"],
  },
  {
    id: "Dea9i8IPgiw",
    section: "B",
    handle: "raincheckblog",
    brands: ["Marites Allen"],
    quote: "Feng Shui Queen MARITES ALLEN at the special media preview for the 2027 Year of the Fire Sheep",
    permalinks: ["https://www.instagram.com/p/Dea9i8IPgiw/"],
  },
  {
    id: "DeYVdC7vnr5",
    section: "B",
    handle: "raincheckblog",
    brands: ["Marites Allen"],
    quote: "Here now at the special media preview of Marites Allen's 2027 Year of the Fire Sheep Feng Shui books and must-haves",
    permalinks: ["https://www.instagram.com/p/DeYVdC7vnr5/"],
  },
  {
    id: "DegEmLLAg6q",
    section: "B",
    handle: "ericayub",
    brands: ["Marites Allen"],
    quote: "The ever-gracious Feng Shui Master, Ms. #MaritesAllen, brings us a teaser of what the coming year may hold!",
    permalinks: ["https://www.instagram.com/p/DegEmLLAg6q/"],
  },
  {
    id: "DU1-9D8kxZC",
    section: "B",
    handle: "seaprincess888",
    brands: ["Marites Allen"],
    quote: "Celebrating 🥳 🍾 CNY with @maritesallen",
    permalinks: ["https://www.instagram.com/p/DU1-9D8kxZC/"],
  },
  {
    id: "bnc-ph",
    section: "B",
    handle: "bnc.ph",
    brands: ["Marites Allen"],
    quote: null,
    permalinks: ["https://www.instagram.com/p/DGvFqF5APcz/", "https://www.instagram.com/p/DGuSJNvhKi9/", "https://www.instagram.com/p/DFY65qABb6C/"],
    factualLabel: "BNC Media Interviews",
  },
  {
    id: "DFVD5MWpc1I",
    section: "B",
    handle: "gretsfullido",
    brands: ["Marites Allen"],
    quote: "Your Luck this Year of The Wood Snake 2025 with Feng Shui Queen Marites Allen 🐍",
    permalinks: ["https://www.instagram.com/p/DFVD5MWpc1I/"],
  },
  {
    id: "DCf2qg8JdRI",
    section: "B",
    handle: "sailingkalayaan",
    brands: ["Marites Allen"],
    quote: "Thanks for the gifts @maritesallen",
    permalinks: ["https://www.instagram.com/p/DCf2qg8JdRI/"],
  },
];

export const INSTAGRAM_TESTIMONIALS = INSTAGRAM_POSTS.filter((post) => post.section === "A");
export const INSTAGRAM_PRESS = INSTAGRAM_POSTS.filter((post) => post.section === "B");
