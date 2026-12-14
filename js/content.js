/* =============================================================================
   SITE CONTENT: this is the only file you need to edit.

   - Wrap words in *asterisks* to colour them red, e.g. "My *mission* is ...".
   - Use \n inside a string for a line break, and a blank line (\n\n) for a new paragraph.
   - Images: drop photos into /img and update the paths, or overwrite the
     existing files with the same names.
   - Any section left empty ([] or "") is hidden automatically, along with its
     menu link. navLabel changes the name shown in the menu.
   - Also update the <title> and description in index.html (link previews on
     WhatsApp, LinkedIn and so on read those, not this file).
   ============================================================================= */

window.SITE = {

  /* ---------- Basics ---------- */
  name: "Sajith Babu",
  pageTitle: "Sajith Babu | Shipping, Logistics & Maritime Leadership",
  favicon: "",                        // "" = auto-made from the first letter of the name

  /* ---------- Hero (top of the page) ----------
     The company logo sits behind as a fixed backdrop: it stays still while
     the rest of the page scrolls up over it. */
  hero: {
    role: "General Manager",
    name: "Sajith Babu",
    subtitle: [
      "Chakiat Shipping Services Pvt. Ltd.",
      "Representing Regional Container Lines (RCL), Cochin"
    ],
    portrait: "img/hero-portrait.webp",          // cut-out photo, transparent background
    backdropLogo: "img/company-logo-large.png"  // a larger PNG/SVG of the logo will look sharper
  },

  /* ---------- Social links (menu + footer) ----------
     type: linkedin | x | facebook | instagram | github | email | website      */
  socials: [
    { type: "linkedin", url: "https://www.linkedin.com/in/sajith-babu-358205355/" },
    { type: "email",    url: "sajith@chakiat.net" }
  ],

  /* ---------- About ---------- */
  about: {
    navLabel: "About",
    years: "28",                      // shows as "28+"; "" hides it
    yearsLabel: "Years\nExperience\nin Shipping",
    mission: "Building\n*relationships*.\nCreating\n*opportunities*.",
    image: "img/about.jpg",           // 370 × 434
    text:
      "I am Sajith Babu, a senior shipping and logistics professional with extensive experience in the maritime and container shipping industry. My journey has been shaped by a passion for business development, operational excellence, relationship management and contributing to the growth of the shipping fraternity.\n\n" +
      "Over the years I have built valuable industry experience and professional relationships through liner shipping, port operations, logistics management and commercial activities. I believe sustainable business growth comes from trust, commitment, teamwork and delivering consistent value to customers.",
    servicesHeading: "Professional Expertise",
    services: [
      "Container Shipping & Liner Operations",
      "Business Development & Commercial Management",
      "Port & Terminal Coordination",
      "Customer Relationship Management",
      "Sales Strategy & Market Development",
      "Maritime Industry Networking",
      "Team Leadership & Business Operations"
    ]
  },

  /* ---------- Leadership ---------- */
  specialization: {
    navLabel: "Leadership",
    heading: "Leading\nwith *trust*",
    image: "",                        // optional photo, 370 × 434
    text:
      "I believe leadership is about taking responsibility, building trust, inspiring people and achieving results through collective effort. I value professional integrity, long-term relationships and continuous improvement.\n\n" +
      "My vision is to keep contributing to the maritime and logistics industry by sharing my experience, strengthening professional relationships and supporting the growth of the shipping community.",
    skills: []                        // optional skill bars, e.g. { name: "Liner Operations", percent: 90 }
  },

  /* ---------- Gallery carousel ---------- */
  projects: {
    navLabel: "Gallery",
    heading: "Moments from the *field*",
    items: [                          // images 740 × 540 (or 1480 × 1080); link is optional
      { title: "With V.D. Satheesan",   category: "Chief Minister of Kerala", image: "img/projects/project-7.jpg",  link: "" },
      { title: "RCL Fleet",             category: "Regional Container Lines", image: "img/projects/project-10.jpg", link: "" },
      { title: "The RCL Team",          category: "Chakiat Shipping · RCL",   image: "img/projects/project-1.jpg",  link: "" },
      { title: "Vessel Visit",          category: "Port Operations",          image: "img/projects/project-9.jpg",  link: "" },
      { title: "Reefer Cargo",          category: "Customer Visit",           image: "img/projects/project-2.jpg",  link: "" },
      { title: "Customer Site Visit",   category: "Business Development",     image: "img/projects/project-11.jpg", link: "" },
      { title: "KSAA 48th AGM",         category: "Industry Association",     image: "img/projects/project-3.jpg",  link: "" },
      { title: "Team Gathering",        category: "RCL Office",               image: "img/projects/project-12.jpg", link: "" },
      { title: "At the RCL Office",     category: "Meetings",                 image: "img/projects/project-4.jpg",  link: "" },
      { title: "Business Meeting",      category: "RCL Office",               image: "img/projects/project-13.jpg", link: "" },
      { title: "Colleagues",            category: "RCL Office",               image: "img/projects/project-14.jpg", link: "" },
      { title: "Stakeholder Meeting",   category: "Business Development",     image: "img/projects/project-5.jpg",  link: "" },
      { title: "In Discussion",         category: "Industry Dialogue",        image: "img/projects/project-8.jpg",  link: "" },
      { title: "Industry Colleagues",   category: "Networking",               image: "img/projects/project-6.jpg",  link: "" }
    ]
  },

  /* ---------- Experience (3 per slide, newest first) ---------- */
  experience: {
    navLabel: "Experience",
    heading: "Experience",
    items: [                          // logo is optional (80 × 80)
      { years: "Present", role: "General Manager", company: "Chakiat Shipping Services Pvt. Ltd., representing Regional Container Lines (RCL), Cochin", logo: "",
        description: "Commercial management, business development, container shipping operations, customer relations and coordination with stakeholders across the maritime sector." },
      { years: "Current term", role: "Committee Member", company: "Kerala Steamer Agents Association (KSAA)", logo: "",
        description: "Serving a two-year term, working with industry leaders on matters concerning the development and advancement of the shipping and logistics sector." }
    ]
  },

  /* ---------- Testimonials (hidden while empty) ---------- */
  testimonials: {
    heading: "What *people* say",
    items: [
      // { quote: "...", name: "Name", company: "Company", photo: "img/testimonials/client-1.jpg" }
    ]
  },

  /* ---------- Client / partner logos (hidden while empty) ---------- */
  partners: [
    // { name: "Company", logo: "img/partners/partner-1.png", link: "" }
  ],

  /* ---------- Highlights ---------- */
  journal: {
    navLabel: "Highlights",
    heading: "Highlights",
    posts: [                          // link is optional
      { title: "Committee Member, Kerala Steamer Agents Association", category: "Industry Association", date: "Current term",
        excerpt: "Privileged to serve on the KSAA Committee, contributing to the maritime community, working with industry leaders and taking part in matters that shape the shipping and logistics sector.",
        image: "img/journal/post-1.jpg", link: "" },
      { title: "Close to customers, on the ground", category: "Business Development", date: "",
        excerpt: "Visiting exporters and their facilities, from cargo planning to reefer operations, because lasting business is built on trust and consistent value.",
        image: "img/journal/post-2.jpg", link: "" }
    ]
  },

  /* ---------- Contact ---------- */
  contact: {
    navLabel: "Contact",
    heading: "Contact",
    intro: "For business enquiries, partnerships or a conversation about container shipping and logistics, feel free to reach out.",
    address: "Cochin, Kerala, India",            // add the full office address here if wanted
    phone: "+91 85890 04261",
    email: "sajith@chakiat.net",
    callout: "Have a shipment, partnership or idea to discuss? *Let’s connect.*"
    // Buttons under the callout are made automatically: "Email me" (from email),
    // "Call me" (from phone) and "LinkedIn" (from the linkedin entry in socials).
  },

  /* ---------- Footer ---------- */
  footer: {
    tagline: "Building relationships. Creating opportunities. Contributing to the maritime industry.",
    copyright: "",                    // "" = "© Sajith Babu. <current year>"
    newsletter: {
      text: "",
      mailchimpUrl: ""                // hidden while empty
    }
  }
};
