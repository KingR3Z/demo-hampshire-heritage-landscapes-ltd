export const client = {
  // Business Details
  name: "Hampshire Heritage Landscapes Ltd",
  tagline: "Landscaping | Gardens | Patios | Driveways",
  description: "Professional landscaper services in Winchester.",
  category: "Landscaper",
  yearEstablished: "",

  // Contact
  phone: "01962 868120",
  email: "",
  website: "",

  // Location
  address: "Winchester",
  city: "Winchester",
  county: "",
  postcode: "",
  basedIn: "Winchester",

  // People
  founderName: "",
  founderSurname: "",
  founderRole: "Director",

  // Social
  facebook: "",
  instagram: "",
  linkedin: "",
  twitter: "",

  // Reviews
  googleRating: "5",
  reviewCount: "10",

  // Services
  services: [
    { title: "Landscaping", description: "Complete garden transformations with expert hard and soft landscaping.", icon: "tree" },
    { title: "Garden Maintenance", description: "Regular garden care, lawn mowing, hedge trimming and seasonal tidy-ups.", icon: "shovel" },
    { title: "Fencing & Decking", description: "Quality timber fencing, gates, decking and outdoor structures.", icon: "wall" },
    { title: "Paving & Patios", description: "Professional patio and pathway installations in natural stone and block.", icon: "flower" },
  ],

  // DO NOT CHANGE — template defaults (desktop 16:9 + mobile 9:16 frames)
  cinematic: {
    frameCount: 181,
    frameDir: "/frames/",
    framePrefix: "frame_",
    frameExtension: ".jpg",
    framePadding: 4,
    scrollLength: "500vh",
    mobileFrameCount: 181,
    mobileFrameDir: "/frames-mobile/",
    scrubSpeed: 0.5,
    heroStillImage: "/images/hero-still.jpg",
    heroStillImageMobile: "/images/hero-still-mobile.jpg",
  },

  // DO NOT CHANGE — template defaults
  beforeAfter: {
    beforeImage: "/images/before.jpg",
    afterImage: "/images/after.jpg",
    beforeLabel: "Current Garden",
    afterLabel: "Our Vision",
  },

  // DO NOT CHANGE — template defaults
  transformations: [
    { before: "/images/before.jpg", after: "/images/after.jpg", label: "Complete Garden Renovation" },
    { before: "/images/patio-before.jpg", after: "/images/patio-after.jpg", label: "Patio Installation" },
    { before: "/images/front-before.jpg", after: "/images/front-after.jpg", label: "Front Garden" },
    { before: "/images/lawn-before.jpg", after: "/images/lawn-after.jpg", label: "Lawn Restoration" },
    { before: "/images/fence-before.jpg", after: "/images/fence-after.jpg", label: "New Fencing" },
    { before: "/images/deck-before.jpg", after: "/images/deck-after.jpg", label: "Decking & Furniture" },
    { before: "/images/path-before.jpg", after: "/images/path-after.jpg", label: "Garden Path" },
    { before: "/images/border-before.jpg", after: "/images/border-after.jpg", label: "Planting Borders" },
    { before: "/images/drive-before.jpg", after: "/images/drive-after.jpg", label: "Driveway" },
  ] as { before: string; after: string; label: string }[],

  // Reviews — placeholder
  reviews: [
    { name: "Sharon Bawcutt", rating: 5, text: "Our patio was in desperate need of a bit of TLC. We called in Mark and his team, and they completely transformed the whole area.  They redesigned our patio area using porcelain tiles, built a brick BBQ area, added new stairs down into the …  ", date: "2 years ago" },
    { name: "Eszter Deriu", rating: 5, text: "We are really pleased with Mark and his team's work. Mark was always punctual, communicated well and left every day with restoring tidiness as much as it was possible in a messy garden project. With his experience and great knowledge he was …  ", date: "4 years ago" },
    { name: "Ron Wilson", rating: 5, text: "An excellent company to deal with from start to finish. The care and attention to detail really shows in the quality of their work. We couldn't be happier with the finished project and would highly recommend them. A massive thank you to Mark and his", date: "6 years ago" },
    { name: "Chris Wheatcroft", rating: 5, text: "I would rather keep Hampshire Heritage Landscapes a secret... Mark and his team did a fantastic job! They worked extremely hard, made constructive suggestions, and with a great attitude. …  ", date: "2 years ago" },
    { name: "Nicholas Bruce", rating: 5, text: "Mark has done multiple jobs for me. Work is always to a very high standard, done on time and to budget. Any issues are always fixed quickly. Highly recommend.  ", date: "3 years ago" },
    { name: "Jess Xu", rating: 5, text: "I must say Hampshire Heritage Landscape is properly the best skilled and rare to find lanscaper in Hampshire and surrounding areas. The owner is truly friendly and such a down to earth person. We had a big project and they finished with …  ", date: "6 years ago" },
    { name: "yesthejelly", rating: 5, text: "We were extremely impressed with the quality of the work, and attitude and professionalism of the team.  We are happy to be the owners of what we consider to be the best garden wall in Winchester, and would not hesitate to recommend HHL to anyone. Ch", date: "5 years ago" },
    { name: "Natalie Gosden", rating: 5, text: "Made an appointment for Mark to visit us to quote on the 10th April at 10am. At 9.47am that morning I got a message to say he had double booked. We were understanding and rearranged for today, 17th, at 9.30am. He has not shown up and not …    Respo", date: "4 years ago" },
    { name: "CMFG Marketing", rating: 5, text: "Did a fantastic job, really pleased with the result and the quality. Also Mark is full of really good ideas on what can be done. A pleasure to deal with. ", date: "8 years ago" },
    { name: "Sam Burge", rating: 5, text: "Superb service.  Quality job, Mark was a perfectionist throughout.   Highly recommend. ", date: "3 years ago" },
  ] as { name: string; rating: number; text: string; date: string; badge?: string }[],

  // SEO
  seo: {
    title: "Hampshire Heritage Landscapes Ltd | Landscaper in Winchester",
    description: "Professional landscaper in Winchester. 5.0-star rated on Google. Call for a free quote.",
  },
};
