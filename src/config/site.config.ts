/**
 * =============================================================================
 *  SITE CONFIG  --  Behold No Mold  (volt-template-3)
 * =============================================================================
 *  THE ONLY FILE YOU EDIT TO RE-SKIN THE SITE.
 *
 *  Every business detail, colour, service, review, FAQ, and SEO string lives
 *  here and is validated by `SiteConfigSchema` (see schema.ts) at build time.
 *  A missing or malformed field throws a readable error and FAILS the build.
 *
 *  SOURCES used to fill this in (Nov 2026):
 *    - the client's current site:  https://beholdnomold.com
 *    - the client's Google Business Profile (5.0, 57 reviews, Bourne MA)
 *
 *  Items still needing the client's confirmation are tagged `TODO(client)`.
 * =============================================================================
 */
import { SiteConfigSchema, type SiteConfig } from './schema.ts';

const config: SiteConfig = {
  deployment: {
    // GO-LIVE SWITCH. true => every page noindex + robots.txt disallows all.
    // Flip to false only at launch (see README -> "Going live").
    isPreview: true,
    previewUrl: 'https://volt-template-3.volltsagency.workers.dev',
  },

  company: {
    name: 'Behold No Mold',
    tagline: 'Fast. Thorough. Guaranteed results.',
    // Owners named on the current site. Paul is referred to as "the owner" in
    // Google reviews; Esteban's exact role is unconfirmed.
    owners: [
      { name: 'Paul Tavares', role: 'Owner' },
      { name: 'Esteban Hayes', role: 'Co-owner' }, // TODO(client): confirm role
    ],
  },

  /* -- Brand palette (dark theme, flat colours, no gradients/glow) ----------- */
  // Change a hex and the whole site re-skins. The accent is the client's own
  // brand green, taken from their current website (buttons #4CAF50, links
  // #39853C), applied flat on a near-black base (their site uses #161616 too).
  brand: {
    bg: '#0F1110', // page background (near-black, faint green-grey cast)
    bgAlt: '#161A18', // alternate dark band
    surface: '#1B211D', // cards / panels on dark
    light: '#F3F5F2', // light contrast section (clean off-white)
    accent: '#4CAF50', // the client's brand green (from their current site)
    accentHover: '#3E9142', // green, darker, for hover/active
    accentText: '#0C120D', // near-black text/icons placed on the green
    text: '#EDF1EC', // body text on dark
    textMuted: '#99A39C', // secondary text on dark
    onLight: '#14181A', // headings/body on the light section
    onLightMuted: '#54605A', // secondary text on the light section
  },

  logo: {
    subtitle: 'MOLD REMEDIATION',
    alt: 'Behold No Mold, mold remediation on Cape Cod and the South Shore',
  },

  /* -- Contact -------------------------------------------------------------- */
  contact: {
    phonePrimary: { display: '(508) 942-5794', href: '+15089425794', label: 'Paul' },
    phoneSecondary: { display: '(857) 505-7299', href: '+18575057299' },
    email: 'beholdnomold@gmail.com',
    // Address per the Google Business Profile (authoritative for local SEO / map pin).
    addressLine: '14 Buzzards Bay Ave',
    city: 'Bourne',
    region: 'MA',
    postalCode: '02532',
    country: 'United States',
    mapUrl: 'https://www.google.com/maps/search/?api=1&query=Behold+No+Mold+Bourne+MA',
    serviceAreas: [
      'Bourne',
      'Buzzards Bay',
      'Sandwich',
      'Falmouth',
      'Mashpee',
      'Barnstable',
      'Plymouth',
      'Wareham',
    ],
    hours: [
      { days: 'Monday to Friday', hours: '9:00 AM to 5:00 PM' },
      { days: 'Saturday', hours: 'By appointment' },
      { days: 'Sunday', hours: 'Closed' },
    ],
    emergencyNote: 'Same-day service available for urgent situations.',
    // TODO(client): confirm full weekly hours (the site only shows 9-5). Address
    // now follows the Google Business Profile (14 Buzzards Bay Ave, Bourne).
    unverifiedNote: 'Weekly hours to be confirmed with the client before launch.',
  },

  /* -- Social --------------------------------------------------------------- */
  social: [
    {
      platform: 'google',
      url: 'https://share.google/QtRr3LUjgMXUQfRTa',
    },
    // TODO(client): add Facebook / Instagram URLs if the business has them.
  ],

  /* -- Primary navigation --------------------------------------------------- */
  // Real pages, not on-page anchors: this is a multi-page site, a page for
  // everything. Resources + Pricing live in the footer to keep the top bar lean.
  nav: [
    { label: 'Services', href: '/services/' },
    { label: 'Service Areas', href: '/service-areas/' },
    { label: 'Gallery', href: '/gallery/' },
    { label: 'Reviews', href: '/reviews/' },
    { label: 'About', href: '/about/' },
    { label: 'Contact', href: '/contact/' },
  ],

  /* -- Hero ----------------------------------------------------------------- */
  hero: {
    eyebrow: 'Local, family-run mold remediation',
    headline: 'MOLD REMOVAL & REMEDIATION',
    headlineAccent: 'IN BOURNE, MASSACHUSETTS.',
    subheadline:
      'Remove the mold. Restore the air. Fast, thorough mold removal for attics, basements, and homes across Cape Cod and the South Shore, with free assessments and honest, upfront pricing.',
    locationBadge: 'Based in Bourne, MA',
    ctaPrimary: { label: 'Request a Free Assessment', href: '/contact/' },
    ctaSecondary: { label: 'Call (508) 942-5794', href: 'tel:+15089425794' },
    badges: ['Same-day service', 'Free assessments', '5.0 rating on Google'],
    backgroundImage: 'hero-attic.jpg',
    backgroundImageAlt: 'Behold No Mold technician remediating mold in an attic',
  },

  /* -- Trust strip (just under the hero) ------------------------------------ */
  trustStrip: [
    { icon: 'star', value: '5.0', label: 'Rated on Google, 57 reviews' },
    { icon: 'clock', value: 'Same-day', label: 'Service available' },
    { icon: 'tag', value: 'Free', label: 'Mold assessments' },
    { icon: 'home', value: 'Local', label: 'Family-run, Cape Cod based' },
  ],

  /* -- About / commitment --------------------------------------------------- */
  about: {
    eyebrow: 'Who we are',
    heading: 'LOCAL GUYS,',
    headingAccent: 'DOING LOCAL BUSINESS.',
    body: [
      'Behold No Mold is a local, family-run mold remediation company serving Cape Cod and the South Shore. We are dedicated to eliminating mold and giving families healthier spaces to live and breathe.',
      'When you call, you deal with the owners directly. We show up fast, explain exactly what we find, remove the mold at its source, and leave your home cleaner than we found it.',
    ],
    points: [
      'Straight answers and honest, upfront pricing',
      'Thorough remediation, done right the first time',
      'Clear communication from assessment to final walkthrough',
    ],
    image: 'about-crew.jpg',
    imageAlt: 'The Behold No Mold team on a job site',
    stats: [
      { value: '5.0', label: 'Google rating' },
      { value: '57', label: 'Five-star reviews' },
      { value: 'Same-day', label: 'Response available' },
      { value: 'Free', label: 'Assessments' },
    ],
    quote: 'We do not just remove mold. We restore peace of mind.',
  },

  /* -- Services ------------------------------------------------------------- */
  services: {
    eyebrow: 'What we do',
    heading: 'OUR SERVICES.',
    subheading:
      'Full-service mold remediation for homes and offices, from the first inspection to the final air quality walkthrough.',
    items: [
      {
        name: 'Mold Remediation & Removal',
        description:
          'Complete removal of mold at the source, with containment to keep spores from spreading through the rest of your home.',
        icon: 'spray',
        bullets: ['Surface and structural mold', 'Safe containment and cleanup', 'Treated to prevent regrowth'],
        slug: 'mold-remediation',
        h1: 'Mold Removal & Remediation on Cape Cod & the South Shore',
        metaTitle: 'Mold Removal & Remediation on Cape Cod | Behold No Mold',
        metaDescription:
          'Professional mold removal and remediation for homes and businesses across Cape Cod and the South Shore. We remove mold at the source and stop it coming back. Free assessment.',
        shortDescription:
          'Complete mold removal at the source, with containment so spores do not spread through the rest of your home.',
        longDescription:
          'Mold is more than a stain. It is a health and structural problem that keeps spreading when it is left alone. We handle the full remediation from start to finish: we contain the affected area, remove the mold at its source, clean and treat the surfaces, and fix the moisture problem that let it grow. Whether it is on drywall, framing, or tucked into an attic or basement, we take care of it properly so it does not come back. Every job starts with a free assessment and an honest, upfront quote, and we serve homes and businesses across Cape Cod and the South Shore of Massachusetts.',
        includedItems: [
          'Containment to stop spores spreading',
          'Removal of mold at the source',
          'Cleaning and anti-microbial treatment',
          'Moisture and airflow fixes so it stays gone',
          'Free assessment and upfront pricing',
        ],
        faqs: [
          {
            question: 'How do you remove mold for good?',
            answer:
              'We remove the mold at its source, treat the surfaces, then fix the moisture and airflow that let it grow. Mold is a moisture problem, so addressing the cause is what keeps it from coming back.',
          },
          {
            question: 'Do you handle both homes and businesses?',
            answer:
              'Yes. We remediate mold in houses, rentals, and commercial properties across Cape Cod and the South Shore, and we work around your schedule to keep disruption low.',
          },
          {
            question: 'Is the assessment free?',
            answer:
              'Yes. We come out, inspect the problem, explain what we find, and give you a clear, fair quote at no cost and with no pressure.',
          },
        ],
        image: 'gallery-attic-insulation.jpg',
        imageAlt: 'Mold remediation work inside an attic',
      },
      {
        name: 'Attic Mold Removal & Prep',
        description:
          'Our specialty. We treat mold on attic sheathing and framing, then prep the space so the problem does not come back.',
        icon: 'home',
        bullets: ['Roof sheathing and rafters', 'Insulation removal where needed', 'Attic prep and treatment'],
        slug: 'attic-mold-removal',
        h1: 'Attic Mold Removal on Cape Cod & the South Shore',
        metaTitle: 'Attic Mold Removal on Cape Cod | Behold No Mold',
        metaDescription:
          'Attic mold removal and prep across Cape Cod and the South Shore. We treat mold on sheathing and rafters, fix airflow, and stop it returning. Free assessment.',
        shortDescription:
          'Our specialty. We treat mold on attic sheathing and framing, then prep the space so the problem does not come back.',
        longDescription:
          'Attics are the most common place we find mold on Cape Cod, usually from poor ventilation, roof leaks, or warm damp air rising from the house below. We remove mold from the roof sheathing and rafters, take out ruined insulation where needed, and treat the wood to kill what is there. Then we correct the airflow and sealing that caused it, so the attic stays dry. A mold-free attic protects your roof structure, your insulation, and the air that circulates down into the rest of your home. Every attic job starts with a free assessment, across Cape Cod and the South Shore.',
        includedItems: [
          'Mold treatment on sheathing and rafters',
          'Removal of ruined insulation where needed',
          'Attic prep and surface treatment',
          'Ventilation and air-sealing corrections',
          'Free assessment and upfront pricing',
        ],
        faqs: [
          {
            question: 'Why does attic mold keep coming back?',
            answer:
              'Almost always because the airflow and moisture were never fixed. We treat the mold and then correct the ventilation and sealing that caused it, which is what keeps it from returning.',
          },
          {
            question: 'Do I need to replace my attic insulation?',
            answer:
              'Only where it is contaminated or soaked. We remove and replace what is affected and leave the rest, so you are not paying for more than the job needs.',
          },
          {
            question: 'How long does attic mold removal take?',
            answer:
              'Most attic jobs are done in a day or two depending on size and severity. We give you a clear timeline with your free quote.',
          },
        ],
        image: 'gallery-attic-mold.jpg',
        imageAlt: 'Mold-stained attic sheathing and rafters before remediation',
      },
      {
        name: 'Basement & Crawlspace Mold',
        description:
          'Damp basements and crawlspaces are where mold loves to grow. We remove it and address the moisture that feeds it.',
        icon: 'droplet',
        bullets: ['Basements and crawlspaces', 'Moisture source review', 'Surface treatment and cleanup'],
        slug: 'basement-crawlspace-mold-removal',
        h1: 'Basement & Crawl Space Mold Removal on Cape Cod',
        metaTitle: 'Basement & Crawl Space Mold Removal | Cape Cod | Behold No Mold',
        metaDescription:
          'Basement and crawl space mold removal across Cape Cod and the South Shore. We remove the mold, dry the space, and address the moisture that feeds it. Free assessment.',
        shortDescription:
          'Damp basements and crawl spaces are where mold loves to grow. We remove it and address the moisture that feeds it.',
        longDescription:
          'Basements and crawl spaces are dark, damp, and poorly ventilated, which makes them one of the most common places mold takes hold. Left alone, it spreads to framing, insulation, and stored belongings, and it affects the air throughout the house. We remove the mold, clean and treat the surfaces, and dry the space, then get to the root of the humidity and water intrusion that caused it. The result is a basement or crawl space that is clean, dry, and far less likely to have a mold problem again. We serve homeowners across Cape Cod and the South Shore, and every job starts with a free assessment.',
        includedItems: [
          'Mold removal from walls, framing, and floors',
          'Cleaning and anti-microbial treatment',
          'Drying and moisture control',
          'Review of water intrusion and humidity sources',
          'Free assessment and upfront pricing',
        ],
        faqs: [
          {
            question: 'What causes mold in a basement or crawl space?',
            answer:
              'Usually standing moisture, high humidity, or water getting in. We remove the mold and then address the source, because treating the surface alone will not keep it away.',
          },
          {
            question: 'Can you get into tight crawl spaces?',
            answer:
              'Yes. Tight, low crawl spaces are routine for us. We come prepared with the right equipment and protective gear to work safely in them.',
          },
          {
            question: 'Will a dehumidifier fix it?',
            answer:
              'A dehumidifier helps control humidity, but it will not remove mold that is already there or stop water getting in. We handle the removal and point you to the right long-term moisture fix.',
          },
        ],
        image: 'gallery-wall-mold.jpg',
        imageAlt: 'Mold at the base of a basement wall',
      },
      {
        name: 'Mold Inspection & Assessment',
        description:
          'A free, no-pressure assessment of your mold issue. We inspect, explain what we find, and give you a clear, fair quote.',
        icon: 'search',
        bullets: ['Free assessment', 'Clear explanation of the problem', 'Honest, upfront pricing'],
        slug: 'mold-inspection',
        h1: 'Mold Inspection & Testing on Cape Cod & the South Shore',
        metaTitle: 'Mold Inspection & Testing on Cape Cod | Behold No Mold',
        metaDescription:
          'Free, no-pressure mold inspection and assessment across Cape Cod and the South Shore. We find the source, explain it plainly, and give an honest quote.',
        shortDescription:
          'A free, no-pressure assessment of your mold issue. We inspect, explain what we find, and give you a clear, fair quote.',
        longDescription:
          'If you can see mold, smell a musty odor, or you have had a leak or a damp spot, it is worth getting looked at before it spreads. We inspect attics, basements, crawl spaces, bathrooms, and anywhere moisture collects, and we take moisture readings to find the hidden source feeding the problem. Then we explain exactly what we find in plain language and give you an honest, upfront quote, with no scare tactics and no pressure. The assessment is free, so you get a clear picture of what is going on and what it will take to fix it. We serve Bourne, Buzzards Bay, and the towns across Cape Cod and the South Shore.',
        includedItems: [
          'Visual inspection of the problem areas',
          'Moisture readings to find the source',
          'Plain-language explanation of the problem',
          'Honest, upfront written quote',
          'Free, with no pressure',
        ],
        faqs: [
          {
            question: 'Is the mold inspection really free?',
            answer:
              'Yes. We inspect the issue, explain what we find, and give you a clear quote at no cost. There is no pressure to book the work with us.',
          },
          {
            question: 'Do you do mold testing?',
            answer:
              'We inspect and take moisture readings to find the source and extent of the problem, which is what most homeowners need to move forward. If lab air sampling is required, we will tell you.',
          },
          {
            question: 'How soon can you come out?',
            answer:
              'Fast. We respond quickly and offer same-day visits for urgent situations across Cape Cod and the South Shore.',
          },
        ],
        image: 'gallery-inspection.jpg',
        imageAlt: 'Technician taking a moisture reading during a mold inspection',
      },
      {
        name: 'Air Sealing & Ventilation',
        description:
          'Mold is a moisture problem. We improve air sealing and ventilation so your home stays dry and healthy long term.',
        icon: 'wind',
        bullets: ['Air sealing', 'Ventilation improvements', 'Healthier indoor air'],
        slug: 'air-sealing-ventilation',
        h1: 'Air Sealing & Ventilation for Mold Control on Cape Cod',
        metaTitle: 'Air Sealing & Ventilation for Mold Control | Behold No Mold',
        metaDescription:
          'Air sealing and ventilation to stop mold at the source across Cape Cod and the South Shore. We control moisture and airflow so mold does not return. Free assessment.',
        shortDescription:
          'Mold is a moisture problem. We improve air sealing and ventilation so your home stays dry and healthy long term.',
        longDescription:
          'Removing mold is only half the job. If the moisture and airflow that caused it are still there, it comes back. We air seal and improve ventilation in attics, crawl spaces, and problem areas so humidity stays under control and the space stays dry. That means sealing the gaps that let warm, damp air collect, and improving airflow so moisture has somewhere to go. It is the difference between a quick surface fix and a long-term solution. We pair this with our remediation work, or handle it on its own, for homes across Cape Cod and the South Shore. Every job starts with a free assessment.',
        includedItems: [
          'Air sealing of gaps and problem areas',
          'Ventilation and airflow improvements',
          'Humidity and moisture control',
          'A long-term fix, not a surface patch',
          'Free assessment and upfront pricing',
        ],
        faqs: [
          {
            question: 'Why does air sealing matter for mold?',
            answer:
              'Mold needs moisture. Sealing the gaps that let warm, damp air collect, and improving airflow, keeps surfaces dry so mold has nothing to grow on.',
          },
          {
            question: 'Can you do this without full remediation?',
            answer:
              'Yes. If you do not have an active mold problem but want to prevent one, or keep one from returning, we can handle the air sealing and ventilation on its own.',
          },
          {
            question: 'Will this help my energy bills too?',
            answer:
              'Often, yes. Better air sealing reduces drafts and the damp air your home has to deal with, which can help comfort and efficiency as well as mold control.',
          },
        ],
        image: 'gallery-ventilation.jpg',
        imageAlt: 'Attic ductwork and ventilation improvements',
      },
      {
        name: 'Demolition & Cleanup',
        description:
          'When materials are too far gone, we handle the demolition and full cleanup, and leave the space ready to restore.',
        icon: 'wrench',
        bullets: ['Removal of affected materials', 'Full site cleanup', 'Ready for restoration'],
        slug: 'mold-demolition-cleanup',
        h1: 'Mold Demolition & Cleanup on Cape Cod & the South Shore',
        metaTitle: 'Mold Demolition & Cleanup on Cape Cod | Behold No Mold',
        metaDescription:
          'Mold demolition and full cleanup across Cape Cod and the South Shore. We remove materials too far gone, clean the space, and leave it ready to restore.',
        shortDescription:
          'When materials are too far gone, we handle the demolition and full cleanup, and leave the space ready to restore.',
        longDescription:
          'Sometimes mold has gone too far for surface treatment, and the affected drywall, insulation, or framing needs to come out. We handle that demolition safely, with containment so the rest of your home stays protected, then remove and dispose of the contaminated materials and clean and sanitize the space. What you are left with is a clean, mold-free foundation that is ready for rebuilding and restoration. We keep the work area sealed and tidy from start to finish, and we serve homes and businesses across Cape Cod and the South Shore. Every job starts with a free assessment and a clear, upfront quote.',
        includedItems: [
          'Safe demolition with full containment',
          'Removal and disposal of affected materials',
          'Cleaning and sanitizing of the space',
          'Left ready for rebuilding and restoration',
          'Free assessment and upfront pricing',
        ],
        faqs: [
          {
            question: 'Do you remove and dispose of the materials?',
            answer:
              'Yes. We bag and remove the contaminated drywall, insulation, and framing, and dispose of it properly so nothing spreads on the way out.',
          },
          {
            question: 'Do you rebuild afterward?',
            answer:
              'We leave the space clean and ready to restore. We focus on the mold work and demolition, and can point you in the right direction for the rebuild.',
          },
          {
            question: 'How do you keep the rest of my home clean?',
            answer:
              'We seal off the work area with containment before any demolition starts, so dust and spores stay contained and the rest of your home is protected.',
          },
        ],
        image: 'gallery-demolition.jpg',
        imageAlt: 'Demolition and removal of mold-damaged materials',
      },
    ],
  },

  /* -- Why choose us -------------------------------------------------------- */
  whyChoose: {
    eyebrow: 'Why Behold No Mold',
    heading: 'WHY HOMEOWNERS CALL US FIRST.',
    subheading:
      'The same things show up in review after review: fast, fair, thorough, and easy to talk to.',
    points: [
      {
        title: 'Same-day, fast response',
        description:
          'Mold does not wait, and neither do we. We respond quickly and offer same-day service for urgent situations.',
        icon: 'bolt',
      },
      {
        title: 'Honest, upfront pricing',
        description:
          'Free assessments and fair quotes with no surprises. Homeowners tell us we beat the other quotes they got.',
        icon: 'tag',
      },
      {
        title: 'Thorough, done right',
        description:
          'We remove mold at the source and treat the space so it does not come back. The job is done when it is actually done.',
        icon: 'shield-check',
      },
      {
        title: 'Clear communication',
        description:
          'You deal with the owners directly and always know what is happening, from the first call to the final walkthrough.',
        icon: 'users',
      },
      {
        title: 'Local and family-run',
        description:
          'Local guys doing local business. We live and work here on the Cape, and we treat your home like our own.',
        icon: 'map-pin',
      },
      {
        title: 'Healthier home, guaranteed',
        description:
          'The goal is simple: cleaner air and a healthier home for your family, with results we stand behind.',
        icon: 'lungs',
      },
    ],
  },

  /* -- Process -------------------------------------------------------------- */
  process: {
    eyebrow: 'How it works',
    heading: 'A CLEAR, SIMPLE PROCESS.',
    subheading: 'No jargon, no runaround. Here is exactly what to expect when you call us.',
    steps: [
      {
        title: 'Free assessment',
        description: 'We inspect the area, find the source, and explain the problem in plain language.',
        icon: 'search',
      },
      {
        title: 'Containment & prep',
        description: 'We seal off the work area and protect the rest of your home before anything starts.',
        icon: 'shield',
      },
      {
        title: 'Remediation & removal',
        description: 'We remove the mold at the source and treat the space so it does not return.',
        icon: 'spray',
      },
      {
        title: 'Air sealing & ventilation',
        description: 'We address the moisture and airflow that let mold grow in the first place.',
        icon: 'wind',
      },
      {
        title: 'Final walkthrough',
        description: 'We clean up, walk the job with you, and leave you with a healthier home.',
        icon: 'check-circle',
      },
    ],
  },

  /* -- Gallery / recent work ------------------------------------------------ */
  // Images are placeholders until the client sends real job photos. Each item
  // renders a labelled placeholder now; set `image` to a filename in
  // src/assets/images to swap in the real photo (no other change needed).
  gallery: {
    eyebrow: 'Our work',
    heading: 'RECENT JOBS.',
    subheading: 'Real mold remediation work from homes across Cape Cod and the South Shore.',
    note: 'Job photos coming soon. Share your best before-and-after shots to feature here.',
    items: [
      { image: 'gallery-attic-mold.jpg', alt: 'Mold-stained attic sheathing before remediation', tag: 'Attic', caption: 'Attic mold, before' },
      { image: 'gallery-attic-insulation.jpg', alt: 'Fresh insulation after attic remediation', tag: 'Attic', caption: 'Remediated and re-insulated' },
      { image: 'gallery-wall-mold.jpg', alt: 'Mold at the base of an interior wall', tag: 'Mold Damage', caption: 'Mold found at the wall' },
      { image: 'gallery-ventilation.jpg', alt: 'Attic ductwork and ventilation work', tag: 'Ventilation', caption: 'Air sealing and ventilation' },
      { image: 'gallery-inspection.jpg', alt: 'Technician using a moisture meter on site', tag: 'Inspection', caption: 'On-site moisture testing' },
      { image: 'gallery-finished.jpg', alt: 'Clean, finished room after remediation', tag: 'Finished', caption: 'Clean, healthier space' },
    ],
  },

  /* -- Reviews -------------------------------------------------------------- */
  // Rating/count are the REAL public Google values (verified Nov 2026). The
  // quotes below are real Google reviews, lightly trimmed, attributed by first
  // name + initial. `arePlaceholders: false` => aggregateRating is emitted in
  // JSON-LD.
  reviews: {
    eyebrow: 'Reviews',
    heading: 'REAL STORIES FROM REAL CUSTOMERS.',
    subheading: 'Rated 5.0 from 57 reviews on Google.',
    googleReviewUrl: 'https://share.google/QtRr3LUjgMXUQfRTa',
    platformLabel: 'Google',
    rating: 5.0,
    count: 57,
    arePlaceholders: false,
    items: [
      {
        name: 'Kim P.',
        stars: 5,
        quote:
          'Paul, the owner, is one of the nicest, most prompt, thorough, and communicative people I have worked with. He had the best price for the job, came out, and worked hard removing the mold in our attic. I would highly recommend them.',
        location: 'West Barnstable, MA',
        source: 'Google',
      },
      {
        name: 'Lisa B.',
        stars: 5,
        quote:
          'Five-star service from start to finish. Behold No Mold gave an incredibly quick response when I reached out about a mold issue. Paul was professional, highly responsive, and communicative through the demolition and cleanup.',
        location: 'Harwich Port, MA',
        source: 'Google',
      },
      {
        name: 'Ali M.',
        stars: 5,
        quote:
          'Paul provided excellent service at a great price. Our attic mold problem is completely taken care of, and we now have peace of mind knowing our children can have a healthier home.',
        location: 'Cape Cod, MA',
        source: 'Google',
      },
    ],
  },

  /* -- Service area --------------------------------------------------------- */
  serviceArea: {
    eyebrow: 'Where we work',
    heading: 'SERVING CAPE COD & THE SOUTH SHORE.',
    subheading:
      'Based in Bourne and covering the towns across the Cape and the South Shore of Massachusetts.',
    towns: [
      'Bourne',
      'Buzzards Bay',
      'Sandwich',
      'Falmouth',
      'Mashpee',
      'Barnstable',
      'West Barnstable',
      'Hyannis',
      'Yarmouth',
      'Dennis',
      'Harwich',
      'Plymouth',
      'Wareham',
      'Marion',
    ],
    note: 'Do not see your town? Give us a call. If you are on the Cape or the South Shore, we can help.',
    mapEmbedSrc: 'https://www.google.com/maps?q=Buzzards+Bay,+MA&z=9&output=embed',
  },

  /* -- FAQ ------------------------------------------------------------------ */
  faq: {
    eyebrow: 'Questions',
    heading: 'FREQUENTLY ASKED QUESTIONS.',
    subheading: 'Straight answers to the questions we hear most.',
    items: [
      {
        question: 'Is the assessment really free?',
        answer:
          'Yes. We come out, inspect the mold issue, explain what we find, and give you a clear, fair quote at no cost and with no pressure.',
      },
      {
        question: 'How fast can you come out?',
        answer:
          'Fast. We respond quickly and offer same-day service for urgent situations. Call us and we will get you on the schedule right away.',
      },
      {
        question: 'Do you handle attic and basement mold?',
        answer:
          'Those are our most common jobs. We remediate mold on attic sheathing and framing, in basements and crawlspaces, and anywhere else it has taken hold.',
      },
      {
        question: 'Will the mold come back after you treat it?',
        answer:
          'Mold is a moisture problem. We remove it at the source and address the air sealing and ventilation that let it grow, so your home stays dry and healthy.',
      },
      {
        question: 'What areas do you serve?',
        answer:
          'We are based in Buzzards Bay and serve Cape Cod and the South Shore, including Bourne, Sandwich, Falmouth, Mashpee, Barnstable, Plymouth, Wareham, and the surrounding towns.',
      },
      {
        question: 'How much does mold removal cost?',
        answer:
          'Every job is different, so pricing depends on the size and severity of the problem. That is why the assessment is free: you get an honest, upfront quote before any work begins.',
      },
    ],
  },

  /* -- Offer ---------------------------------------------------------------- */
  offer: {
    enabled: true,
    badge: 'New customers',
    text: 'Get 10% off your first mold removal service.',
    finePrint: 'Mention this offer when you request your assessment. Cannot be combined with other discounts.',
  },

  /* -- Contact section / final CTA (phone-first, no form) ------------------- */
  contactSection: {
    eyebrow: 'Get in touch',
    heading: 'GET YOUR FREE',
    headingAccent: 'MOLD ASSESSMENT.',
    body:
      'Tell us about your mold issue and we will set up your free assessment and a clear, fair quote. Prefer to talk? Call us anytime, and same-day service is available for urgent situations.',
    callLabel: 'Or call us directly',
    leadForm: {
      formId: '716af00c-4f81-4f8b-8530-5524dabc432a',
      label: 'Request your free assessment',
    },
  },

  /* -- Analytics ------------------------------------------------------------ */
  analytics: {
    ga4MeasurementId: 'G-XXXXXXXXXX', // TODO(client): real GA4 id, wired via Zaraz
  },

  /* -- SEO ------------------------------------------------------------------ */
  seo: {
    siteUrl: 'https://beholdnomold.com',
    title: 'Behold No Mold | Mold Remediation on Cape Cod & the South Shore',
    description:
      'Fast, thorough mold removal for attics, basements, and homes across Cape Cod and the South Shore. Free assessments, honest pricing, same-day service. Rated 5.0 on Google.',
    locale: 'en_US',
    ogImage: '/og-image.jpg',
    pages: {
      home: {
        title: 'Behold No Mold | Mold Remediation on Cape Cod & the South Shore',
        description:
          'Local, family-run mold remediation in Buzzards Bay, MA. Attic, basement, and whole-home mold removal. Free assessment and same-day service. Rated 5.0 on Google.',
      },
      services: {
        title: 'Mold Removal Services on Cape Cod & the South Shore | Behold No Mold',
        description:
          'Attic, basement, and whole-home mold removal, inspection, air sealing, and demolition across Cape Cod and the South Shore. Free assessment and honest, upfront pricing.',
      },
      'service-areas': {
        title: 'Service Areas | Mold Removal on Cape Cod & the South Shore',
        description:
          'Behold No Mold serves Bourne, Buzzards Bay, Sandwich, Falmouth, Barnstable, Plymouth, and the towns across Cape Cod and the South Shore. Find your town for local mold removal.',
      },
      gallery: {
        title: 'Our Work | Mold Removal Before & After | Behold No Mold',
        description:
          'Real mold remediation jobs from attics, basements, and homes across Cape Cod and the South Shore. See the work that earned us a 5.0 rating on Google.',
      },
      reviews: {
        title: 'Reviews | Rated 5.0 on Google | Behold No Mold',
        description:
          'Read why Cape Cod and South Shore homeowners rate Behold No Mold 5.0 from 57 reviews on Google. Fast, fair, thorough mold removal you can trust.',
      },
      about: {
        title: 'About Behold No Mold | Local, Family-Run Mold Remediation',
        description:
          'Behold No Mold is a local, family-run mold remediation company on Cape Cod. Deal with the owners directly, get honest pricing, and a healthier home. Rated 5.0 on Google.',
      },
      contact: {
        title: 'Contact Us | Free Mold Assessment | Behold No Mold',
        description:
          'Request your free mold assessment or call Behold No Mold directly. Fast, same-day response across Cape Cod and the South Shore. Honest, upfront quotes.',
      },
      resources: {
        title: 'Mold Resources & Guides | Behold No Mold',
        description:
          'Plain-English guides to mold on Cape Cod: how to spot it, what causes attic and basement mold, whether black mold is dangerous, and how to keep it from coming back.',
      },
      pricing: {
        title: 'Mold Removal Cost on Cape Cod | Pricing | Behold No Mold',
        description:
          'What affects the cost of mold removal on Cape Cod, what every quote includes, and why the assessment is always free. Honest, upfront pricing with no surprises.',
      },
      privacy: {
        title: 'Privacy Policy | Behold No Mold',
        description: 'How Behold No Mold collects, uses, and protects your information.',
      },
      terms: {
        title: 'Terms of Service | Behold No Mold',
        description: 'The terms that apply to the Behold No Mold website.',
      },
      '404': {
        title: 'Page Not Found | Behold No Mold',
        description: 'The page you were looking for could not be found.',
      },
    },
  },

  /* -- Privacy -------------------------------------------------------------- */
  privacy: {
    lastUpdated: '24 November 2026',
    entity: 'Behold No Mold',
    contactEmail: 'beholdnomold@gmail.com',
  },

  /* -- Local service-area pages (/service-areas/<slug>/) -------------------- */
  // One page per town, each with a genuinely distinct intro so they read as
  // local, not thin duplicates. H1 = "Mold Removal in <Town>, MA".
  areaPages: {
    eyebrow: 'Service areas',
    heading: 'MOLD REMOVAL ACROSS CAPE COD & THE SOUTH SHORE.',
    subheading:
      'Based in Bourne and covering the towns across the Cape and the South Shore. Find your town for local, same-day mold removal.',
    intro:
      'We are a local, family-run team, so no town on this list is more than a short drive away. Pick your town to see how we handle mold where you live.',
    items: [
      {
        name: 'Bourne',
        slug: 'bourne',
        metaTitle: 'Mold Removal in Bourne, MA | Behold No Mold',
        metaDescription:
          'Local mold removal and remediation in Bourne, MA. Attic, basement, and whole-home mold handled fast by the team based right here. Free assessment.',
        h1: 'Mold Removal in Bourne, MA',
        intro: [
          'Bourne is our home base, so when you call us for mold removal here you get the fastest response we offer anywhere. We know the housing across the village neighborhoods, from the older homes near the Cape Cod Canal to the newer builds off Route 28, and we know how the damp air coming off the water finds its way into attics and basements.',
          'Whether it is mold on attic sheathing, a musty basement, or a spot you found after a leak, we come out fast, inspect it properly, and give you an honest quote at no cost. Being local means we treat your home the way we treat our neighbors, because that is exactly what you are.',
        ],
        nearby: ['Buzzards Bay', 'Sandwich', 'Wareham', 'Falmouth'],
        localNote:
          'Homes near the Cape Cod Canal deal with constant coastal humidity, which makes attics and crawl spaces prone to mold.',
      },
      {
        name: 'Buzzards Bay',
        slug: 'buzzards-bay',
        metaTitle: 'Mold Removal in Buzzards Bay, MA | Behold No Mold',
        metaDescription:
          'Mold removal in Buzzards Bay, MA, from the team based right in the village. Fast response for attic, basement, and crawl-space mold. Free assessment.',
        h1: 'Mold Removal in Buzzards Bay, MA',
        intro: [
          'Buzzards Bay is right where we work from, on the mainland side of the Cape Cod Canal, so a mold problem here gets our quickest turnaround. The older homes and cottages around the village hold moisture the way waterfront properties always do, and poorly ventilated attics are where we find mold most often.',
          'We remove the mold at its source, treat the space, and fix the airflow that let it grow, so it does not just come back next season. Every job starts with a free assessment and a clear, upfront price.',
        ],
        nearby: ['Bourne', 'Wareham', 'Marion', 'Sandwich'],
        localNote:
          'Waterfront and canal-side cottages in Buzzards Bay are especially prone to damp basements and attic mold.',
      },
      {
        name: 'Sandwich',
        slug: 'sandwich',
        metaTitle: 'Mold Removal in Sandwich, MA | Behold No Mold',
        metaDescription:
          'Mold removal and remediation in Sandwich, MA. We treat attic, basement, and crawl-space mold in historic and newer homes alike. Free assessment.',
        h1: 'Mold Removal in Sandwich, MA',
        intro: [
          'Sandwich is the oldest town on Cape Cod, and its historic homes are beautiful but they come with age: older framing, tight crawl spaces, and attics that were never built for modern ventilation. That combination is exactly where mold takes hold.',
          'We have treated mold in everything from antique capes to newer homes in Forestdale and East Sandwich. We find the source, remove the mold, and correct the moisture problem, with a free assessment up front and honest pricing.',
        ],
        nearby: ['Bourne', 'Barnstable', 'Mashpee', 'Falmouth'],
        localNote:
          "Sandwich's historic homes often have original framing and poor attic ventilation, a common recipe for mold.",
      },
      {
        name: 'Falmouth',
        slug: 'falmouth',
        metaTitle: 'Mold Removal in Falmouth, MA | Behold No Mold',
        metaDescription:
          'Mold removal in Falmouth, MA, for year-round and seasonal homes. Attic, basement, and crawl-space mold treated at the source. Free assessment.',
        h1: 'Mold Removal in Falmouth, MA',
        intro: [
          "Falmouth's mix of year-round homes and seasonal properties keeps us busy. Summer homes that sit closed up for months, waterfront cottages near Woods Hole and the Vineyard Sound, and older houses in the village all share one thing: moisture that leads to mold when a house is not breathing.",
          'We remove mold from attics, basements, and crawl spaces across Falmouth, treat the surfaces, and fix the ventilation so the problem stays gone. The assessment is always free and there is never any pressure.',
        ],
        nearby: ['Mashpee', 'Bourne', 'Sandwich'],
        localNote:
          'Seasonal homes closed up over the winter are a frequent source of mold calls in Falmouth.',
      },
      {
        name: 'Mashpee',
        slug: 'mashpee',
        metaTitle: 'Mold Removal in Mashpee, MA | Behold No Mold',
        metaDescription:
          'Mold removal in Mashpee, MA, for newer developments and older homes alike. Attic and crawl-space mold handled fast. Free, no-pressure assessment.',
        h1: 'Mold Removal in Mashpee, MA',
        intro: [
          'Mashpee has grown fast, with newer developments sitting alongside older homes near the ponds and the shoreline. Even newer construction is not immune to mold when attic ventilation is off or a crawl space stays damp.',
          'We handle mold removal throughout Mashpee, from New Seabury to the neighborhoods around Mashpee Commons, and we always start with a free, no-pressure assessment and an honest quote.',
        ],
        nearby: ['Falmouth', 'Barnstable', 'Sandwich'],
        localNote:
          "Homes near Mashpee's ponds and wetlands often carry higher humidity that encourages mold growth.",
      },
      {
        name: 'Barnstable',
        slug: 'barnstable',
        metaTitle: 'Mold Removal in Barnstable, MA | Behold No Mold',
        metaDescription:
          'Mold removal across Barnstable, MA, and its villages. Attic, basement, and whole-home remediation from a local, family-run team. Free assessment.',
        h1: 'Mold Removal in Barnstable, MA',
        intro: [
          'Barnstable is the largest town on the Cape, covering seven villages, so mold shows up in every kind of home here: historic houses on the north side, dense neighborhoods around Hyannis, and everything in between. Wherever moisture collects, mold follows.',
          'We cover all of Barnstable for mold removal and remediation, find the real source of the problem rather than just the surface, and give you an honest quote at no cost.',
        ],
        nearby: ['Hyannis', 'West Barnstable', 'Yarmouth', 'Mashpee'],
        localNote:
          'With seven villages and a wide range of housing ages, Barnstable sees everything from attic mold to damp basements.',
      },
      {
        name: 'West Barnstable',
        slug: 'west-barnstable',
        metaTitle: 'Mold Removal in West Barnstable, MA | Behold No Mold',
        metaDescription:
          'Mold removal in West Barnstable, MA. Attic sheathing mold and damp crawl spaces treated at the source by a 5.0-rated local team. Free assessment.',
        h1: 'Mold Removal in West Barnstable, MA',
        intro: [
          'West Barnstable is a quieter, more wooded part of town, with older homes set back among the trees. Shade and tree cover keep roofs damp longer, and that lingering moisture is what feeds attic mold on the sheathing above.',
          'This is the kind of job we do most: treating mold on attic framing, clearing out ruined insulation, and correcting the airflow. One of our 5.0 Google reviews is from a West Barnstable homeowner, and every job here starts with a free assessment.',
        ],
        nearby: ['Barnstable', 'Sandwich', 'Hyannis'],
        localNote:
          'Tree-shaded roofs in West Barnstable stay damp longer, which drives mold on attic sheathing.',
      },
      {
        name: 'Hyannis',
        slug: 'hyannis',
        metaTitle: 'Mold Removal in Hyannis, MA | Behold No Mold',
        metaDescription:
          'Mold removal in Hyannis, MA, for homes, rentals, and small businesses. Fast, discreet remediation that works around your schedule. Free assessment.',
        h1: 'Mold Removal in Hyannis, MA',
        intro: [
          'Hyannis is the busy heart of the Cape, with a dense mix of year-round homes, rentals, and small commercial buildings. Rental turnover, older housing, and high occupancy mean moisture problems can go unnoticed until mold has already spread.',
          'We remediate mold for homeowners, landlords, and businesses across Hyannis, working around your schedule to keep disruption low, with a free assessment and upfront pricing on every job.',
        ],
        nearby: ['Barnstable', 'Yarmouth', 'West Barnstable'],
        localNote:
          'Rentals and older multi-unit homes in Hyannis often hide moisture problems until mold appears.',
      },
      {
        name: 'Yarmouth',
        slug: 'yarmouth',
        metaTitle: 'Mold Removal in Yarmouth, MA | Behold No Mold',
        metaDescription:
          'Mold removal in Yarmouth, MA, from the bayside to the sound. Damp crawl spaces and attic mold treated at the source. Free assessment.',
        h1: 'Mold Removal in Yarmouth, MA',
        intro: [
          'Yarmouth stretches from the bayside in the north to the sound in the south, with dense neighborhoods along the Route 28 corridor. Homes here face moisture from both coasts, and the older cottages and ranches are prone to damp crawl spaces and attic mold.',
          'We cover all of Yarmouth, from Yarmouth Port to West and South Yarmouth, removing mold at the source and fixing what caused it so it does not return. The assessment is free.',
        ],
        nearby: ['Barnstable', 'Dennis', 'Hyannis'],
        localNote:
          'Yarmouth homes sit between two coastlines, so damp crawl spaces and attic mold are common.',
      },
      {
        name: 'Dennis',
        slug: 'dennis',
        metaTitle: 'Mold Removal in Dennis, MA | Behold No Mold',
        metaDescription:
          'Mold removal in Dennis, MA, for year-round homes and seasonal rentals. Attic and basement mold treated and ventilation corrected. Free assessment.',
        h1: 'Mold Removal in Dennis, MA',
        intro: [
          'Dennis runs from Cape Cod Bay down to Nantucket Sound, and like much of the mid-Cape it is full of summer homes and rentals that sit empty and closed up for long stretches. A house that cannot breathe is a house that grows mold.',
          'We handle mold removal across all the Dennis villages, treat the space, and correct the ventilation, so your home or rental is healthy for the next season. Free assessment and an honest quote, every time.',
        ],
        nearby: ['Yarmouth', 'Harwich', 'Barnstable'],
        localNote:
          'Closed-up summer rentals in Dennis are a frequent source of attic and basement mold.',
      },
      {
        name: 'Harwich',
        slug: 'harwich',
        metaTitle: 'Mold Removal in Harwich, MA | Behold No Mold',
        metaDescription:
          'Mold removal in Harwich, MA, including Harwich Port. Damp basements and crawl spaces treated at the moisture source by a 5.0-rated team. Free assessment.',
        h1: 'Mold Removal in Harwich, MA',
        intro: [
          'Harwich sits amid ponds and cranberry bogs, which means plenty of groundwater and humidity for the homes nearby. From Harwich Port to the neighborhoods around the ponds, damp basements and crawl spaces are a regular call for us.',
          'We remove the mold, dry and treat the space, and get to the moisture source feeding it. One of our 5.0 reviews comes from a Harwich Port homeowner, and every job starts with a free assessment.',
        ],
        nearby: ['Dennis', 'Yarmouth', 'Barnstable'],
        localNote:
          "Homes near Harwich's ponds and bogs sit on damp ground that encourages basement and crawl-space mold.",
      },
      {
        name: 'Plymouth',
        slug: 'plymouth',
        metaTitle: 'Mold Removal in Plymouth, MA | Behold No Mold',
        metaDescription:
          'Mold removal in Plymouth, MA, for historic and newer homes across the South Shore. Attic, basement, and crawl-space mold handled. Free assessment.',
        h1: 'Mold Removal in Plymouth, MA',
        intro: [
          'Plymouth is where the South Shore meets the Cape, a large town with everything from historic colonial homes downtown to newer developments inland and cottages along the shore. That range of housing ages and a lot of coastline add up to a lot of mold calls.',
          'We cross the canal regularly to serve Plymouth, removing mold from attics, basements, and crawl spaces, treating the surfaces, and fixing the moisture source, with a free assessment and a clear, upfront price.',
        ],
        nearby: ['Wareham', 'Bourne', 'Sandwich'],
        localNote:
          "Plymouth's older colonial-era homes and coastal properties are both prone to moisture and mold.",
      },
      {
        name: 'Wareham',
        slug: 'wareham',
        metaTitle: 'Mold Removal in Wareham, MA | Behold No Mold',
        metaDescription:
          'Mold removal in Wareham, MA, including Onset. Fast response from nearby Bourne for waterfront damp, attic, and basement mold. Free assessment.',
        h1: 'Mold Removal in Wareham, MA',
        intro: [
          'Wareham sits at the top of Buzzards Bay with miles of waterfront and the village of Onset, so damp air and high water tables are a fact of life here. Waterfront cottages and older year-round homes both deal with moisture that leads to mold in basements and attics.',
          'We are just across the way in Bourne, so Wareham gets a fast response. We remove the mold, treat the space, and fix the moisture source, starting with a free assessment and honest pricing.',
        ],
        nearby: ['Bourne', 'Marion', 'Plymouth'],
        localNote:
          'Waterfront homes in Wareham and Onset face constant damp air and high water tables that feed mold.',
      },
      {
        name: 'Marion',
        slug: 'marion',
        metaTitle: 'Mold Removal in Marion, MA | Behold No Mold',
        metaDescription:
          'Mold removal in Marion, MA, for historic waterfront homes around Sippican Harbor. Attic and basement mold treated at the source. Free assessment.',
        h1: 'Mold Removal in Marion, MA',
        intro: [
          'Marion is a classic South Coast harbor town, with historic sea-captain homes and waterfront properties around Sippican Harbor. Beautiful old houses and salt air are a combination that keeps attic and basement mold a recurring issue.',
          'We serve Marion from nearby Bourne, removing mold at the source and correcting the ventilation that let it grow. Every job starts with a free, no-pressure assessment.',
        ],
        nearby: ['Wareham', 'Bourne'],
        localNote:
          "Marion's historic waterfront homes and salt air make attic and basement mold a recurring problem.",
      },
    ],
  },

  /* -- Resources / guides (/resources/<slug>/) ----------------------------- */
  resources: {
    eyebrow: 'Resources',
    heading: 'MOLD, EXPLAINED SIMPLY.',
    subheading:
      'Plain-English guides to spotting, understanding, and preventing mold in a Cape Cod home. No jargon, no scare tactics.',
    items: [
      {
        slug: 'how-to-tell-if-you-have-mold',
        title: 'How to Tell If You Have Mold in Your Home',
        excerpt:
          'The signs of a hidden mold problem go beyond what you can see. Here is what to look, smell, and feel for before it spreads.',
        metaTitle: 'How to Tell If You Have Mold in Your Home | Behold No Mold',
        metaDescription:
          'The signs of mold go beyond visible stains: musty smells, allergy symptoms, and past leaks all point to a hidden problem. A plain-English guide from Cape Cod remediation pros.',
        updated: 'November 2026',
        readMinutes: 4,
        intro:
          'Mold does not always announce itself. By the time you can see it, it has often been growing for a while behind the scenes. Here is how to catch it early, using nothing more than your eyes, your nose, and a little knowledge of where it likes to hide.',
        sections: [
          {
            heading: 'Trust your nose first',
            paragraphs: [
              'A musty, earthy, or damp smell is usually the first sign of mold, and often it shows up before anything is visible. That smell is the gas that active mold gives off as it grows. If a room, a closet, a basement, or your whole house smells musty, especially after rain or when the heat kicks on, there is a good chance mold is growing somewhere out of sight.',
            ],
          },
          {
            heading: 'Know where it hides',
            paragraphs: [
              'Mold needs moisture and darkness, so it gravitates to the parts of a home that stay damp and out of view. On Cape Cod, the usual suspects are attics, basements, and crawl spaces.',
            ],
            bullets: [
              'Attic sheathing and rafters, especially with poor ventilation',
              'Basement walls, floors, and anything stored against them',
              'Crawl spaces with bare earth or standing moisture',
              'Under sinks, behind toilets, and around tubs and showers',
              'Around windows that sweat, and on exterior walls behind furniture',
            ],
          },
          {
            heading: 'Watch for the physical signs',
            paragraphs: [
              'Beyond smell, look for discoloration: black, green, white, or grey patches and speckling on walls, ceilings, wood, or insulation. Peeling paint, bubbling, warping, or water stains point to the moisture that mold needs. Condensation on windows and walls is another clue that your humidity is high enough to feed it.',
            ],
          },
          {
            heading: 'Notice how you feel',
            paragraphs: [
              'Mold affects the air you breathe. If you or your family have unexplained allergy-like symptoms, a stuffy nose, coughing, itchy eyes, or headaches that ease when you leave the house and come back when you return, poor indoor air quality from mold could be the reason.',
            ],
          },
          {
            heading: 'When to get it looked at',
            paragraphs: [
              'If you can see mold, smell it, or you have had a leak, a flood, or a damp spot that never fully dried, it is worth having it inspected before it spreads. The sooner it is handled, the smaller and less expensive the job. Our assessment is free, so getting a clear answer costs you nothing.',
            ],
          },
        ],
      },
      {
        slug: 'attic-mold-causes-and-fixes',
        title: 'Attic Mold on Cape Cod: Causes and How to Fix It',
        excerpt:
          'Attics are the number-one place we find mold on the Cape. Here is why it happens, and what actually keeps it from coming back.',
        metaTitle: 'Attic Mold on Cape Cod: Causes & Fixes | Behold No Mold',
        metaDescription:
          'Why attic mold is so common on Cape Cod, from poor ventilation to roof leaks and rising damp air, and the fixes that actually keep it from returning.',
        updated: 'November 2026',
        readMinutes: 5,
        intro:
          'Attic mold is the most common job we do. The attic is the perfect storm for it: warm, damp air rising from below, a cold roof deck above, and often not enough airflow to carry the moisture away. Here is what causes it and, more importantly, what actually fixes it for good.',
        sections: [
          {
            heading: 'Why attics grow mold',
            paragraphs: [
              'Mold needs moisture, and attics collect it from several directions at once. In the colder months, warm humid air from your living space rises and leaks into the attic, then hits the cold underside of the roof and condenses into water on the sheathing. Add poor ventilation, which traps that moisture instead of letting it escape, and mold has everything it needs.',
            ],
            bullets: [
              'Poor or blocked attic ventilation',
              'Warm, moist air leaking up from the house below',
              'Roof leaks and flashing failures',
              'Bathroom or dryer vents that dump into the attic instead of outside',
              'Missing or compressed insulation that lets heat and moisture through',
            ],
          },
          {
            heading: 'Why it keeps coming back',
            paragraphs: [
              'Here is the part most people miss: scrubbing or painting over attic mold does nothing if the moisture and airflow are never fixed. The mold comes back because the conditions that created it are still there. That is why a real fix has two halves, removing what is there and correcting what caused it.',
            ],
          },
          {
            heading: 'How we fix it for good',
            paragraphs: [
              'We treat the mold on the sheathing and rafters, remove insulation that is contaminated or soaked, and then correct the root cause. That means improving ventilation so the attic can breathe, air sealing the gaps that let warm damp air rise up from the house, and making sure vents actually exhaust to the outside.',
            ],
            bullets: [
              'Treat and remove mold from sheathing and framing',
              'Remove and replace contaminated insulation',
              'Improve attic ventilation and airflow',
              'Air seal the gaps feeding moisture up from below',
              'Redirect bathroom and dryer vents to the exterior',
            ],
          },
          {
            heading: 'Why it matters',
            paragraphs: [
              'A mold-free, well-ventilated attic protects your roof structure, keeps your insulation working, and improves the air that circulates down into the rest of your home. Left alone, attic mold can weaken the wood it grows on and quietly affect your indoor air quality for years. If you have seen dark staining on your attic sheathing, it is worth a free look.',
            ],
          },
        ],
      },
      {
        slug: 'is-black-mold-dangerous',
        title: 'Is Black Mold Dangerous? What Cape Cod Homeowners Should Know',
        excerpt:
          'Black mold gets a scary reputation. Here is a calm, honest look at the real risks and what to do about it.',
        metaTitle: 'Is Black Mold Dangerous? An Honest Guide | Behold No Mold',
        metaDescription:
          'A calm, honest look at black mold: what it is, the real health risks, and what to do if you find it in your home. No scare tactics, from Cape Cod remediation pros.',
        updated: 'November 2026',
        readMinutes: 4,
        intro:
          'Few words worry homeowners more than black mold. The internet is full of alarming claims, so here is a straight answer: black mold is worth taking seriously and removing properly, but it is not a reason to panic. Here is what actually matters.',
        sections: [
          {
            heading: 'What black mold actually is',
            paragraphs: [
              'Black mold is a general term people use for dark-colored molds, most often the type known as Stachybotrys, which tends to grow on damp materials like drywall, wood, and insulation that have stayed wet. Plenty of other molds look dark too. The color alone does not tell you exactly what you are dealing with, but any mold growing indoors on a damp surface should be removed.',
            ],
          },
          {
            heading: 'The real health picture',
            paragraphs: [
              'For most people, mold exposure causes allergy-type symptoms: a stuffy or runny nose, coughing, sneezing, itchy eyes, and irritation of the throat and lungs. People with asthma, allergies, weakened immune systems, or respiratory conditions, along with infants and the elderly, can be more sensitive and react more strongly. The practical takeaway is simple: you do not want mold growing in the air you breathe every day, regardless of its exact species.',
            ],
          },
          {
            heading: 'What not to do',
            paragraphs: [
              'Do not grab a spray bottle of bleach and start scrubbing a large patch of mold yourself. Disturbing it releases spores into the air, and bleach does not reliably kill mold on porous surfaces like wood and drywall, it just lightens the color. You can end up spreading the problem and breathing in more than you started with.',
            ],
          },
          {
            heading: 'The right way to handle it',
            paragraphs: [
              'Larger areas of mold should be removed with proper containment so spores do not spread to the rest of the home, the affected materials cleaned or removed, and the moisture source fixed so it does not return. That is exactly what professional remediation does. If you have found a dark patch of mold and you are not sure how serious it is, the safe move is to leave it undisturbed and have it assessed. Our assessment is free and there is no pressure.',
            ],
          },
        ],
      },
      {
        slug: 'what-does-mold-removal-cost',
        title: 'What Does Mold Removal Cost?',
        excerpt:
          'There is no single price for mold removal, but there is a clear set of things that decide it. Here is how to think about the cost.',
        metaTitle: 'What Does Mold Removal Cost? | Behold No Mold',
        metaDescription:
          'Mold removal cost depends on size, severity, location, and whether materials need to come out. Here is how pricing works and why a free assessment gives you a real number.',
        updated: 'November 2026',
        readMinutes: 4,
        intro:
          'It is the first question almost everyone asks, and the honest answer is that it depends. No two mold problems are the same, so a trustworthy price comes from looking at the actual job, not a number pulled from the air. Here is what goes into it.',
        sections: [
          {
            heading: 'What drives the price',
            paragraphs: [
              'A few straightforward factors decide what a mold job costs. Understanding them helps you know whether a quote is fair.',
            ],
            bullets: [
              'The size of the affected area, a small closet versus a whole attic',
              'How severe it is and how deep into the materials it has gone',
              'Where it is, an open basement is easier to work in than a tight crawl space',
              'Whether materials like drywall or insulation have to be removed',
              'What caused it, and the ventilation or moisture work needed to stop it returning',
            ],
          },
          {
            heading: 'Why the cheapest quote is not always the deal',
            paragraphs: [
              'A low price that only treats the surface and skips the moisture problem is not a bargain, because the mold comes back and you pay again. A fair quote covers the full job: removing the mold, treating the space, and fixing the cause. Homeowners regularly tell us we came in below the other quotes they got while still doing the complete job, which is the combination you actually want.',
            ],
          },
          {
            heading: 'Why we assess for free',
            paragraphs: [
              'Because the price depends on the specifics, we come out, inspect the problem, find the source, and give you an honest, written quote at no cost. You get a real number for your actual situation, not a vague range, and there is no pressure to book the work with us. For a fuller breakdown of what affects the cost and what every quote includes, see our pricing page.',
            ],
          },
        ],
      },
      {
        slug: 'how-to-prevent-mold-coastal-home',
        title: 'How to Prevent Mold in a Coastal Home',
        excerpt:
          'Living near the water means living with humidity. These habits keep that moisture from turning into a mold problem.',
        metaTitle: 'How to Prevent Mold in a Coastal Home | Behold No Mold',
        metaDescription:
          'Practical ways to keep mold out of a Cape Cod home: control humidity, ventilate, fix leaks fast, and watch the high-risk spots. A prevention guide from local pros.',
        updated: 'November 2026',
        readMinutes: 5,
        intro:
          'On Cape Cod, damp air comes with the territory. You cannot change the weather, but you can keep that moisture from settling into your home and feeding mold. These are the habits and fixes that make the biggest difference.',
        sections: [
          {
            heading: 'Control the humidity',
            paragraphs: [
              'Mold needs moisture in the air to thrive, and coastal homes run humid. Keeping indoor humidity in a healthy range, roughly between 30 and 50 percent, takes away the conditions mold needs. A dehumidifier in a damp basement or crawl space is one of the most effective tools you have, and in summer your air conditioning helps pull moisture out of the air too.',
            ],
          },
          {
            heading: 'Let the house breathe',
            paragraphs: [
              'Stagnant, trapped air holds moisture against surfaces. Good ventilation moves it out before it can condense and collect.',
            ],
            bullets: [
              'Run bathroom exhaust fans during and after showers',
              'Vent the clothes dryer and kitchen to the outside, never into the attic',
              'Make sure attic vents are clear and working',
              'Open windows on dry days to let damp rooms air out',
            ],
          },
          {
            heading: 'Fix water fast',
            paragraphs: [
              'Mold can take hold within a day or two of a surface staying wet, so speed matters. Repair roof and plumbing leaks as soon as you find them, dry out any spill or flood quickly and thoroughly, and keep an eye on the spots where water tends to sneak in, around windows, under sinks, and along basement walls.',
            ],
          },
          {
            heading: 'Mind the seasonal home',
            paragraphs: [
              'A house that sits closed up for months is a classic mold setup, which is why seasonal homes on the Cape see so much of it. If a property will be empty for a stretch, leave it able to manage moisture: set a dehumidifier or keep the HVAC running on a schedule, and have someone check on it. A little airflow and humidity control over the off-season prevents a big remediation bill in the spring.',
            ],
          },
          {
            heading: 'Catch it early',
            paragraphs: [
              'Prevention also means paying attention. A quick look at your attic, basement, and crawl space a couple of times a year will catch a small problem before it becomes a big one. If you spot staining or smell that telltale musty odor, get it looked at. Our assessment is free, and catching mold early is always cheaper than catching it late.',
            ],
          },
        ],
      },
    ],
  },

  /* -- Pricing (/pricing/) -------------------------------------------------- */
  // No invented dollar figures on a live client site: this page explains what
  // drives the cost and the free-quote model. TODO(client): add confirmed price
  // ranges here if the client wants them shown.
  pricing: {
    eyebrow: 'Pricing',
    heading: 'HONEST, UPFRONT',
    subheading:
      'Mold removal is priced to the job, not from a chart. Here is exactly what affects the cost, what every quote includes, and why the assessment is always free.',
    intro: [
      'The honest answer to "what does mold removal cost" is that it depends on the job, because no two mold problems are the same. A small spot in a closet and a whole mold-covered attic are very different pieces of work, and a fair price reflects that.',
      'So instead of a one-size-fits-all number, we come out, look at your actual situation, and give you a clear, written quote at no cost. Here is how we think about it, so you know what goes into the price and what to expect.',
    ],
    factors: [
      {
        title: 'Size of the area',
        description: 'A single closet or bathroom is a far smaller job than a full attic or basement. Square footage is the biggest single driver of cost.',
        icon: 'search',
      },
      {
        title: 'Severity',
        description: 'Light surface mold is quicker to treat than mold that has grown deep into framing, drywall, and insulation over time.',
        icon: 'alert',
      },
      {
        title: 'Access and location',
        description: 'An open basement is easy to work in. A tight crawl space or a cramped attic takes more time, gear, and care.',
        icon: 'map-pin',
      },
      {
        title: 'Materials to remove',
        description: 'If drywall, insulation, or framing is too far gone, demolition and disposal add to the job beyond surface treatment.',
        icon: 'wrench',
      },
      {
        title: 'The moisture source',
        description: 'Stopping mold for good means fixing what caused it. Ventilation and air-sealing work is part of a lasting fix, not an upsell.',
        icon: 'droplet',
      },
      {
        title: 'Urgency',
        description: 'Same-day and urgent response is available when you need it. We will always tell you up front if a situation calls for it.',
        icon: 'clock',
      },
    ],
    included: [
      'A free, on-site assessment and a clear, written quote',
      'Containment to keep spores from spreading through your home',
      'Removal of the mold at its source, not just the surface',
      'Cleaning and anti-microbial treatment of the space',
      'Attention to the moisture and airflow that caused it',
      'A final walkthrough so you know the job is done right',
    ],
    faqs: [
      {
        question: 'Why do you not just list a price?',
        answer:
          'Because an honest price has to reflect the actual job. Listing a flat number would either overcharge small jobs or underquote big ones. We look at your specific situation and give you a real, written price for it, at no cost.',
      },
      {
        question: 'Is the assessment really free?',
        answer:
          'Yes. We come out, inspect the problem, find the source, and give you a clear quote at no cost and with no pressure to book the work with us.',
      },
      {
        question: 'Do you offer any discounts?',
        answer:
          'New customers get 10 percent off their first mold removal service. Just mention the offer when you request your assessment.',
      },
      {
        question: 'Will the cheapest quote save me money?',
        answer:
          'Not if it only treats the surface and skips the moisture problem, because the mold comes back and you pay again. We quote the full job so it is handled once, and homeowners often tell us we still came in below the others.',
      },
    ],
    disclaimer:
      'Every price is specific to the job and confirmed in a free written quote before any work begins. There are no hidden fees and no surprises.',
  },
};

/* -- Validate at import. A bad field fails the build. ----------------------- */
const parsed = SiteConfigSchema.parse(config);

export default parsed;
export const siteUrl = parsed.seo.siteUrl;
export const isPreview = parsed.deployment.isPreview;
