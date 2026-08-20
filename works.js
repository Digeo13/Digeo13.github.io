/* ============================================================
   WORKS.JS — your project list
   ============================================================
   TO ADD A NEW PROJECT:
   1. Upload your image to /assets/work/ in this repo.
   2. Copy one block below, paste it into the WORKS array, edit
      the values, and set "featured: true" if you want it to
      appear in the big 3-up section at the top of Work.
   3. Commit the file on GitHub — the site updates itself.

   FIELDS:
   - image     : path or URL to the image
   - category  : "Branding" | "Print" | "Social" | "Packaging"
                 (must match exactly — drives the filter buttons)
   - tag       : short industry label, e.g. "HEALTHCARE"
   - title     : project / client name
   - desc      : one short line describing the work
   - link      : optional case-study URL. Leave "#" if none yet.
   - featured  : true/false — true shows it in the top 3-up strip
   ============================================================ */

const WORKS = [
  {
    image: "assets/work/artisan-events.jpg",
    category: "Social",
    tag: "EVENTS",
    title: "Artisan Events",
    desc: "Social media & campaign design for an event management company.",
    link: "#",
    featured: true
  },
  {
    image: "assets/work/cmyk-technologies.jpg",
    category: "Branding",
    tag: "CORPORATE",
    title: "CMYK Technologies",
    desc: "Website design, company profile and full corporate identity.",
    link: "#",
    featured: true
  },
  {
    image: "assets/work/vollkraft-velts.jpg",
    category: "Branding",
    tag: "INDUSTRIAL",
    title: "Vollkraft & Velts",
    desc: "Logo, brand identity and company profile for a heavy machinery firm.",
    link: "#",
    featured: true
  },
  {
    image: "assets/work/triveni-nursing-home.jpg",
    category: "Print",
    tag: "HEALTHCARE",
    title: "Triveni Nursing Home",
    desc: "Business development materials for an Ayurvedic hospital.",
    link: "#"
  },
  {
    image: "assets/work/vakkom-palazzo.jpg",
    category: "Print",
    tag: "HOSPITALITY",
    title: "Vakkom Palazzo",
    desc: "Advertising and print design for a four-star hotel.",
    link: "#"
  },
  {
    image: "assets/work/triveni-pharmaceuticals.jpg",
    category: "Packaging",
    tag: "PHARMA",
    title: "Triveni Pharmaceuticals",
    desc: "Packaging and label design for an Ayurvedic pharmaceuticals brand.",
    link: "#"
  },
  {
    image: "assets/work/rolling-frames.jpg",
    category: "Print",
    tag: "PHOTOGRAPHY",
    title: "Rolling Frames",
    desc: "Leaflet and visual communication for a wedding & event photography studio.",
    link: "#"
  },
  {
    image: "assets/work/sincy-oommen.jpg",
    category: "Branding",
    tag: "FASHION",
    title: "Sincy Oommen Design House",
    desc: "Identity and packaging system for an online boutique.",
    link: "#"
  },
  {
    image: "assets/work/la-bae.jpg",
    category: "Print",
    tag: "HOSPITALITY",
    title: "La Bae Family Restaurant",
    desc: "Restaurant menu design for a family restaurant in Thiruvananthapuram.",
    link: "#"
  },
  {
    image: "assets/work/huddles-cafe.jpg",
    category: "Print",
    tag: "HOSPITALITY",
    title: "Huddles Cafe",
    desc: "Restaurant menu design for a premium family cafe.",
    link: "#"
  },
  {
    image: "assets/work/pauls-creamery.jpg",
    category: "Print",
    tag: "FOOD",
    title: "Paul's Creamery",
    desc: "Menu and discount-campaign design for an ice cream shop.",
    link: "#"
  },
  {
    image: "assets/work/piyara-snacks.jpg",
    category: "Packaging",
    tag: "FOOD",
    title: "Piyara Chips & Snacks",
    desc: "Packaging design for a snacks production company.",
    link: "#"
  },
  {
    image: "assets/work/house-of-music.jpg",
    category: "Social",
    tag: "MUSIC",
    title: "House of Music",
    desc: "Event and social campaign design for a music concert event.",
    link: "#"
  },
  {
    image: "assets/work/kgw-cricket-academy.jpg",
    category: "Branding",
    tag: "SPORTS",
    title: "KG-W Cricket Academy",
    desc: "Logo re-design and brand identity for a cricket academy.",
    link: "#"
  },
  {
    image: "assets/work/golden-stone-salon.jpg",
    category: "Print",
    tag: "BEAUTY",
    title: "Golden Stone Gents Salon",
    desc: "Full design suite — flyers, brochures, stationery and rollups.",
    link: "#"
  },
  {
    image: "assets/work/seasonal-campaigns-01.jpg",
    category: "Social",
    tag: "CAMPAIGNS",
    title: "Seasonal & Festival Campaigns",
    desc: "Social media creatives for national days and festive occasions.",
    link: "#"
  },
  {
    image: "assets/work/seasonal-campaigns-02.jpg",
    category: "Social",
    tag: "CAMPAIGNS",
    title: "Seasonal & Festival Campaigns II",
    desc: "Ongoing festive and seasonal social media creative series.",
    link: "#"
  }
];
